import { createHash, randomUUID } from 'node:crypto';
import type { Pool, PoolClient } from 'pg';
import {
  EVENT_TYPES,
  EXAM_CYCLE_DEFAULT,
  EXAM_FEE_PAISE,
  OBJECTION_FEE_PAISE,
  QUEUE_NAMES,
  createQueue,
  deterministicJobId,
  enqueueDurableJob,
  hashPassword,
  objectKeys,
  signAuthJwt,
  verifyPassword,
  writeOutboxEvent,
  type AuthClaims,
  type DomainEventEnvelope,
  type MinioStorageClient,
  type SqlExecutor,
  type SystemClock,
  type UserRole,
} from '../../../../packages/shared/src/index.js';

export interface RegisterInput {
  email: string;
  phone: string;
  fullName: string;
  dob: string;
  password: string;
  role?: UserRole;
  departmentId?: string | null;
}

export interface SubmitApplicationInput {
  applicantId: string;
  examCycle?: string;
  prefDistrict1: string;
  prefDistrict2: string;
  prefDistrict3: string;
  needsGroundFloor: boolean;
  needsScribe: boolean;
  feeWaiverEligible: boolean;
  deptPreferences?: string[];
  photoBase64?: string;
  photoContentType?: string;
}

export class DomainConflictError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'DomainConflictError';
  }
}

export class DomainValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'DomainValidationError';
  }
}

export async function registerUser(
  pool: Pool,
  input: RegisterInput,
  jwtSecret: string,
): Promise<{
  token: string;
  user: {
    id: string;
    email: string;
    phone: string;
    fullName: string;
    dob: string;
    role: UserRole;
    departmentId: string | null;
  };
}> {
  const email = input.email.trim().toLowerCase();
  const existing = await pool.query('SELECT id FROM applicants WHERE email = $1', [email]);
  if ((existing.rowCount ?? 0) > 0) {
    throw new DomainConflictError('An account with this email already exists');
  }

  const id = randomUUID();
  const passwordHash = hashPassword(input.password);
  const role: UserRole = input.role ?? 'CANDIDATE';

  const inserted = await pool.query(
    `INSERT INTO applicants (id, email, phone, full_name, dob, role, department_id, password_hash)
     VALUES ($1, $2, $3, $4, $5::date, $6::"UserRole", $7, $8)
     RETURNING id, email, phone, full_name, dob::text AS dob, role::text AS role, department_id`,
    [
      id,
      email,
      input.phone.trim(),
      input.fullName.trim(),
      input.dob,
      role,
      input.departmentId ?? null,
      passwordHash,
    ],
  );

  const row = inserted.rows[0] as {
    id: string;
    email: string;
    phone: string;
    full_name: string;
    dob: string;
    role: UserRole;
    department_id: string | null;
  };

  const claims: AuthClaims = {
    sub: row.id,
    role: row.role,
    email: row.email,
    fullName: row.full_name,
    departmentId: row.department_id,
  };
  const token = signAuthJwt(claims, jwtSecret);
  return {
    token,
    user: {
      id: row.id,
      email: row.email,
      phone: row.phone,
      fullName: row.full_name,
      dob: row.dob,
      role: row.role,
      departmentId: row.department_id,
    },
  };
}

export async function authenticateUser(
  pool: Pool,
  emailRaw: string,
  password: string,
  jwtSecret: string,
): Promise<{
  token: string;
  user: {
    id: string;
    email: string;
    phone: string;
    fullName: string;
    dob: string;
    role: UserRole;
    departmentId: string | null;
  };
} | null> {
  const email = emailRaw.trim().toLowerCase();
  const res = await pool.query(
    `SELECT id, email, phone, full_name, dob::text AS dob, role::text AS role, department_id, password_hash
     FROM applicants
     WHERE email = $1`,
    [email],
  );
  if ((res.rowCount ?? 0) === 0) return null;
  const row = res.rows[0] as {
    id: string;
    email: string;
    phone: string;
    full_name: string;
    dob: string;
    role: UserRole;
    department_id: string | null;
    password_hash: string;
  };

  if (!verifyPassword(password, row.password_hash)) {
    return null;
  }

  const claims: AuthClaims = {
    sub: row.id,
    role: row.role,
    email: row.email,
    fullName: row.full_name,
    departmentId: row.department_id,
  };
  const token = signAuthJwt(claims, jwtSecret);

  return {
    token,
    user: {
      id: row.id,
      email: row.email,
      phone: row.phone,
      fullName: row.full_name,
      dob: row.dob,
      role: row.role,
      departmentId: row.department_id,
    },
  };
}

