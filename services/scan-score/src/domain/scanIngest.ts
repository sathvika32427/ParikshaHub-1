import { createHash, randomUUID } from 'node:crypto';
import type { Pool } from 'pg';
import {
  QUEUE_NAMES,
  deterministicJobId,
  enqueueDurableJob,
  objectKeys,
  type MinioStorageClient,
} from '../../../../packages/shared/src/index.js';

export interface SheetUploadItem {
  applicantId: string;
  shiftId: number;
  barcode: string;
  omrConfidence?: number;
  corrupt?: boolean;
  rawPayloadBase64: string;
}

export async function initUploadSession(
  pool: Pool,
  input: { hubId: string; batchChecksum: string; totalChunks: number },
): Promise<{ sessionId: string; session: Record<string, unknown>; duplicateIgnored: boolean }> {
  const existing = await pool.query(
    `SELECT * FROM upload_sessions WHERE hub_id = $1 AND batch_checksum = $2`,
    [input.hubId, input.batchChecksum],
  );
  if ((existing.rowCount ?? 0) > 0) {
    const row = existing.rows[0] as { id: string; status: string };
    if (row.status === 'COMPLETED' || row.status === 'DUPLICATE_IGNORED') {
      await pool.query(
        `UPDATE upload_sessions SET status = 'DUPLICATE_IGNORED', updated_at = NOW() WHERE id = $1`,
        [row.id],
      );
      const updated = await pool.query(`SELECT * FROM upload_sessions WHERE id = $1`, [row.id]);
      return { sessionId: String(row.id), session: updated.rows[0], duplicateIgnored: true };
    }
    return { sessionId: String(row.id), session: existing.rows[0], duplicateIgnored: false };
  }

  const res = await pool.query(
    `INSERT INTO upload_sessions (
      id, hub_id, batch_checksum, total_chunks, received_chunks_json, status, updated_at
    ) VALUES ($1, $2, $3, $4, '[]'::jsonb, 'UPLOADING', NOW())
    RETURNING *`,
    [randomUUID(), input.hubId, input.batchChecksum, input.totalChunks],
  );
  return { sessionId: String(res.rows[0].id), session: res.rows[0], duplicateIgnored: false };
}

