import { createHash, randomUUID } from 'node:crypto';
import type { Pool } from 'pg';
import { PDFDocument, StandardFonts, rgb } from 'pdf-lib';
import QRCode from 'qrcode';
import {
  EVENT_TYPES,
  MinioStorageClient,
  objectKeys,
  signAdmitCardQrToken,
  verifyAdmitCardQrToken,
  writeOutboxEvent,
} from '../../../../packages/shared/src/index.js';

export async function generateAdmitCardForApplicant(
  pool: Pool,
  minio: MinioStorageClient,
  buckets: { photos: string; admitCards: string },
  qrSecret: string,
  input: {
    applicantId: string;
    seatAssignmentId: string;
    versionNo: number;
    correlationId: string;
  },
): Promise<{ versionNo: number; objectKey: string; qrToken: string }> {
  const client = await pool.connect();
  let details: {
    admitCardId: string;
    examCycle: string;
    photoObjectKey: string | null;
    photoSha256: string;
    centreCode: string;
    centreName: string;
    districtCode: string;
    shiftId: number;
    seatNumber: number;
    isGroundFloor: boolean;
    hasScribe: boolean;
    qrTokenJti: string;
  };

  try {
    await client.query('BEGIN');

    const cardRes = await client.query(
      `INSERT INTO admit_cards (id, applicant_id, active_version, status, updated_at)
       VALUES ($1, $2, 0, 'PENDING', NOW())
       ON CONFLICT (applicant_id) DO UPDATE SET updated_at = NOW()
       RETURNING id, active_version`,
      [randomUUID(), input.applicantId],
    );
    const admitCardId = String(cardRes.rows[0].id);

    // Check idempotency if this versionNo was already ACTIVE
    const existingVer = await client.query(
      `SELECT version_no, object_key, qr_token_jti, status::text AS status
       FROM admit_card_versions
       WHERE applicant_id = $1 AND version_no = $2`,
      [input.applicantId, input.versionNo],
    );
    if ((existingVer.rowCount ?? 0) > 0 && existingVer.rows[0].status === 'ACTIVE') {
      await client.query('COMMIT');
      const v = existingVer.rows[0] as { version_no: number; object_key: string; qr_token_jti: string };
      return {
        versionNo: Number(v.version_no),
        objectKey: v.object_key,
        qrToken: signAdmitCardQrToken(
          { cardId: admitCardId, versionNo: Number(v.version_no), jti: v.qr_token_jti },
          qrSecret,
        ),
      };
    }

    const seatRes = await client.query(
      `SELECT sa.id, sa.seat_number, sa.is_ground_floor, sa.has_scribe, sa.status::text AS seat_status,
              cs.shift_id, c.code AS centre_code, c.name AS centre_name, c.district_code,
              ai.exam_cycle, ai.photo_object_key, ai.photo_sha256
       FROM seat_assignments sa
       JOIN centre_shifts cs ON cs.id = sa.centre_shift_id
       JOIN centres c ON c.id = cs.centre_id
       JOIN applicant_allocation_inputs ai ON ai.applicant_id = sa.applicant_id
       WHERE sa.id = $1 AND sa.applicant_id = $2`,
      [input.seatAssignmentId, input.applicantId],
    );
    if ((seatRes.rowCount ?? 0) === 0) {
      throw new Error(`SeatAssignment ${input.seatAssignmentId} not found for admit card`);
    }
    const row = seatRes.rows[0];
    if (row.seat_status !== 'ACTIVE') {
      throw new Error(`Skipping admit card generation for non-active seat (${row.seat_status})`);
    }

    details = {
      admitCardId,
      examCycle: String(row.exam_cycle),
      photoObjectKey: row.photo_object_key ? String(row.photo_object_key) : null,
      photoSha256: row.photo_sha256 ? String(row.photo_sha256) : 'no-photo',
      centreCode: String(row.centre_code),
      centreName: String(row.centre_name),
      districtCode: String(row.district_code),
      shiftId: Number(row.shift_id),
      seatNumber: Number(row.seat_number),
      isGroundFloor: Boolean(row.is_ground_floor),
      hasScribe: Boolean(row.has_scribe),
      qrTokenJti: randomUUID(),
    };
    await client.query('COMMIT');
  } catch (err) {
    await client.query('ROLLBACK').catch(() => undefined);
    throw err;
  } finally {
    client.release();
  }

  // Generate QR PNG + PDF bytes + store in MinIO outside DB transaction
  const qrToken = signAdmitCardQrToken(
    { cardId: details.admitCardId, versionNo: input.versionNo, jti: details.qrTokenJti },
    qrSecret,
  );

  const compositeHash = createHash('sha256')
    .update(`${details.photoSha256}:${input.seatAssignmentId}:${input.versionNo}`)
    .digest('hex');
  const objectKey = objectKeys.admitCard(
    details.examCycle,
    input.applicantId,
    input.versionNo,
    compositeHash,
  );

  const pdfDoc = await PDFDocument.create();
  const page = pdfDoc.addPage([595, 842]);
  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const fontReg = await pdfDoc.embedFont(StandardFonts.Helvetica);

  page.drawRectangle({ x: 36, y: 740, width: 523, height: 66, color: rgb(0.06, 0.09, 0.16) });
  page.drawText('SAPTAGIRI STATE RECRUITMENT BOARD — PARIKSHAHUB', {
    x: 52,
    y: 778,
    size: 13,
    font: fontBold,
    color: rgb(1, 1, 1),
  });
  page.drawText(`OFFICIAL EXAMINATION ADMIT CARD · CYCLE ${details.examCycle}`, {
    x: 52,
    y: 756,
    size: 10,
    font: fontReg,
    color: rgb(0.8, 0.86, 0.96),
  });

  const lines = [
    `Applicant ID: ${input.applicantId}`,
    `Admit Card Version: v${input.versionNo}`,
    `Examination Centre: ${details.centreCode} — ${details.centreName} (${details.districtCode})`,
    `Shift Number: Shift ${details.shiftId}`,
    `Seat Number: ${details.seatNumber}`,
    `Ground Floor Seat: ${details.isGroundFloor ? 'YES (Accessible / Ground)' : 'NO'}`,
    `Scribe Provision: ${details.hasScribe ? 'APPROVED' : 'NOT REQUIRED'}`,
    `Photo Fingerprint (SHA-256): ${details.photoSha256.slice(0, 24)}...`,
    `QR Verification JTI: ${details.qrTokenJti}`,
  ];

  let yPos = 700;
  for (const line of lines) {
    page.drawText(line, { x: 52, y: yPos, size: 11, font: fontReg, color: rgb(0.1, 0.12, 0.18) });
    yPos -= 24;
  }

  // Embed QR code
  const qrPngBuf = await QRCode.toBuffer(qrToken, { width: 160, margin: 1 });
  const qrImage = await pdfDoc.embedPng(qrPngBuf);
  page.drawImage(qrImage, { x: 400, y: 540, width: 140, height: 140 });
  page.drawText('Scan to verify live QR validity', {
    x: 398,
    y: 522,
    size: 9,
    font: fontReg,
    color: rgb(0.35, 0.4, 0.48),
  });

  // Optionally embed photo if PNG or JPEG exists in MinIO
  if (details.photoObjectKey) {
    try {
      const photoBuf = await minio.getObjectBuffer(buckets.photos, details.photoObjectKey);
      const embedded = details.photoObjectKey.endsWith('.png')
        ? await pdfDoc.embedPng(photoBuf)
        : await pdfDoc.embedJpg(photoBuf);
      page.drawImage(embedded, { x: 400, y: 370, width: 120, height: 130 });
    } catch {
      page.drawRectangle({ x: 400, y: 370, width: 120, height: 130, borderWidth: 1, borderColor: rgb(0.6, 0.65, 0.72) });
      page.drawText('Photo Ref Attached', { x: 412, y: 432, size: 9, font: fontReg });
    }
  }

  const pdfBytes = Buffer.from(await pdfDoc.save());
  await minio.ensureBucket(buckets.admitCards);
  await minio.putObject(buckets.admitCards, objectKey, pdfBytes, 'application/pdf');

  // Persist active admit card version atomically
  const commitClient = await pool.connect();
  try {
    await commitClient.query('BEGIN');
    await commitClient.query(
      `UPDATE admit_card_versions
       SET status = 'SUPERSEDED'
       WHERE applicant_id = $1 AND status = 'ACTIVE'`,
      [input.applicantId],
    );

    await commitClient.query(
      `INSERT INTO admit_card_versions (
        id, admit_card_id, applicant_id, version_no, seat_assignment_id,
        photo_sha256, qr_token_jti, object_key, status
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, 'ACTIVE')
      ON CONFLICT (applicant_id, version_no) DO UPDATE SET
        object_key = EXCLUDED.object_key,
        photo_sha256 = EXCLUDED.photo_sha256,
        qr_token_jti = EXCLUDED.qr_token_jti,
        status = 'ACTIVE'`,
      [
        randomUUID(),
        details.admitCardId,
        input.applicantId,
        input.versionNo,
        input.seatAssignmentId,
        details.photoSha256,
        details.qrTokenJti,
        objectKey,
      ],
    );

    await commitClient.query(
      `UPDATE admit_cards
       SET active_version = $2, status = 'READY', current_object_key = $3, updated_at = NOW()
       WHERE id = $1`,
      [details.admitCardId, input.versionNo, objectKey],
    );

    await writeOutboxEvent(commitClient, {
      eventType: EVENT_TYPES.ADMIT_CARD_ISSUED,
      aggregateType: 'AdmitCard',
      aggregateId: details.admitCardId,
      correlationId: input.correlationId,
      payload: {
        admitCardId: details.admitCardId,
        applicantId: input.applicantId,
        versionNo: input.versionNo,
        seatAssignmentId: input.seatAssignmentId,
        centreCode: details.centreCode,
        shiftId: details.shiftId,
        seatNumber: details.seatNumber,
        objectKey,
      },
    });

    await commitClient.query('COMMIT');
    return { versionNo: input.versionNo, objectKey, qrToken };
  } catch (err) {
    await commitClient.query('ROLLBACK').catch(() => undefined);
    throw err;
  } finally {
    commitClient.release();
  }
}