const DEMO_PROFILE_MAP: Record<
  UserRole,
  { id: string; email: string; phone: string; fullName: string; dob: string; departmentId: string | null }
> = {
  CANDIDATE: {
    id: '00000000-0000-4000-8000-000000000001',
    email: 'candidate@parikshahub.local',
    phone: '9848011001',
    fullName: 'Ananya Deshmukh',
    dob: '1999-05-14',
    departmentId: null,
  },
  ADMIN: {
    id: '00000000-0000-4000-8000-000000000002',
    email: 'admin@parikshahub.local',
    phone: '9848011002',
    fullName: 'Raghavendra Rao (Controller)',
    dob: '1984-08-22',
    departmentId: null,
  },
  SCANNER_OP: {
    id: '00000000-0000-4000-8000-000000000003',
    email: 'scanner@parikshahub.local',
    phone: '9848011003',
    fullName: 'Meenakshi Iyer (Hub Lead)',
    dob: '1991-03-11',
    departmentId: null,
  },
  EXPERT: {
    id: '00000000-0000-4000-8000-000000000004',
    email: 'evaluator@parikshahub.local',
    phone: '9848011004',
    fullName: 'Dr. S. Narayanan (Subject Expert)',
    dob: '1979-11-02',
    departmentId: null,
  },
  FINANCE: {
    id: '00000000-0000-4000-8000-000000000005',
    email: 'finance@parikshahub.local',
    phone: '9848011005',
    fullName: 'Karthikeya Varma (Finance Officer)',
    dob: '1986-01-19',
    departmentId: null,
  },
  DEPARTMENT: {
    id: '00000000-0000-4000-8000-000000000006',
    email: 'department@parikshahub.local',
    phone: '9848011006',
    fullName: 'Lakshmi Narasimhan (Revenue Dept)',
    dob: '1982-06-30',
    departmentId: 'DEPT_REVENUE',
  },
  HELPDESK: {
    id: '00000000-0000-4000-8000-000000000007',
    email: 'helpdesk@parikshahub.local',
    phone: '9848011007',
    fullName: 'Pranav Kulkarni (Helpdesk)',
    dob: '1993-09-08',
    departmentId: null,
  },
};

export async function loginAsDemoRole(
  pool: Pool,
  role: UserRole,
  jwtSecret: string,
  departmentIdOverride?: string | null,
): Promise<{
  token: string;
  user: {
    id: string;
    email: string;
    phone: string;
    fullName: string;
    dob: string;
    role: UserRole;
    departmentId: string | null;
  };
}> {
  const profile = DEMO_PROFILE_MAP[role];
  const deptId = role === 'DEPARTMENT' ? departmentIdOverride || profile.departmentId : profile.departmentId;
  const ephemeralHash = hashPassword(randomUUID());

  const res = await pool.query(
    `INSERT INTO applicants (id, email, phone, full_name, dob, role, department_id, password_hash)
     VALUES ($1, $2, $3, $4, $5::date, $6::"UserRole", $7, $8)
     ON CONFLICT (email) DO UPDATE SET
       role = EXCLUDED.role,
       department_id = COALESCE(EXCLUDED.department_id, applicants.department_id)
     RETURNING id, email, phone, full_name, dob::text AS dob, role::text AS role, department_id`,
    [profile.id, profile.email, profile.phone, profile.fullName, profile.dob, role, deptId, ephemeralHash],
  );

  const row = res.rows[0] as {
    id: string;
    email: string;
    phone: string;
    full_name: string;
    dob: string;
    role: UserRole;
    department_id: string | null;
  };

  const claims: AuthClaims = {
    sub: row.id,
    role: row.role,
    email: row.email,
    fullName: row.full_name,
    departmentId: row.department_id,
  };
  return {
    token: signAuthJwt(claims, jwtSecret),
    user: {
      id: row.id,
      email: row.email,
      phone: row.phone,
      fullName: row.full_name,
      dob: row.dob,
      role: row.role,
      departmentId: row.department_id,
    },
  };
}

