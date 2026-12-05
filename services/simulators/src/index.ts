import express from 'express';
import { randomUUID } from 'node:crypto';
import {
  correlationMiddleware,
  createHealthRouter,
  createLogger,
  requireRole,
  validateServiceEnv,
  verifyDepartmentWebhook,
} from '../../../packages/shared/src/index.js';

const env = validateServiceEnv({
  serviceName: 'simulators',
  portVar: 'SIMULATORS_PORT',
  requireWebhookSecret: true,
  requireJwtSecret: true,
});

const PORT = env.port!;
const JWT_SECRET = env.jwtSecret!;
const WEBHOOK_SECRET = env.deptWebhookHmacSecret!;
const APP_PAYMENT_URL = process.env.APP_PAYMENT_URL?.trim() || 'http://app-payment-api:4001';
const logger = createLogger('simulators');

export interface SimulatorFaultConfig {
  paymentTimeout: boolean;
  paymentDuplicateCallback: boolean;
  paymentStatusMismatch: boolean;
  smsSilentDropRate: number;
  smsTpsLimit: number;
  whatsappDelayedReceiptMs: number;
  whatsappTpsLimit: number;
  scanHubBreakAtChunk: number | null;
  departmentEndpointDown: boolean;
  downDepartments: string[];
}

const faultConfig: SimulatorFaultConfig = {
  paymentTimeout: false,
  paymentDuplicateCallback: false,
  paymentStatusMismatch: false,
  smsSilentDropRate: 0.02,
  smsTpsLimit: Number(process.env.SMS_TPS_LIMIT ?? 100),
  whatsappDelayedReceiptMs: 2000,
  whatsappTpsLimit: Number(process.env.WA_TPS_LIMIT ?? 450),
  scanHubBreakAtChunk: null,
  departmentEndpointDown: false,
  downDepartments: [],
};

interface SimOrder {
  orderId: string;
  attemptId: string;
  obligationId: string;
  amountPaise: number;
  gatewayTxnId: string;
  status: 'CREATED' | 'CAPTURED' | 'PENDING' | 'FAILED';
  createdAt: string;
}

interface SimMsgRecord {
  msgId: string;
  channel: 'SMS' | 'WHATSAPP';
  phone: string;
  body: string;
  idempotencyKey: string;
  acceptedAt: string;
  internalStatus: 'DELIVERED' | 'SILENT_DROP' | 'PENDING_RECEIPT';
  deliverAfterMs: number;
  createdTs: number;
}

interface SimRefundRecord {
  refundIdempotencyKey: string;
  gatewayRefundId: string;
  amountPaise: number;
  createdAt: string;
}

interface SimDeptDelivery {
  departmentId: string;
  timestampHeader: string;
  signatureValid: boolean;
  body: unknown;
  receivedAt: string;
}

const paymentOrders = new Map<string, SimOrder>();
const paymentRefunds = new Map<string, SimRefundRecord>();
const messageLogs = new Map<string, SimMsgRecord>();
const messageIdemIndex = new Map<string, string>();
const departmentDeliveries: SimDeptDelivery[] = [];
let smsDispatchSeq = 0;

function deterministicShouldDrop(rate: number, seedKey: string): boolean {
  if (rate <= 0) return false;
  if (rate >= 1) return true;
  smsDispatchSeq += 1;
  // Deterministic modulus pattern plus key hash mixing so drop rates match closely without pure randomness issues
  let hash = smsDispatchSeq * 2654435761;
  for (let i = 0; i < seedKey.length; i += 1) {
    hash = ((hash << 5) - hash + seedKey.charCodeAt(i)) | 0;
  }
  const bucket = Math.abs(hash) % 1000;
  return bucket < Math.round(rate * 1000);
}

const app = express();
app.use(
  express.json({
    limit: '15mb',
    verify: (req, _res, buf) => {
      (req as express.Request & { rawBody?: string }).rawBody = buf.toString('utf8');
    },
  }),
);
app.use(correlationMiddleware('simulators'));
app.use(createHealthRouter({ serviceName: 'simulators' }));

// Fault configuration switches
app.get('/sim/admin/faults', requireRole(['ADMIN', 'HELPDESK'], JWT_SECRET), (_req, res) => {
  res.json(faultConfig);
});

