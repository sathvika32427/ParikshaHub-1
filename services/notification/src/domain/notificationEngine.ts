import { randomUUID } from 'node:crypto';
import type { Pool } from 'pg';
import {
  EVENT_TYPES,
  QUEUE_NAMES,
  deterministicJobId,
  enqueueDurableJob,
  signDepartmentWebhook,
  type DomainEventEnvelope,
  type SqlExecutor,
} from '../../../../packages/shared/src/index.js';

export async function projectCandidateContact(
  tx: SqlExecutor,
  envelope: DomainEventEnvelope,
): Promise<void> {
  const applicantId = String(envelope.payload.applicantId ?? '');
  const phone = String(envelope.payload.phone ?? '');
  if (!applicantId || !phone) return;

  await tx.query(
    `INSERT INTO candidate_contacts (applicant_id, phone, whatsapp_opt_in, updated_at)
     VALUES ($1, $2, true, NOW())
     ON CONFLICT (applicant_id) DO UPDATE SET phone = EXCLUDED.phone, updated_at = NOW()`,
    [applicantId, phone],
  );
}

export async function createNotificationIntentAndEnqueue(
  tx: SqlExecutor,
  input: {
    applicantId: string;
    sourceEventId: string;
    notificationType: string;
    priority: number;
    channel: 'SMS' | 'WHATSAPP';
    payload: Record<string, unknown>;
    correlationId: string;
  },
): Promise<{ intentId: string; created: boolean }> {
  const intentId = randomUUID();
  const ins = await tx.query(
    `INSERT INTO notification_intents (
      id, applicant_id, source_event_id, notification_type, priority, payload_json, status
    ) VALUES ($1, $2, $3, $4, $5, $6::jsonb, 'PENDING')
    ON CONFLICT (applicant_id, source_event_id) DO NOTHING
    RETURNING id`,
    [
      intentId,
      input.applicantId,
      input.sourceEventId,
      input.notificationType,
      input.priority,
      JSON.stringify(input.payload),
    ],
  );

  if ((ins.rowCount ?? 0) === 0) {
    return { intentId: '', created: false };
  }

  const idemKey = `${input.channel.toLowerCase()}_${input.applicantId}_${input.sourceEventId}`;
  await tx.query(
    `INSERT INTO channel_dispatches (
      id, intent_id, channel, idempotency_key, status, attempt_count, updated_at
    ) VALUES ($1, $2, $3::"NotificationChannel", $4, 'QUEUED', 0, NOW())
    ON CONFLICT (intent_id, channel) DO NOTHING`,
    [randomUUID(), intentId, input.channel, idemKey],
  );

  const queueName = input.channel === 'SMS' ? QUEUE_NAMES.NOTIF_SMS : QUEUE_NAMES.NOTIF_WHATSAPP;
  const jobId =
    input.channel === 'SMS'
      ? deterministicJobId.notifSms(intentId)
      : deterministicJobId.notifWhatsapp(intentId);

  await enqueueDurableJob(tx, {
    queueName,
    jobName: `send-${input.channel.toLowerCase()}`,
    jobId,
    priority: input.priority,
    payload: {
      intentId,
      applicantId: input.applicantId,
      channel: input.channel,
      correlationId: input.correlationId,
    },
  });

  return { intentId, created: true };
}