export async function submitApplication(
  pool: Pool,
  minio: MinioStorageClient | null,
  photoBucket: string,
  clock: SystemClock,
  input: SubmitApplicationInput,
  correlationId: string,
): Promise<{
  application: Record<string, unknown>;
  examFeeObligation: Record<string, unknown>;
}> {
  const districts = [input.prefDistrict1, input.prefDistrict2, input.prefDistrict3];
  if (new Set(districts).size !== 3) {
    throw new DomainValidationError('Three distinct district preferences are required');
  }

  await clock.syncFromRedis().catch(() => undefined);
  const appliedAt = clock.now();
  const examCycle = input.examCycle?.trim() || EXAM_CYCLE_DEFAULT;

  let photoObjectKey: string | null = null;
  let photoSha256: string | null = null;
  if (input.photoBase64) {
    const cleanB64 = input.photoBase64.replace(/^data:[^;]+;base64,/, '');
    const buf = Buffer.from(cleanB64, 'base64');
    photoSha256 = createHash('sha256').update(buf).digest('hex');
    const ext = input.photoContentType?.includes('png') ? 'png' : 'jpg';
    photoObjectKey = objectKeys.candidatePhoto(input.applicantId, photoSha256, ext);
    if (minio) {
      await minio.ensureBucket(photoBucket);
      await minio.putObject(photoBucket, photoObjectKey, buf, input.photoContentType || 'image/jpeg');
    }
  }

  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    const userRes = await client.query(
      'SELECT id, phone, full_name, dob::text AS dob FROM applicants WHERE id = $1 FOR UPDATE',
      [input.applicantId],
    );
    if ((userRes.rowCount ?? 0) === 0) {
      throw new DomainValidationError('Applicant account not found');
    }
    const applicant = userRes.rows[0] as {
      id: string;
      phone: string;
      full_name: string;
      dob: string;
    };

    const appRes = await client.query(
      `INSERT INTO applications (
        id, applicant_id, exam_cycle, pref_district_1, pref_district_2, pref_district_3,
        needs_ground_floor, needs_scribe, fee_waiver_eligible, photo_object_key, photo_sha256,
        dept_preferences, status, applied_at
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12::jsonb, 'SUBMITTED', $13)
      ON CONFLICT (applicant_id) DO UPDATE SET
        pref_district_1 = EXCLUDED.pref_district_1,
        pref_district_2 = EXCLUDED.pref_district_2,
        pref_district_3 = EXCLUDED.pref_district_3,
        needs_ground_floor = EXCLUDED.needs_ground_floor,
        needs_scribe = EXCLUDED.needs_scribe,
        fee_waiver_eligible = EXCLUDED.fee_waiver_eligible,
        photo_object_key = COALESCE(EXCLUDED.photo_object_key, applications.photo_object_key),
        photo_sha256 = COALESCE(EXCLUDED.photo_sha256, applications.photo_sha256),
        dept_preferences = EXCLUDED.dept_preferences
      RETURNING id, applicant_id, exam_cycle, pref_district_1, pref_district_2, pref_district_3,
                needs_ground_floor, needs_scribe, fee_waiver_eligible, photo_object_key, photo_sha256,
                dept_preferences, status, applied_at`,
      [
        randomUUID(),
        input.applicantId,
        examCycle,
        input.prefDistrict1,
        input.prefDistrict2,
        input.prefDistrict3,
        input.needsGroundFloor,
        input.needsScribe,
        input.feeWaiverEligible,
        photoObjectKey,
        photoSha256,
        JSON.stringify(input.deptPreferences ?? ['DEPT_REVENUE', 'DEPT_HOME', 'DEPT_HEALTH']),
        appliedAt,
      ],
    );
    const application = appRes.rows[0] as Record<string, unknown>;

    const initialFeeStatus = input.feeWaiverEligible ? 'WAIVED' : 'PENDING';
    const existingOb = await client.query(
      `SELECT id, applicant_id, obligation_type, reference_id, amount_paise, status
       FROM fee_obligations
       WHERE applicant_id = $1 AND obligation_type = 'EXAM_FEE' AND reference_id = $2
       FOR UPDATE`,
      [input.applicantId, examCycle],
    );

    let examFeeObligation: Record<string, unknown>;
    if ((existingOb.rowCount ?? 0) > 0) {
      const cur = existingOb.rows[0] as Record<string, unknown>;
      if (cur.status !== 'PAID' && cur.status !== 'REFUNDED') {
        const updatedOb = await client.query(
          `UPDATE fee_obligations
           SET status = $2::"ObligationStatus", updated_at = NOW()
           WHERE id = $1
           RETURNING *`,
          [cur.id, initialFeeStatus],
        );
        examFeeObligation = updatedOb.rows[0];
      } else {
        examFeeObligation = cur;
      }
    } else {
      const insertedOb = await client.query(
        `INSERT INTO fee_obligations (
          id, applicant_id, obligation_type, reference_id, amount_paise, status, updated_at
        ) VALUES ($1, $2, 'EXAM_FEE', $3, $4, $5::"ObligationStatus", NOW())
        RETURNING *`,
        [randomUUID(), input.applicantId, examCycle, EXAM_FEE_PAISE, initialFeeStatus],
      );
      examFeeObligation = insertedOb.rows[0];
    }

    await writeOutboxEvent(client, {
      eventType: EVENT_TYPES.APPLICATION_SUBMITTED,
      aggregateType: 'Application',
      aggregateId: String(application.id),
      correlationId,
      occurredAt: appliedAt,
      payload: {
        applicationId: application.id,
        applicantId: input.applicantId,
        fullName: applicant.full_name,
        phone: applicant.phone,
        dob: applicant.dob,
        examCycle,
        prefDistrict1: input.prefDistrict1,
        prefDistrict2: input.prefDistrict2,
        prefDistrict3: input.prefDistrict3,
        needsGroundFloor: input.needsGroundFloor,
        needsScribe: input.needsScribe,
        feeWaiverEligible: input.feeWaiverEligible,
        photoObjectKey: application.photo_object_key,
        photoSha256: application.photo_sha256,
        deptPreferences: application.dept_preferences,
        appliedAt: new Date(String(application.applied_at)).toISOString(),
      },
    });

    if (input.feeWaiverEligible) {
      await writeOutboxEvent(client, {
        eventType: EVENT_TYPES.EXAM_FEE_PAID,
        aggregateType: 'FeeObligation',
        aggregateId: String(examFeeObligation.id),
        correlationId,
        occurredAt: appliedAt,
        payload: {
          obligationId: examFeeObligation.id,
          applicantId: input.applicantId,
          examCycle,
          amountPaise: 0,
          waived: true,
        },
      });
    }

    await client.query('COMMIT');
    return { application, examFeeObligation };
  } catch (err) {
    await client.query('ROLLBACK').catch(() => undefined);
    throw err;
  } finally {
    client.release();
  }
}