app.put('/sim/admin/faults', requireRole(['ADMIN'], JWT_SECRET), (req, res) => {
  if (process.env.NODE_ENV === 'production') {
    res.status(403).json({ error: 'Simulator fault injection is disabled in production mode' });
    return;
  }
  const body = req.body ?? {};
  if (typeof body.paymentTimeout === 'boolean') faultConfig.paymentTimeout = body.paymentTimeout;
  if (typeof body.paymentDuplicateCallback === 'boolean') {
    faultConfig.paymentDuplicateCallback = body.paymentDuplicateCallback;
  }
  if (typeof body.paymentStatusMismatch === 'boolean') {
    faultConfig.paymentStatusMismatch = body.paymentStatusMismatch;
  }
  if (typeof body.smsSilentDropRate === 'number') {
    faultConfig.smsSilentDropRate = Math.max(0, Math.min(1, body.smsSilentDropRate));
  }
  if (typeof body.smsTpsLimit === 'number' && body.smsTpsLimit > 0) {
    faultConfig.smsTpsLimit = body.smsTpsLimit;
  }
  if (typeof body.whatsappDelayedReceiptMs === 'number' && body.whatsappDelayedReceiptMs >= 0) {
    faultConfig.whatsappDelayedReceiptMs = body.whatsappDelayedReceiptMs;
  }
  if (typeof body.whatsappTpsLimit === 'number' && body.whatsappTpsLimit > 0) {
    faultConfig.whatsappTpsLimit = body.whatsappTpsLimit;
  }
  if (body.scanHubBreakAtChunk === null || typeof body.scanHubBreakAtChunk === 'number') {
    faultConfig.scanHubBreakAtChunk = body.scanHubBreakAtChunk;
  }
  if (typeof body.departmentEndpointDown === 'boolean') {
    faultConfig.departmentEndpointDown = body.departmentEndpointDown;
  }
  if (Array.isArray(body.downDepartments)) {
    faultConfig.downDepartments = body.downDepartments.map(String);
  }
  logger.info('Updated simulator fault switches', { faultConfig });
  res.json(faultConfig);
});

// 1. Payment Gateway Simulator
app.post('/sim/payment/orders', (req, res) => {
  const { attemptId, obligationId, amountPaise } = req.body ?? {};
  if (!attemptId || !obligationId || typeof amountPaise !== 'number') {
    res.status(400).json({ error: 'attemptId, obligationId, amountPaise are required' });
    return;
  }
  const orderId = `ord_${randomUUID().slice(0, 12)}`;
  const order: SimOrder = {
    orderId,
    attemptId: String(attemptId),
    obligationId: String(obligationId),
    amountPaise,
    gatewayTxnId: `txn_${randomUUID().slice(0, 14)}`,
    status: 'CREATED',
    createdAt: new Date().toISOString(),
  };
  paymentOrders.set(orderId, order);
  res.status(201).json(order);
});

app.get('/sim/payment/orders/:orderId/status', (req, res) => {
  const order = paymentOrders.get(req.params.orderId);
  if (!order) {
    res.status(404).json({ error: 'Simulated order not found' });
    return;
  }
  // If mismatch fault enabled while captured, status query lags behind callback or vice versa
  const reportedStatus =
    faultConfig.paymentStatusMismatch && order.status === 'CAPTURED' ? 'PENDING' : order.status;
  res.json({
    orderId: order.orderId,
    attemptId: order.attemptId,
    gatewayTxnId: order.gatewayTxnId,
    amountPaise: order.amountPaise,
    status: reportedStatus,
  });
});

app.post('/sim/payment/orders/:orderId/complete', async (req, res) => {
  const order = paymentOrders.get(req.params.orderId);
  if (!order) {
    res.status(404).json({ error: 'Simulated order not found' });
    return;
  }

  const outcome = req.body?.outcome === 'FAILED' ? 'FAILED' : 'CAPTURED';
  const callbackUrl = req.body?.callbackUrl || `${APP_PAYMENT_URL}/api/payments/webhook`;
  const forceTimeout = req.body?.simulateTimeout ?? faultConfig.paymentTimeout;
  const forceDuplicate = req.body?.simulateDuplicate ?? faultConfig.paymentDuplicateCallback;

  order.status = outcome;

  const sendCallback = async (tag: string) => {
    try {
      await fetch(callbackUrl, {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          'x-correlation-id': req.correlationId,
        },
        body: JSON.stringify({
          orderId: order.orderId,
          attemptId: order.attemptId,
          obligationId: order.obligationId,
          gatewayTxnId: order.gatewayTxnId,
          amountPaise: order.amountPaise,
          status: outcome,
          source: tag,
        }),
      });
    } catch (err) {
      logger.warn('Simulator payment callback failed', { tag, error: String(err) });
    }
  };

  if (forceTimeout) {
    // Gateway timed out on initial client redirect; optionally sends delayed callback(s) asynchronously
    if (forceDuplicate) {
      setTimeout(() => void sendCallback('sim-delayed-callback-1'), 350);
      setTimeout(() => void sendCallback('sim-delayed-callback-2'), 750);
    }
    res.status(504).json({
      error: 'Simulated payment gateway timeout (captured on gateway side)',
      orderId: order.orderId,
      gatewayTxnId: order.gatewayTxnId,
      status: outcome,
    });
    return;
  }

  await sendCallback('sim-immediate-callback');
  if (forceDuplicate) {
    await sendCallback('sim-duplicate-callback');
  }

  res.json({
    orderId: order.orderId,
    gatewayTxnId: order.gatewayTxnId,
    status: outcome,
    duplicateSent: Boolean(forceDuplicate),
  });
});