export async function handleResultPublishedEvents(
  tx: SqlExecutor,
  envelope: DomainEventEnvelope,
  simulatorsUrl: string,
): Promise<void> {
  const candidates = Array.isArray(envelope.payload.candidates)
    ? (envelope.payload.candidates as Array<Record<string, unknown>>)
    : [];
  const revNo = Number(envelope.payload.revisionNumber ?? 1);
  const isRevision = envelope.eventType === EVENT_TYPES.RESULT_REVISION_PUBLISHED;

  // Deterministic split matching ADR-006 (~18% SMS @ 100/s, ~82% WhatsApp @ 450/s)
  for (let idx = 0; idx < candidates.length; idx += 1) {
    const c = candidates[idx];
    const applicantId = String(c.applicantId);
    const channel: 'SMS' | 'WHATSAPP' = idx % 100 < 18 ? 'SMS' : 'WHATSAPP';

    await createNotificationIntentAndEnqueue(tx, {
      applicantId,
      sourceEventId: envelope.eventId,
      notificationType: isRevision ? 'RESULT_REVISION_PUBLISHED' : 'RESULT_PUBLISHED',
      priority: isRevision ? 1 : 5,
      channel,
      payload: {
        revisionNumber: revNo,
        rank: c.rank,
        normalisedScore: c.normalisedScore,
        selectedDeptId: c.selectedDeptId,
        explanation: envelope.payload.explanation ?? null,
      },
      correlationId: envelope.correlationId,
    });
  }

  // Enqueue Department Webhooks
  const selectionsByDept = (envelope.payload.selectionsByDept ?? {}) as Record<string, unknown[]>;
  for (const [deptId, rows] of Object.entries(selectionsByDept)) {
    const webhookUrl = `${simulatorsUrl}/sim/department/${deptId}/webhook`;
    await tx.query(
      `INSERT INTO department_endpoints (department_id, webhook_url, hmac_secret_env)
       VALUES ($1, $2, 'DEPT_WEBHOOK_HMAC_SECRET')
       ON CONFLICT (department_id) DO UPDATE SET webhook_url = EXCLUDED.webhook_url`,
      [deptId, webhookUrl],
    );

    const deliveryId = randomUUID();
    const idemKey = `dept_${deptId}_${revNo}_${envelope.eventId}`;
    const inserted = await tx.query(
      `INSERT INTO department_deliveries (
        id, department_id, source_event_id, revision_number, idempotency_key, payload_json, status, attempt_count
      ) VALUES ($1, $2, $3, $4, $5, $6::jsonb, 'PENDING', 0)
      ON CONFLICT (idempotency_key) DO NOTHING
      RETURNING id`,
      [
        deliveryId,
        deptId,
        envelope.eventId,
        revNo,
        idemKey,
        JSON.stringify({
          eventType: envelope.eventType,
          revisionNumber: revNo,
          departmentId: deptId,
          reasonCode: envelope.payload.reasonCode ?? null,
          explanation: envelope.payload.explanation ?? null,
          selections: rows,
        }),
      ],
    );

    if ((inserted.rowCount ?? 0) > 0) {
      await enqueueDurableJob(tx, {
        queueName: QUEUE_NAMES.DEPT_WEBHOOK,
        jobName: 'deliver-dept-webhook',
        jobId: deterministicJobId.deptWebhook(deliveryId),
        priority: 3,
        payload: {
          deliveryId,
          departmentId: deptId,
          correlationId: envelope.correlationId,
        },
      });
    }
  }
}