export async function updateCandidatePhoto(
  pool: Pool,
  minio: MinioStorageClient | null,
  photoBucket: string,
  applicantId: string,
  photoBase64: string,
  photoContentType: string,
  correlationId: string,
): Promise<{ photoObjectKey: string; photoSha256: string }> {
  const cleanB64 = photoBase64.replace(/^data:[^;]+;base64,/, '');
  const buf = Buffer.from(cleanB64, 'base64');
  const photoSha256 = createHash('sha256').update(buf).digest('hex');
  const ext = photoContentType.includes('png') ? 'png' : 'jpg';
  const photoObjectKey = objectKeys.candidatePhoto(applicantId, photoSha256, ext);

  if (minio) {
    await minio.ensureBucket(photoBucket);
    await minio.putObject(photoBucket, photoObjectKey, buf, photoContentType);
  }

  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const updated = await client.query(
      `UPDATE applications
       SET photo_object_key = $2, photo_sha256 = $3
       WHERE applicant_id = $1
       RETURNING id, exam_cycle`,
      [applicantId, photoObjectKey, photoSha256],
    );
    if ((updated.rowCount ?? 0) === 0) {
      throw new DomainValidationError('Submit application before updating candidate photo');
    }
    const appRow = updated.rows[0] as { id: string; exam_cycle: string };

    await writeOutboxEvent(client, {
      eventType: EVENT_TYPES.CANDIDATE_PHOTO_UPDATED,
      aggregateType: 'Application',
      aggregateId: appRow.id,
      correlationId,
      payload: {
        applicantId,
        applicationId: appRow.id,
        examCycle: appRow.exam_cycle,
        photoObjectKey,
        photoSha256,
        urgentPriority: 1,
      },
    });

    await client.query('COMMIT');
    return { photoObjectKey, photoSha256 };
  } catch (err) {
    await client.query('ROLLBACK').catch(() => undefined);
    throw err;
  } finally {
    client.release();
  }
}