export async function ingestUploadChunk(
  pool: Pool,
  minio: MinioStorageClient | null,
  sheetsBucket: string,
  input: {
    sessionId: string;
    chunkIndex: number;
    sheets: SheetUploadItem[];
  },
  correlationId: string,
): Promise<{
  sessionStatus: string;
  receivedChunks: number[];
  ingestedCount: number;
  quarantinedCount: number;
  duplicateSheetCount: number;
}> {
  const client = await pool.connect();
  let session: {
    id: string;
    hub_id: string;
    total_chunks: number;
    received_chunks_json: number[];
    status: string;
  };

  try {
    await client.query('BEGIN');
    const sessRes = await client.query(
      `SELECT * FROM upload_sessions WHERE id = $1 FOR UPDATE`,
      [input.sessionId],
    );
    if ((sessRes.rowCount ?? 0) === 0) {
      throw new Error('Upload session not found');
    }
    session = sessRes.rows[0];

    if (session.status === 'DUPLICATE_IGNORED') {
      await client.query('COMMIT');
      return {
        sessionStatus: 'DUPLICATE_IGNORED',
        receivedChunks: session.received_chunks_json,
        ingestedCount: 0,
        quarantinedCount: 0,
        duplicateSheetCount: input.sheets.length,
      };
    }

    const receivedSet = new Set<number>(
      Array.isArray(session.received_chunks_json) ? session.received_chunks_json.map(Number) : [],
    );

    if (receivedSet.has(input.chunkIndex)) {
      await client.query('COMMIT');
      return {
        sessionStatus: session.status,
        receivedChunks: [...receivedSet].sort((a, b) => a - b),
        ingestedCount: 0,
        quarantinedCount: 0,
        duplicateSheetCount: input.sheets.length,
      };
    }

    let ingestedCount = 0;
    let quarantinedCount = 0;
    let duplicateSheetCount = 0;

    for (const item of input.sheets) {
      const buf = Buffer.from(item.rawPayloadBase64, 'base64');
      const sha256 = createHash('sha256').update(buf).digest('hex');
      const key = objectKeys.answerSheet(session.hub_id, item.shiftId, item.barcode);

      if (minio) {
        await minio.ensureBucket(sheetsBucket);
        await minio.putObject(sheetsBucket, key, buf, 'application/octet-stream');
      }

      if (item.corrupt) {
        // Scenario 16: Isolate corrupt sheet into DLQ/quarantine without blocking subsequent sheets
        await client.query(
          `INSERT INTO corrupt_sheet_quarantine (id, hub_id, batch_id, object_key, error_reason)
           VALUES ($1, $2, $3, $4, $5)`,
          [randomUUID(), session.hub_id, session.id, key, 'CORRUPT_IMAGE_STREAM_AT_INGEST'],
        );
        const corruptSheetId = randomUUID();
        await client.query(
          `INSERT INTO answer_sheets (
            id, applicant_id, shift_id, barcode, object_key, image_sha256, ingest_status, disposition_reason
          ) VALUES ($1, $2, $3, $4, $5, $6, 'CORRUPT_DLQ', 'CORRUPT_IMAGE_STREAM')
          ON CONFLICT DO NOTHING`,
          [corruptSheetId, item.applicantId, item.shiftId, item.barcode, key, sha256],
        );
        await enqueueDurableJob(client, {
          queueName: QUEUE_NAMES.SCAN_DLQ,
          jobName: 'quarantine-corrupt-sheet',
          jobId: `dlq_${corruptSheetId}`,
          priority: 10,
          payload: { sheetId: corruptSheetId, hubId: session.hub_id, objectKey: key, correlationId },
        });
        quarantinedCount += 1;
        continue;
      }

      const sheetId = randomUUID();
      const inserted = await client.query(
        `INSERT INTO answer_sheets (
          id, applicant_id, shift_id, barcode, object_key, image_sha256, ingest_status
        ) VALUES ($1, $2, $3, $4, $5, $6, 'RECEIVED')
        ON CONFLICT DO NOTHING
        RETURNING id`,
        [sheetId, item.applicantId, item.shiftId, item.barcode, key, sha256],
      );

      if ((inserted.rowCount ?? 0) === 0) {
        duplicateSheetCount += 1;
        continue;
      }

      await enqueueDurableJob(client, {
        queueName: QUEUE_NAMES.SCAN_INGEST,
        jobName: 'parse-omr-sheet',
        jobId: deterministicJobId.scanIngest(sheetId),
        priority: 5,
        payload: {
          sheetId,
          hubId: session.hub_id,
          objectKey: key,
          omrConfidence: item.omrConfidence ?? 0.99,
          correlationId,
        },
      });
      ingestedCount += 1;
    }

    receivedSet.add(input.chunkIndex);
    const sortedChunks = [...receivedSet].sort((a, b) => a - b);
    const completed = sortedChunks.length >= session.total_chunks;
    const nextStatus = completed ? 'COMPLETED' : 'UPLOADING';

    await client.query(
      `UPDATE upload_sessions
       SET received_chunks_json = $2::jsonb, status = $3::"UploadSessionStatus", updated_at = NOW()
       WHERE id = $1`,
      [session.id, JSON.stringify(sortedChunks), nextStatus],
    );

    await client.query('COMMIT');
    return {
      sessionStatus: nextStatus,
      receivedChunks: sortedChunks,
      ingestedCount,
      quarantinedCount,
      duplicateSheetCount,
    };
  } catch (err) {
    await client.query('ROLLBACK').catch(() => undefined);
    throw err;
  } finally {
    client.release();
  }
}