export async function dispatchChannelNotification(
  pool: Pool,
  simulatorsUrl: string,
  smsReceiptTimeoutMs: number,
  input: { intentId: string; applicantId: string; channel: 'SMS' | 'WHATSAPP'; correlationId: string },
): Promise<{ status: string }> {
  const client = await pool.connect();
  let phone = '+919999999999';
  let body = '';
  let idemKey = '';

  try {
    await client.query('BEGIN');
    const dispRes = await client.query(
      `SELECT d.*, i.notification_type, i.payload_json, COALESCE(c.phone, '+919999999999') AS phone
       FROM channel_dispatches d
       JOIN notification_intents i ON i.id = d.intent_id
       LEFT JOIN candidate_contacts c ON c.applicant_id = i.applicant_id
       WHERE d.intent_id = $1 AND d.channel = $2::"NotificationChannel"
       FOR UPDATE OF d`,
      [input.intentId, input.channel],
    );
    if ((dispRes.rowCount ?? 0) === 0) {
      await client.query('COMMIT');
      return { status: 'NOT_FOUND' };
    }

    const row = dispRes.rows[0];
    // Strict Invariant 9: Never dispatch twice on the same channel!
    if (row.status === 'ACCEPTED_BY_PROVIDER' || row.status === 'DELIVERED') {
      await client.query('COMMIT');
      return { status: `ALREADY_${row.status}` };
    }

    phone = String(row.phone);
    idemKey = String(row.idempotency_key);
    body = `ParikshaHub [${row.notification_type}]: ${JSON.stringify(row.payload_json)}`;

    await client.query(
      `UPDATE channel_dispatches
       SET status = 'DISPATCHING', attempt_count = attempt_count + 1, updated_at = NOW()
       WHERE id = $1`,
      [row.id],
    );
    await client.query('COMMIT');
  } catch (err) {
    await client.query('ROLLBACK').catch(() => undefined);
    throw err;
  } finally {
    client.release();
  }

  const endpoint =
    input.channel === 'SMS' ? `${simulatorsUrl}/sim/sms/send` : `${simulatorsUrl}/sim/whatsapp/send`;
  const resp = await fetch(endpoint, {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-correlation-id': input.correlationId },
    body: JSON.stringify({ phone, body, idempotencyKey: idemKey }),
  });

  if (!resp.ok) {
    throw new Error(`Provider ${input.channel} returned HTTP ${resp.status}`);
  }
  const data = (await resp.json()) as { providerMsgId: string };
  const deadline = new Date(Date.now() + smsReceiptTimeoutMs);

  const client2 = await pool.connect();
  try {
    await client2.query('BEGIN');
    await client2.query(
      `UPDATE channel_dispatches
       SET provider_msg_id = $3,
           status = 'ACCEPTED_BY_PROVIDER',
           sent_at = NOW(),
           receipt_deadline_at = $4::timestamptz,
           updated_at = NOW()
       WHERE intent_id = $1 AND channel = $2::"NotificationChannel"`,
      [input.intentId, input.channel, data.providerMsgId, deadline.toISOString()],
    );
    await client2.query('COMMIT');
  } finally {
    client2.release();
  }

  return { status: 'ACCEPTED_BY_PROVIDER' };
}

/**
 * Reconciles pending SMS/WhatsApp delivery receipts.
 * If an SMS vendor accepted (202) and silently dropped the message (status === UNKNOWN),
 * transitions the SMS dispatch to UNCERTAIN and safely fails over onto WHATSAPP once.
 */
export async function reconcileReceiptsAndFallback(
  pool: Pool,
  simulatorsUrl: string,
  forceCheckAll = false,
): Promise<{ checked: number; delivered: number; fallenBackToWhatsapp: number }> {
  const rows = await pool.query(
    `SELECT d.id, d.intent_id, d.channel::text AS channel, d.provider_msg_id, d.receipt_deadline_at,
            i.applicant_id
     FROM channel_dispatches d
     JOIN notification_intents i ON i.id = d.intent_id
     WHERE d.status = 'ACCEPTED_BY_PROVIDER'
       AND d.provider_msg_id IS NOT NULL
     ORDER BY d.sent_at ASC NULLS FIRST
     LIMIT 200`,
  );

  let delivered = 0;
  let fallenBackToWhatsapp = 0;

  for (const row of rows.rows) {
    const isSms = row.channel === 'SMS';
    const url = isSms
      ? `${simulatorsUrl}/sim/sms/status/${row.provider_msg_id}`
      : `${simulatorsUrl}/sim/whatsapp/status/${row.provider_msg_id}`;
    try {
      const resp = await fetch(url);
      if (!resp.ok) continue;
      const st = (await resp.json()) as { status: string };

      if (st.status === 'DELIVERED') {
        const client = await pool.connect();
        try {
          await client.query('BEGIN');
          await client.query(
            `UPDATE channel_dispatches SET status = 'DELIVERED', delivered_at = NOW(), updated_at = NOW() WHERE id = $1`,
            [row.id],
          );
          await client.query(
            `UPDATE notification_intents SET status = 'DELIVERED_AT_LEAST_ONCE' WHERE id = $1`,
            [row.intent_id],
          );
          await client.query('COMMIT');
          delivered += 1;
        } finally {
          client.release();
        }
      } else if (
        isSms &&
        (st.status === 'UNKNOWN' ||
          forceCheckAll ||
          (row.receipt_deadline_at && new Date(row.receipt_deadline_at).getTime() <= Date.now()))
      ) {
        // Silent drop or receipt timeout detected! Mark SMS UNCERTAIN and failover onto WHATSAPP idempotently (Scenario 13)
        const client = await pool.connect();
        try {
          await client.query('BEGIN');
          await client.query(
            `UPDATE channel_dispatches SET status = 'UNCERTAIN', updated_at = NOW() WHERE id = $1`,
            [row.id],
          );

          const fbKey = `wa_fallback_${row.intent_id}`;
          const ins = await client.query(
            `INSERT INTO channel_dispatches (
              id, intent_id, channel, idempotency_key, status, attempt_count, updated_at
            ) VALUES ($1, $2, 'WHATSAPP', $3, 'QUEUED', 0, NOW())
            ON CONFLICT (intent_id, channel) DO NOTHING
            RETURNING id`,
            [randomUUID(), row.intent_id, fbKey],
          );
          if ((ins.rowCount ?? 0) > 0) {
            await enqueueDurableJob(client, {
              queueName: QUEUE_NAMES.NOTIF_WHATSAPP,
              jobName: 'send-whatsapp-fallback',
              jobId: deterministicJobId.notifWhatsapp(String(row.intent_id)),
              priority: 2,
              payload: {
                intentId: String(row.intent_id),
                applicantId: String(row.applicant_id),
                channel: 'WHATSAPP',
                correlationId: `fallback-${row.intent_id}`,
              },
            });
            fallenBackToWhatsapp += 1;
          }
          await client.query('COMMIT');
        } finally {
          client.release();
        }
      }
    } catch {
      // Simulator unreachable; retry next cycle
    }
  }

  return { checked: rows.rowCount ?? 0, delivered, fallenBackToWhatsapp };
}