export async function createOrGetObjectionObligation(
  pool: Pool,
  applicantId: string,
  referenceId: string,
): Promise<Record<string, unknown>> {
  const res = await pool.query(
    `INSERT INTO fee_obligations (
      id, applicant_id, obligation_type, reference_id, amount_paise, status, updated_at
    ) VALUES ($1, $2, 'OBJECTION_FEE', $3, $4, 'PENDING', NOW())
    ON CONFLICT (applicant_id, obligation_type, reference_id) DO UPDATE
      SET updated_at = NOW()
    RETURNING *`,
    [randomUUID(), applicantId, referenceId, OBJECTION_FEE_PAISE],
  );
  return res.rows[0];
}

export async function initiatePaymentAttempt(
  pool: Pool,
  simulatorsUrl: string,
  applicantId: string,
  obligationId: string,
  idempotencyKey: string,
  correlationId: string,
): Promise<{
  deduplicated: boolean;
  attempt: Record<string, unknown>;
  gatewayOrder: Record<string, unknown> | null;
}> {
  const client = await pool.connect();
  let attemptRow: Record<string, unknown>;
  let amountPaise = 0;
  let deduplicated = false;
  let needsGatewayOrder = true;

  try {
    await client.query('BEGIN');

    // Lock obligation to prevent concurrent double payments
    const obRes = await client.query(
      `SELECT id, applicant_id, obligation_type, reference_id, amount_paise, status
       FROM fee_obligations
       WHERE id = $1 AND applicant_id = $2
       FOR UPDATE`,
      [obligationId, applicantId],
    );
    if ((obRes.rowCount ?? 0) === 0) {
      throw new DomainValidationError('Fee obligation not found for candidate');
    }
    const ob = obRes.rows[0] as {
      id: string;
      status: string;
      amount_paise: number;
    };

    const existingAttempt = await client.query(
      'SELECT * FROM payment_attempts WHERE idempotency_key = $1',
      [idempotencyKey],
    );
    if ((existingAttempt.rowCount ?? 0) > 0) {
      const existing = existingAttempt.rows[0] as Record<string, unknown>;
      if (String(existing.obligation_id) !== obligationId) {
        throw new DomainConflictError('Idempotency key is already bound to a different fee obligation');
      }
      await client.query('COMMIT');
      deduplicated = true;
      attemptRow = existing;
      amountPaise = Number(existing.amount_paise ?? ob.amount_paise);
      needsGatewayOrder =
        !existing.gateway_order_id &&
        existing.status === 'INITIATED' &&
        ob.status === 'PENDING';
    } else {
      if (ob.status === 'PAID' || ob.status === 'WAIVED' || ob.status === 'REFUNDED') {
        throw new DomainConflictError(`Fee obligation is already settled (${ob.status})`);
      }

      amountPaise = ob.amount_paise;
      const attemptId = randomUUID();
      const ins = await client.query(
        `INSERT INTO payment_attempts (
          id, obligation_id, idempotency_key, amount_paise, status, updated_at
        ) VALUES ($1, $2, $3, $4, 'INITIATED', NOW())
        RETURNING *`,
        [attemptId, obligationId, idempotencyKey, amountPaise],
      );
      attemptRow = ins.rows[0];

      await enqueueDurableJob(client, {
        queueName: QUEUE_NAMES.PAYMENT_RECONCILE,
        jobName: 'reconcile-payment-attempt',
        jobId: deterministicJobId.paymentReconcile(attemptId),
        priority: 5,
        payload: {
          attemptId,
          obligationId,
          correlationId,
        },
      });

      await client.query('COMMIT');
    }
  } catch (err) {
    await client.query('ROLLBACK').catch(() => undefined);
    throw err;
  } finally {
    client.release();
  }

  // Create order at external Payment Gateway Simulator outside DB lock
  let gatewayOrder: Record<string, unknown> | null = null;
  if (needsGatewayOrder) {
    try {
      const resp = await fetch(`${simulatorsUrl}/sim/payment/orders`, {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-correlation-id': correlationId },
        body: JSON.stringify({
          attemptId: attemptRow.id,
          obligationId,
          amountPaise,
        }),
      });
      if (resp.ok) {
        gatewayOrder = (await resp.json()) as Record<string, unknown>;
        const updated = await pool.query(
          `UPDATE payment_attempts
           SET gateway_order_id = $2, updated_at = NOW()
           WHERE id = $1
           RETURNING *`,
          [attemptRow.id, String(gatewayOrder.orderId)],
        );
        if ((updated.rowCount ?? 0) > 0) {
          attemptRow = updated.rows[0];
        }
      }
    } catch {
      // Worker reconciliation job handles recovery cleanly
    }
  }

  return { deduplicated, attempt: attemptRow, gatewayOrder };
}