app.post('/sim/payment/refunds', (req, res) => {
  const { refundIdempotencyKey, amountPaise } = req.body ?? {};
  if (!refundIdempotencyKey || typeof amountPaise !== 'number') {
    res.status(400).json({ error: 'refundIdempotencyKey and amountPaise required' });
    return;
  }
  const existing = paymentRefunds.get(String(refundIdempotencyKey));
  if (existing) {
    res.json({ ...existing, deduplicated: true });
    return;
  }
  const rec: SimRefundRecord = {
    refundIdempotencyKey: String(refundIdempotencyKey),
    gatewayRefundId: `rfnd_${randomUUID().slice(0, 12)}`,
    amountPaise,
    createdAt: new Date().toISOString(),
  };
  paymentRefunds.set(rec.refundIdempotencyKey, rec);
  res.status(201).json({ ...rec, deduplicated: false });
});

// 2. SMS Vendor Simulator (accepts 202 and silently drops configurable % without telling caller)
app.post('/sim/sms/send', (req, res) => {
  const { phone, body, idempotencyKey } = req.body ?? {};
  if (!phone || !body || !idempotencyKey) {
    res.status(400).json({ error: 'phone, body, idempotencyKey required' });
    return;
  }
  const key = `SMS:${String(idempotencyKey)}`;
  const existingId = messageIdemIndex.get(key);
  if (existingId && messageLogs.has(existingId)) {
    const existing = messageLogs.get(existingId)!;
    res.status(202).json({
      providerMsgId: existing.msgId,
      status: 'ACCEPTED',
      deduplicated: true,
    });
    return;
  }

  const dropped = deterministicShouldDrop(faultConfig.smsSilentDropRate, String(idempotencyKey));
  const msgId = `sms_${randomUUID().slice(0, 14)}`;
  const rec: SimMsgRecord = {
    msgId,
    channel: 'SMS',
    phone: String(phone),
    body: String(body),
    idempotencyKey: String(idempotencyKey),
    acceptedAt: new Date().toISOString(),
    internalStatus: dropped ? 'SILENT_DROP' : 'DELIVERED',
    deliverAfterMs: 0,
    createdTs: Date.now(),
  };
  messageLogs.set(msgId, rec);
  messageIdemIndex.set(key, msgId);

  res.status(202).json({
    providerMsgId: msgId,
    status: 'ACCEPTED',
    deduplicated: false,
  });
});

app.get('/sim/sms/status/:msgId', (req, res) => {
  const rec = messageLogs.get(req.params.msgId);
  if (!rec || rec.channel !== 'SMS') {
    res.status(404).json({ error: 'SMS message not found' });
    return;
  }
  res.json({
    providerMsgId: rec.msgId,
    status: rec.internalStatus === 'SILENT_DROP' ? 'UNKNOWN' : 'DELIVERED',
    acceptedAt: rec.acceptedAt,
  });
});

// 3. WhatsApp Vendor Simulator (more reliable, delayed delivery receipt)
app.post('/sim/whatsapp/send', (req, res) => {
  const { phone, body, idempotencyKey } = req.body ?? {};
  if (!phone || !body || !idempotencyKey) {
    res.status(400).json({ error: 'phone, body, idempotencyKey required' });
    return;
  }
  const key = `WA:${String(idempotencyKey)}`;
  const existingId = messageIdemIndex.get(key);
  if (existingId && messageLogs.has(existingId)) {
    const existing = messageLogs.get(existingId)!;
    res.status(202).json({
      providerMsgId: existing.msgId,
      status: 'ACCEPTED',
      deduplicated: true,
    });
    return;
  }

  const msgId = `wa_${randomUUID().slice(0, 14)}`;
  const rec: SimMsgRecord = {
    msgId,
    channel: 'WHATSAPP',
    phone: String(phone),
    body: String(body),
    idempotencyKey: String(idempotencyKey),
    acceptedAt: new Date().toISOString(),
    internalStatus: faultConfig.whatsappDelayedReceiptMs > 0 ? 'PENDING_RECEIPT' : 'DELIVERED',
    deliverAfterMs: faultConfig.whatsappDelayedReceiptMs,
    createdTs: Date.now(),
  };
  messageLogs.set(msgId, rec);
  messageIdemIndex.set(key, msgId);

  res.status(202).json({
    providerMsgId: msgId,
    status: 'ACCEPTED',
    deduplicated: false,
  });
});