export async function deliverDepartmentWebhook(
  pool: Pool,
  webhookSecret: string,
  deliveryId: string,
): Promise<{ delivered: boolean; statusCode: number }> {
  const res = await pool.query(
    `SELECT d.*, e.webhook_url
     FROM department_deliveries d
     JOIN department_endpoints e ON e.department_id = d.department_id
     WHERE d.id = $1`,
    [deliveryId],
  );
  if ((res.rowCount ?? 0) === 0) return { delivered: false, statusCode: 404 };
  const row = res.rows[0];
  if (row.status === 'DELIVERED') return { delivered: true, statusCode: 200 };

  const rawBody = JSON.stringify(row.payload_json);
  const tsSec = Math.floor(Date.now() / 1000);
  const sigHeader = signDepartmentWebhook(tsSec, rawBody, webhookSecret);

  let recordedFailure = false;
  try {
    const resp = await fetch(String(row.webhook_url), {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-pariksha-timestamp': String(tsSec),
        'x-pariksha-signature': sigHeader,
        'x-pariksha-idempotency-key': String(row.idempotency_key),
      },
      body: rawBody,
      signal: AbortSignal.timeout(5000),
    });

    if (!resp.ok) {
      const errText = await resp.text().catch(() => `HTTP ${resp.status}`);
      await pool.query(
        `UPDATE department_deliveries
         SET status = 'RETRYING', attempt_count = attempt_count + 1,
             next_retry_at = NOW() + interval '15 seconds', last_error = $2
         WHERE id = $1`,
        [deliveryId, `HTTP ${resp.status}: ${errText.slice(0, 200)}`],
      );
      recordedFailure = true;
      throw new Error(`Department endpoint HTTP ${resp.status}`);
    }

    await pool.query(
      `UPDATE department_deliveries
       SET status = 'DELIVERED', attempt_count = attempt_count + 1,
           delivered_at = NOW(), last_error = NULL
       WHERE id = $1`,
      [deliveryId],
    );
    return { delivered: true, statusCode: resp.status };
  } catch (err) {
    if (!recordedFailure) {
      await pool.query(
        `UPDATE department_deliveries
         SET status = 'RETRYING', attempt_count = attempt_count + 1,
             next_retry_at = NOW() + interval '15 seconds', last_error = $2
         WHERE id = $1 AND status <> 'DELIVERED'`,
        [deliveryId, err instanceof Error ? err.message : String(err)],
      );
    }
    throw err;
  }
}