export async function processPaymentWebhook(
  pool: Pool,
  simulatorsUrl: string,
  payload: {
    attemptId?: string;
    obligationId?: string;
    orderId?: string;
    gatewayTxnId?: string;
    status?: string;
    source?: string;
    amountPaise?: number;
  },
  correlationId: string,
): Promise<{
  outcome: 'SETTLED' | 'ALREADY_CAPTURED_IDEMPOTENT' | 'DUPLICATE_REFUNDED' | 'FAILED_RECORDED' | 'IGNORED';
  obligationStatus?: string;
  attemptStatus?: string;
}> {
  const client = await pool.connect();
  let duplicateRefundJob: {
    refundId: string;
    refundIdempotencyKey: string;
    amountPaise: number;
  } | null = null;

  try {
    await client.query('BEGIN');

    await client.query(
      `INSERT INTO payment_gateway_events (
        id, attempt_id, source, gateway_txn_id, raw_status, payload_json
      ) VALUES ($1, $2, $3, $4, $5, $6::jsonb)`,
      [
        randomUUID(),
        payload.attemptId ?? null,
        payload.source ?? 'webhook',
        payload.gatewayTxnId ?? null,
        payload.status ?? 'UNKNOWN',
        JSON.stringify(payload),
      ],
    );

    const attemptRes = payload.attemptId
      ? await client.query('SELECT * FROM payment_attempts WHERE id = $1 FOR UPDATE', [payload.attemptId])
      : payload.orderId
        ? await client.query('SELECT * FROM payment_attempts WHERE gateway_order_id = $1 FOR UPDATE', [
            payload.orderId,
          ])
        : { rowCount: 0, rows: [] };

    if ((attemptRes.rowCount ?? 0) === 0) {
      await client.query('COMMIT');
      return { outcome: 'IGNORED' };
    }

    const attempt = attemptRes.rows[0] as {
      id: string;
      obligation_id: string;
      gateway_txn_id: string | null;
      amount_paise: number;
      status: string;
    };

    const obRes = await client.query(
      'SELECT * FROM fee_obligations WHERE id = $1 FOR UPDATE',
      [attempt.obligation_id],
    );
    const ob = obRes.rows[0] as {
      id: string;
      applicant_id: string;
      obligation_type: string;
      reference_id: string;
      amount_paise: number;
      status: string;
      settled_attempt_id: string | null;
    };

    if (payload.status !== 'CAPTURED') {
      if (attempt.status === 'INITIATED' || attempt.status === 'PENDING_RECONCILE') {
        await client.query(
          `UPDATE payment_attempts SET status = 'FAILED', updated_at = NOW() WHERE id = $1`,
          [attempt.id],
        );
      }
      await client.query('COMMIT');
      return { outcome: 'FAILED_RECORDED', obligationStatus: ob.status, attemptStatus: 'FAILED' };
    }

    // Same attempt already captured or duplicate txn_id callback
    if (
      attempt.status === 'CAPTURED' ||
      (payload.gatewayTxnId && attempt.gateway_txn_id === payload.gatewayTxnId)
    ) {
      await client.query('COMMIT');
      return {
        outcome: 'ALREADY_CAPTURED_IDEMPOTENT',
        obligationStatus: ob.status,
        attemptStatus: attempt.status,
      };
    }

    // Another attempt ALREADY settled this obligation! Auto-refund duplicate capture.
    if (ob.status === 'PAID' && ob.settled_attempt_id && ob.settled_attempt_id !== attempt.id) {
      const txnId = payload.gatewayTxnId || `dup_${attempt.id}`;
      await client.query(
        `UPDATE payment_attempts
         SET status = 'LATE_CAPTURED_DUPLICATE',
             gateway_txn_id = COALESCE(gateway_txn_id, $2),
             updated_at = NOW()
         WHERE id = $1`,
        [attempt.id, txnId],
      );
      duplicateRefundJob = {
        refundId: randomUUID(),
        refundIdempotencyKey: `dup_refund_${attempt.id}`,
        amountPaise: attempt.amount_paise,
      };
      await client.query('COMMIT');

      // Fire idempotent simulator refund call outside transaction
      await fetch(`${simulatorsUrl}/sim/payment/refunds`, {
        method: 'POST',
        headers: { 'content-type': 'application/json', 'x-correlation-id': correlationId },
        body: JSON.stringify({
          refundIdempotencyKey: duplicateRefundJob.refundIdempotencyKey,
          amountPaise: duplicateRefundJob.amountPaise,
        }),
      }).catch(() => undefined);

      return {
        outcome: 'DUPLICATE_REFUNDED',
        obligationStatus: ob.status,
        attemptStatus: 'LATE_CAPTURED_DUPLICATE',
      };
    }

    // Normal atomic settlement (first capture wins)
    const txnId = payload.gatewayTxnId || `txn_${attempt.id}`;
    await client.query(
      `UPDATE payment_attempts
       SET status = 'CAPTURED',
           gateway_txn_id = COALESCE(gateway_txn_id, $2),
           updated_at = NOW()
       WHERE id = $1`,
      [attempt.id, txnId],
    );

    await client.query(
      `UPDATE fee_obligations
       SET status = 'PAID',
           settled_attempt_id = $2,
           updated_at = NOW()
       WHERE id = $1`,
      [ob.id, attempt.id],
    );

    if (ob.obligation_type === 'EXAM_FEE') {
      await writeOutboxEvent(client, {
        eventType: EVENT_TYPES.EXAM_FEE_PAID,
        aggregateType: 'FeeObligation',
        aggregateId: ob.id,
        correlationId,
        payload: {
          obligationId: ob.id,
          applicantId: ob.applicant_id,
          examCycle: ob.reference_id,
          amountPaise: ob.amount_paise,
          waived: false,
          gatewayTxnId: txnId,
        },
      });
    }

    await client.query('COMMIT');
    return {
      outcome: 'SETTLED',
      obligationStatus: 'PAID',
      attemptStatus: 'CAPTURED',
    };
  } catch (err) {
    await client.query('ROLLBACK').catch(() => undefined);
    throw err;
  } finally {
    client.release();
  }
}