export async function processScanIngestJob(
  pool: Pool,
  minio: MinioStorageClient | null,
  sheetsBucket: string,
  input: {
    sheetId: string;
    hubId: string;
    objectKey: string;
    omrConfidence?: number;
  },
): Promise<{ status: string }> {
  const sheetRes = await pool.query(`SELECT * FROM answer_sheets WHERE id = $1`, [input.sheetId]);
  if ((sheetRes.rowCount ?? 0) === 0) return { status: 'NOT_FOUND' };
  const sheet = sheetRes.rows[0] as {
    id: string;
    applicant_id: string;
    shift_id: number;
    ingest_status: string;
    object_key: string;
  };

  if (sheet.ingest_status !== 'RECEIVED') {
    return { status: sheet.ingest_status };
  }

  // Check if attendance already marked ABSENT (Scenario 15)
  const attRes = await pool.query(
    `SELECT status::text AS status FROM attendance_records WHERE applicant_id = $1 AND shift_id = $2`,
    [sheet.applicant_id, sheet.shift_id],
  );
  if (attRes.rows[0]?.status === 'ABSENT') {
    await pool.query(
      `UPDATE answer_sheets
       SET ingest_status = 'FLAGGED_ABSENT', disposition_reason = 'CANDIDATE_MARKED_ABSENT', resolved_at = NOW()
       WHERE id = $1`,
      [sheet.id],
    );
    return { status: 'FLAGGED_ABSENT' };
  }

  let parsedResponses: Record<string, string[]> | null = null;
  try {
    if (minio) {
      const buf = await minio.getObjectBuffer(sheetsBucket, sheet.object_key);
      const json = JSON.parse(buf.toString('utf8')) as { responses?: Record<string, string[]> };
      if (!json || typeof json.responses !== 'object') {
        throw new Error('Malformed OMR JSON structure');
      }
      parsedResponses = json.responses;
    } else {
      parsedResponses = {};
    }
  } catch (err) {
    const client = await pool.connect();
    try {
      await client.query('BEGIN');
      await client.query(
        `UPDATE answer_sheets
         SET ingest_status = 'CORRUPT_DLQ', disposition_reason = $2
         WHERE id = $1`,
        [sheet.id, err instanceof Error ? err.message : 'CORRUPT_OMR_PAYLOAD'],
      );
      await client.query(
        `INSERT INTO corrupt_sheet_quarantine (id, hub_id, batch_id, object_key, error_reason)
         VALUES ($1, $2, $3, $4, $5)`,
        [randomUUID(), input.hubId, sheet.id, sheet.object_key, 'OMR_DECODE_FAILURE'],
      );
      await client.query('COMMIT');
    } finally {
      client.release();
    }
    return { status: 'CORRUPT_DLQ' };
  }

  // Unreadable OMR confidence -> route to Manual Review Queue without blocking other sheets (Scenario 8)
  if ((input.omrConfidence ?? 0.99) < 0.7) {
    const client = await pool.connect();
    try {
      await client.query('BEGIN');
      await client.query(
        `UPDATE answer_sheets
         SET ingest_status = 'MANUAL_REVIEW_PENDING',
             parsed_responses_json = $2::jsonb,
             disposition_reason = 'LOW_OMR_CONFIDENCE'
         WHERE id = $1`,
        [sheet.id, JSON.stringify(parsedResponses)],
      );
      await client.query(
        `INSERT INTO manual_review_tasks (id, sheet_id, reason, disposition)
         VALUES ($1, $2, 'Low optical mark contrast / ambiguous bubbles', 'PENDING')
         ON CONFLICT (sheet_id) DO NOTHING`,
        [randomUUID(), sheet.id],
      );
      await client.query('COMMIT');
    } finally {
      client.release();
    }
    return { status: 'MANUAL_REVIEW_PENDING' };
  }

  await pool.query(
    `UPDATE answer_sheets
     SET ingest_status = 'OMR_PARSED', parsed_responses_json = $2::jsonb
     WHERE id = $1`,
    [sheet.id, JSON.stringify(parsedResponses)],
  );
  return { status: 'OMR_PARSED' };
}

export async function ingestAttendanceBatch(
  pool: Pool,
  records: Array<{
    applicantId: string;
    shiftId: number;
    centreId: string;
    status: 'PRESENT' | 'ABSENT';
    markedAt: string;
  }>,
): Promise<{ syncedCount: number; flaggedAbsentSheets: number }> {
  const client = await pool.connect();
  let flaggedAbsentSheets = 0;

  try {
    await client.query('BEGIN');
    for (const rec of records) {
      await client.query(
        `INSERT INTO attendance_records (id, applicant_id, shift_id, centre_id, status, marked_at, synced_at)
         VALUES ($1, $2, $3, $4, $5::"AttendanceStatus", $6::timestamptz, NOW())
         ON CONFLICT (applicant_id, shift_id) DO UPDATE SET
           status = EXCLUDED.status,
           marked_at = EXCLUDED.marked_at,
           synced_at = NOW()`,
        [randomUUID(), rec.applicantId, rec.shiftId, rec.centreId, rec.status, rec.markedAt],
      );

      if (rec.status === 'ABSENT') {
        const sheetRes = await client.query(
          `UPDATE answer_sheets
           SET ingest_status = 'FLAGGED_ABSENT',
               disposition_reason = 'LATE_ATTENDANCE_ABSENT_CONFLICT',
               resolved_at = NOW()
           WHERE applicant_id = $1 AND shift_id = $2
           RETURNING id`,
          [rec.applicantId, rec.shiftId],
        );
        if ((sheetRes.rowCount ?? 0) > 0) {
          flaggedAbsentSheets += 1;
          await client.query(
            `UPDATE sheet_evaluations SET is_current = false WHERE sheet_id = $1`,
            [sheetRes.rows[0].id],
          );
        }
      } else if (rec.status === 'PRESENT') {
        await client.query(
          `UPDATE answer_sheets
           SET ingest_status = CASE
                 WHEN parsed_responses_json IS NOT NULL THEN 'OMR_PARSED'::"SheetIngestStatus"
                 ELSE 'RECEIVED'::"SheetIngestStatus"
               END,
               disposition_reason = NULL,
               resolved_at = NULL
           WHERE applicant_id = $1
             AND shift_id = $2
             AND ingest_status = 'FLAGGED_ABSENT'`,
          [rec.applicantId, rec.shiftId],
        );
      }
    }
    await client.query('COMMIT');
    return { syncedCount: records.length, flaggedAbsentSheets };
  } catch (err) {
    await client.query('ROLLBACK').catch(() => undefined);
    throw err;
  } finally {
    client.release();
  }
}
