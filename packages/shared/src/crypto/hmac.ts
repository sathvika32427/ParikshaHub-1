import { createHmac, timingSafeEqual } from 'node:crypto';

export function signHmacSha256(message: string, secret: string): string {
  return createHmac('sha256', secret).update(message).digest('hex');
}

export function verifyHmacSha256(message: string, signatureHex: string, secret: string): boolean {
  const cleanHex = signatureHex.replace(/^sha256=/, '');
  if (!/^[0-9a-f]{64}$/i.test(cleanHex)) {
    return false;
  }
  const expected = signHmacSha256(message, secret);
  const a = Buffer.from(expected, 'hex');
  const b = Buffer.from(cleanHex, 'hex');
  if (a.length !== b.length || a.length === 0) {
    return false;
  }
  return timingSafeEqual(a, b);
}

export interface QrTokenPayload {
  cardId: string;
  versionNo: number;
  jti: string;
}

export function signAdmitCardQrToken(payload: QrTokenPayload, secret: string): string {
  const body = `${payload.cardId}.${payload.versionNo}.${payload.jti}`;
  const sig = signHmacSha256(body, secret);
  return `${body}.${sig}`;
}

export function verifyAdmitCardQrToken(
  token: string,
  secret: string,
): { valid: true; payload: QrTokenPayload } | { valid: false } {
  const parts = token.split('.');
  if (parts.length !== 4) return { valid: false };
  const [cardId, versionStr, jti, sig] = parts;
  const versionNo = Number(versionStr);
  if (!cardId || !jti || !Number.isInteger(versionNo) || versionNo <= 0) {
    return { valid: false };
  }
  const body = `${cardId}.${versionNo}.${jti}`;
  if (!verifyHmacSha256(body, sig, secret)) {
    return { valid: false };
  }
  return { valid: true, payload: { cardId, versionNo, jti } };
}

export function signDepartmentWebhook(
  timestampSec: number,
  rawBody: string,
  secret: string,
): string {
  const digest = signHmacSha256(`${timestampSec}.${rawBody}`, secret);
  return `sha256=${digest}`;
}

export function verifyDepartmentWebhook(
  timestampSec: number,
  rawBody: string,
  signatureHeader: string,
  secret: string,
): boolean {
  return verifyHmacSha256(`${timestampSec}.${rawBody}`, signatureHeader, secret);
}