export async function reconcilePaymentAttempt(
  pool: Pool,
  simulatorsUrl: string,
  attemptId: string,
  correlationId: string,
): Promise<{ status: string; outcome?: string; reconciled: boolean }> {
  const res = await pool.query('SELECT * FROM payment_attempts WHERE id = $1', [attemptId]);
  if ((res.rowCount ?? 0) === 0) {
    return { status: 'NOT_FOUND', reconciled: false };
  }
  const attempt = res.rows[0] as {
    id: string;
    obligation_id: string;
    gateway_order_id: string | null;
    status: string;
  };

  if (attempt.status === 'CAPTURED' || attempt.status === 'LATE_CAPTURED_DUPLICATE') {
    return { status: attempt.status, reconciled: true };
  }

  if (!attempt.gateway_order_id) {
    await pool.query(
      `UPDATE payment_attempts SET status = 'PENDING_RECONCILE', last_queried_at = NOW(), updated_at = NOW() WHERE id = $1`,
      [attemptId],
    );
    return { status: 'NO_GATEWAY_ORDER', reconciled: false };
  }

  const resp = await fetch(`${simulatorsUrl}/sim/payment/orders/${attempt.gateway_order_id}/status`, {
    headers: { 'x-correlation-id': correlationId },
  });
  if (!resp.ok) {
    await pool.query(
      `UPDATE payment_attempts SET status = 'PENDING_RECONCILE', last_queried_at = NOW(), updated_at = NOW() WHERE id = $1`,
      [attemptId],
    );
    return { status: 'GATEWAY_QUERY_FAILED', reconciled: false };
  }

  const statusData = (await resp.json()) as {
    status: string;
    gatewayTxnId?: string;
    orderId: string;
    attemptId: string;
    amountPaise?: number;
  };

  await pool.query(
    `UPDATE payment_attempts SET last_queried_at = NOW(), updated_at = NOW() WHERE id = $1`,
    [attemptId],
  );

  if (statusData.status === 'CAPTURED') {
    const settled = await processPaymentWebhook(
      pool,
      simulatorsUrl,
      {
        attemptId,
        obligationId: attempt.obligation_id,
        orderId: statusData.orderId,
        gatewayTxnId: statusData.gatewayTxnId,
        status: 'CAPTURED',
        source: 'reconciler-status-query',
        amountPaise: statusData.amountPaise,
      },
      correlationId,
    );
    return { status: settled.attemptStatus ?? settled.outcome, outcome: settled.outcome, reconciled: true };
  }

  if (statusData.status === 'CREATED' || statusData.status === 'PENDING') {
    await pool.query(
      `UPDATE payment_attempts SET status = 'PENDING_RECONCILE', updated_at = NOW() WHERE id = $1 AND status = 'INITIATED'`,
      [attemptId],
    );
    return { status: 'PENDING_RECONCILE', reconciled: false };
  }

  return { status: statusData.status, reconciled: false };
}