app.get('/sim/whatsapp/status/:msgId', (req, res) => {
  const rec = messageLogs.get(req.params.msgId);
  if (!rec || rec.channel !== 'WHATSAPP') {
    res.status(404).json({ error: 'WhatsApp message not found' });
    return;
  }
  const elapsed = Date.now() - rec.createdTs;
  const delivered = elapsed >= rec.deliverAfterMs;
  res.json({
    providerMsgId: rec.msgId,
    status: delivered ? 'DELIVERED' : 'SENT_AWAITING_RECEIPT',
    acceptedAt: rec.acceptedAt,
  });
});

app.get('/sim/messages/summary', (_req, res) => {
  const all = Array.from(messageLogs.values());
  res.json({
    totalMessages: all.length,
    smsAccepted: all.filter((m) => m.channel === 'SMS').length,
    smsSilentDrops: all.filter((m) => m.channel === 'SMS' && m.internalStatus === 'SILENT_DROP').length,
    whatsappAccepted: all.filter((m) => m.channel === 'WHATSAPP').length,
    recent: all.slice(-50).reverse(),
  });
});

// 4. Scanning Hub Batch Generator Simulator
app.post('/sim/scan-hub/generate-batch', (req, res) => {
  const hubId = String(req.body?.hubId || 'HUB-01');
  const shiftId = Number(req.body?.shiftId || 1);
  const count = Math.min(200, Math.max(1, Number(req.body?.count || 10)));
  const unreadableRatio = Number(req.body?.unreadableRatio ?? 0.1);
  const corruptCount = Math.max(0, Number(req.body?.corruptCount ?? 0));

  const sheets = Array.from({ length: count }, (_, idx) => {
    const seq = idx + 1;
    const isCorrupt = idx < corruptCount;
    const isUnreadable = !isCorrupt && idx < corruptCount + Math.round(count * unreadableRatio);
    const barcode = `OMR-${hubId}-S${shiftId}-${String(seq).padStart(4, '0')}`;
    const responses: Record<string, string[]> = {};
    for (let q = 1; q <= 150; q += 1) {
      const opt = ['A', 'B', 'C', 'D', ''][(q + idx) % 5];
      responses[String(q)] = opt ? [opt] : [];
    }
    return {
      barcode,
      shiftId,
      corrupt: isCorrupt,
      omrConfidence: isUnreadable ? 0.35 : 0.99,
      rawPayloadBase64: isCorrupt
        ? Buffer.from('CORRUPT_NOT_VALID_OMR_STREAM').toString('base64')
        : Buffer.from(JSON.stringify({ barcode, shiftId, responses })).toString('base64'),
    };
  });

  res.json({
    hubId,
    shiftId,
    breakAtChunk: faultConfig.scanHubBreakAtChunk,
    sheets,
  });
});

// 5. Department Receiver Webhook Simulator (verifies HMAC + honors endpoint-down fault switch)
app.post('/sim/department/:departmentId/webhook', (req, res) => {
  const deptId = req.params.departmentId;
  if (faultConfig.departmentEndpointDown || faultConfig.downDepartments.includes(deptId)) {
    res.status(503).json({
      error: `Department endpoint ${deptId} is temporarily unavailable (simulated outage)`,
    });
    return;
  }

  const tsHeader = req.header('x-pariksha-timestamp') || '';
  const sigHeader = req.header('x-pariksha-signature') || '';
  const rawBody = (req as express.Request & { rawBody?: string }).rawBody ?? JSON.stringify(req.body ?? {});
  const tsNum = Number(tsHeader);
  const signatureValid =
    Number.isFinite(tsNum) && verifyDepartmentWebhook(tsNum, rawBody, sigHeader, WEBHOOK_SECRET);

  if (!signatureValid) {
    res.status(401).json({ error: 'Invalid ParikshaHub webhook HMAC signature' });
    return;
  }

  const entry: SimDeptDelivery = {
    departmentId: deptId,
    timestampHeader: tsHeader,
    signatureValid,
    body: req.body,
    receivedAt: new Date().toISOString(),
  };
  departmentDeliveries.push(entry);
  res.status(200).json({ received: true, departmentId: deptId, signatureValid });
});

app.get('/sim/department/:departmentId/deliveries', (req, res) => {
  const list = departmentDeliveries.filter((d) => d.departmentId === req.params.departmentId);
  res.json({ departmentId: req.params.departmentId, count: list.length, deliveries: list });
});

app.get('/sim/info', (_req, res) => {
  res.json({
    service: 'simulators',
    phase: 4,
    simulatorsActive: ['payment-gateway', 'sms-vendor', 'whatsapp-vendor', 'scan-hub', 'department-receiver'],
    faultConfig,
  });
});

app.listen(PORT, '0.0.0.0', () => {
  logger.info(`Simulators host listening on port ${PORT}`);
});