export async function verifyAdmitCardQr(
  pool: Pool,
  qrSecret: string,
  token: string,
): Promise<{
  valid: boolean;
  reason: string;
  applicantId?: string;
  versionNo?: number;
  activeVersion?: number;
  cardStatus?: string;
  seatAssignment?: {
    centreCode: string;
    centreName: string;
    districtCode: string;
    shiftId: number;
    seatNumber: number;
    isGroundFloor: boolean;
    hasScribe: boolean;
  };
  details?: Record<string, unknown>;
}> {
  const verified = verifyAdmitCardQrToken(token.trim(), qrSecret);
  if (!verified.valid) {
    return { valid: false, reason: 'INVALID_HMAC_SIGNATURE' };
  }

  const { cardId, versionNo, jti } = verified.payload;
  const res = await pool.query(
    `SELECT v.status::text AS version_status, v.version_no, v.applicant_id, v.photo_sha256,
            ac.status::text AS card_status, ac.active_version,
            sa.seat_number, sa.is_ground_floor, sa.has_scribe, sa.status::text AS seat_status,
            cs.shift_id, c.code AS centre_code, c.name AS centre_name, c.district_code, c.status::text AS centre_status
     FROM admit_card_versions v
     JOIN admit_cards ac ON ac.id = v.admit_card_id
     JOIN seat_assignments sa ON sa.id = v.seat_assignment_id
     JOIN centre_shifts cs ON cs.id = sa.centre_shift_id
     JOIN centres c ON c.id = cs.centre_id
     WHERE v.admit_card_id = $1 AND v.version_no = $2 AND v.qr_token_jti = $3`,
    [cardId, versionNo, jti],
  );

  if ((res.rowCount ?? 0) === 0) {
    return { valid: false, reason: 'ADMIT_CARD_RECORD_NOT_FOUND' };
  }

  const row = res.rows[0];
  if (row.version_status !== 'ACTIVE' || row.card_status !== 'READY' || Number(row.active_version) !== versionNo) {
    return {
      valid: false,
      reason: `ADMIT_CARD_${row.version_status}`,
      applicantId: String(row.applicant_id),
      versionNo: Number(row.version_no),
      activeVersion: Number(row.active_version),
      cardStatus: String(row.card_status),
      details: { applicantId: row.applicant_id, versionNo, activeVersion: row.active_version },
    };
  }
  if (row.seat_status !== 'ACTIVE' || row.centre_status !== 'OPEN') {
    return {
      valid: false,
      reason: `SEAT_OR_CENTRE_${row.centre_status === 'CANCELLED' ? 'CANCELLED' : row.seat_status}`,
      applicantId: String(row.applicant_id),
      versionNo: Number(row.version_no),
      activeVersion: Number(row.active_version),
      cardStatus: String(row.card_status),
    };
  }

  return {
    valid: true,
    reason: 'VALID_ACTIVE_ADMIT_CARD',
    applicantId: String(row.applicant_id),
    versionNo: Number(row.version_no),
    activeVersion: Number(row.active_version),
    cardStatus: String(row.card_status),
    seatAssignment: {
      centreCode: String(row.centre_code),
      centreName: String(row.centre_name),
      districtCode: String(row.district_code),
      shiftId: Number(row.shift_id),
      seatNumber: Number(row.seat_number),
      isGroundFloor: Boolean(row.is_ground_floor),
      hasScribe: Boolean(row.has_scribe),
    },
    details: {
      applicantId: row.applicant_id,
      versionNo: row.version_no,
      centreCode: row.centre_code,
      centreName: row.centre_name,
      districtCode: row.district_code,
      shiftId: row.shift_id,
      seatNumber: row.seat_number,
      isGroundFloor: row.is_ground_floor,
      hasScribe: row.has_scribe,
      photoSha256: row.photo_sha256,
    },
  };
}