export async function processObjectionUpheldRefund(
  pool: Pool,
  simulatorsUrl: string,
  envelope: DomainEventEnvelope,
  tx: SqlExecutor,
): Promise<void> {
  const resolution = String(envelope.payload.resolution ?? '');
  const applicantId = String(envelope.payload.applicantId ?? '');
  const objectionId = String(envelope.payload.objectionId ?? '');
  if (resolution !== 'UPHELD' || !applicantId || !objectionId) {
    return;
  }

  const obRes = await tx.query(
    `SELECT id, settled_attempt_id, amount_paise, status
     FROM fee_obligations
     WHERE applicant_id = $1 AND obligation_type = 'OBJECTION_FEE' AND reference_id = $2
     FOR UPDATE`,
    [applicantId, objectionId],
  );
  if ((obRes.rowCount ?? 0) === 0) return;

  const ob = obRes.rows[0] as {
    id: string;
    settled_attempt_id: string | null;
    amount_paise: number;
    status: string;
  };
  if (ob.status !== 'PAID' || !ob.settled_attempt_id) {
    return;
  }

  const refundIdempotencyKey = `refund_obj_${objectionId}`;
  const inserted = await tx.query(
    `INSERT INTO refund_records (
      id, obligation_id, attempt_id, refund_idempotency_key, amount_paise, status, updated_at
    ) VALUES ($1, $2, $3, $4, $5, 'PENDING', NOW())
    ON CONFLICT (obligation_id) DO NOTHING
    RETURNING id`,
    [randomUUID(), ob.id, ob.settled_attempt_id, refundIdempotencyKey, ob.amount_paise],
  );

  if ((inserted.rowCount ?? 0) === 0) {
    return; // Invariant 1: already refunded or refund pending!
  }

  let gatewayRefundId = `rfnd_${objectionId.slice(0, 8)}`;
  try {
    const resp = await fetch(`${simulatorsUrl}/sim/payment/refunds`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-correlation-id': envelope.correlationId },
      body: JSON.stringify({
        refundIdempotencyKey,
        amountPaise: ob.amount_paise,
      }),
    });
    if (resp.ok) {
      const data = (await resp.json()) as { gatewayRefundId?: string };
      if (data.gatewayRefundId) gatewayRefundId = data.gatewayRefundId;
    }
  } catch {
    // Will still stay idempotent
  }

  await tx.query(
    `UPDATE refund_records
     SET status = 'COMPLETED', gateway_refund_id = $2, updated_at = NOW()
     WHERE obligation_id = $1`,
    [ob.id, gatewayRefundId],
  );
  await tx.query(
    `UPDATE fee_obligations
     SET status = 'REFUNDED', updated_at = NOW()
     WHERE id = $1`,
    [ob.id],
  );
}
