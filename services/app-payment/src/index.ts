import express from 'express';
import { Pool } from 'pg';
import Redis from 'ioredis';
import { z } from 'zod';
import {
  EXAM_CYCLE_DEFAULT,
  MinioStorageClient,
  OutboxRelay,
  SAPTAGIRI_DISTRICTS,
  SystemClock,
  USER_ROLES,
  correlationMiddleware,
  createHealthRouter,
  createLogger,
  requireAuth,
  requireRole,
  validateServiceEnv,
  type AuthenticatedRequest,
} from '../../../packages/shared/src/index.js';
import {
  DomainConflictError,
  DomainValidationError,
  authenticateUser,
  createOrGetObjectionObligation,
  initiatePaymentAttempt,
  loginAsDemoRole,
  processPaymentWebhook,
  reconcilePaymentAttempt,
  registerUser,
  submitApplication,
  updateCandidatePhoto,
} from './domain/paymentCore.js';

const SERVICE_NAME = 'app-payment-api';
const env = validateServiceEnv({
  serviceName: SERVICE_NAME,
  portVar: 'APP_PAYMENT_PORT',
  database: { envVar: 'DATABASE_URL_APP_PAYMENT', expectedSchema: 'app_payment_schema' },
  requireRedis: true,
  requireMinio: true,
  requireJwtSecret: true,
});

const PORT = env.port!;
const JWT_SECRET = env.jwtSecret!;
const SIMULATORS_URL = process.env.SIMULATORS_URL?.trim() || 'http://simulators:4006';
const PHOTO_BUCKET = env.minio!.buckets.photos;
const logger = createLogger(SERVICE_NAME);

const pool = new Pool({ connectionString: env.databaseUrl! });
const redis = new Redis(env.redisUrl!);
const minio = new MinioStorageClient(env.minio);
const clock = new SystemClock(redis);

const outboxRelay = new OutboxRelay({
  pool,
  redis,
  onError: (err) => logger.error('OutboxRelay error', { error: String(err) }),
});

const app = express();
app.use(express.json({ limit: '15mb' }));
app.use(correlationMiddleware(SERVICE_NAME));
app.use(createHealthRouter({ serviceName: SERVICE_NAME, pool, redis, minio }));

const RegisterSchema = z.object({
  email: z.string().email(),
  phone: z.string().min(8),
  fullName: z.string().min(2),
  dob: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  password: z.string().min(6),
  role: z.enum(USER_ROLES).optional(),
  departmentId: z.string().nullable().optional(),
});

const LoginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

const ApplicationSchema = z.object({
  examCycle: z.string().optional(),
  prefDistrict1: z.string().min(2),
  prefDistrict2: z.string().min(2),
  prefDistrict3: z.string().min(2),
  needsGroundFloor: z.boolean().default(false),
  needsScribe: z.boolean().default(false),
  feeWaiverEligible: z.boolean().default(false),
  deptPreferences: z.array(z.string()).optional(),
  photoBase64: z.string().optional(),
  photoContentType: z.string().optional(),
});

// Auth endpoints
app.post('/api/auth/register', async (req, res) => {
  const parsed = RegisterSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.flatten() });
    return;
  }
  try {
    // Public self-registration is strictly CANDIDATE unless an existing ADMIN creates staff users
    const result = await registerUser(
      pool,
      { ...parsed.data, role: 'CANDIDATE', departmentId: null },
      JWT_SECRET,
    );
    res.status(201).json(result);
  } catch (err) {
    if (err instanceof DomainConflictError) {
      res.status(409).json({ error: err.message });
      return;
    }
    logger.error('Register error', { error: String(err) });
    res.status(500).json({ error: 'Registration failed' });
  }
});

app.post('/api/auth/login', async (req, res) => {
  const parsed = LoginSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Email and password required' });
    return;
  }
  const auth = await authenticateUser(pool, parsed.data.email, parsed.data.password, JWT_SECRET);
  if (!auth) {
    res.status(401).json({ error: 'Invalid credentials' });
    return;
  }
  res.json(auth);
});

app.post('/api/auth/demo-login', async (req, res) => {
  if (process.env.NODE_ENV === 'production') {
    res.status(403).json({ error: 'Demo login is disabled in production' });
    return;
  }
  const roleSchema = z.object({
    role: z.enum(USER_ROLES),
    departmentId: z.string().nullable().optional(),
  });
  const parsed = roleSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Valid role required' });
    return;
  }
  const auth = await loginAsDemoRole(pool, parsed.data.role, JWT_SECRET, parsed.data.departmentId);
  res.json(auth);
});

app.get('/api/auth/me', requireAuth(JWT_SECRET), async (req: AuthenticatedRequest, res) => {
  const userRes = await pool.query(
    `SELECT id, email, phone, full_name, dob::text AS dob, role::text AS role, department_id, created_at
     FROM applicants WHERE id = $1`,
    [req.auth!.sub],
  );
  if ((userRes.rowCount ?? 0) === 0) {
    res.status(404).json({ error: 'User not found' });
    return;
  }
  const row = userRes.rows[0] as Record<string, unknown>;
  res.json({
    id: row.id,
    email: row.email,
    phone: row.phone,
    fullName: row.full_name,
    dob: row.dob,
    role: row.role,
    departmentId: row.department_id,
  });
});

// Candidate application routes
app.get('/api/applications/districts', (_req, res) => {
  res.json({ districts: SAPTAGIRI_DISTRICTS, defaultExamCycle: EXAM_CYCLE_DEFAULT });
});

app.get('/api/applications/admin-list', requireRole(['ADMIN', 'HELPDESK'], JWT_SECRET), async (_req, res) => {
  const rows = await pool.query(
    `SELECT a.id, a.applicant_id, a.exam_cycle, a.pref_district_1, a.pref_district_2, a.pref_district_3,
            a.needs_ground_floor, a.needs_scribe, a.fee_waiver_eligible, a.status::text AS status,
            a.applied_at, u.full_name, u.email, u.phone,
            COALESCE(fo.status::text, 'PENDING') AS fee_status,
            CASE WHEN fo.status IN ('PAID', 'WAIVED') THEN 'ELIGIBLE' ELSE 'PAYMENT_PENDING' END AS eligibility_status
     FROM applications a
     JOIN applicants u ON u.id = a.applicant_id
     LEFT JOIN fee_obligations fo
       ON fo.applicant_id = a.applicant_id
      AND fo.obligation_type = 'EXAM_FEE'
      AND fo.reference_id = a.exam_cycle
     ORDER BY a.applied_at DESC
     LIMIT 200`,
  );
  res.json({ applications: rows.rows });
});

app.get('/api/applications/me', requireRole(['CANDIDATE'], JWT_SECRET), async (req: AuthenticatedRequest, res) => {
  const appRes = await pool.query(
    `SELECT a.*, u.full_name, u.email, u.phone, u.dob::text AS dob
     FROM applications a
     JOIN applicants u ON u.id = a.applicant_id
     WHERE a.applicant_id = $1`,
    [req.auth!.sub],
  );
  const obRes = await pool.query(
    `SELECT * FROM fee_obligations WHERE applicant_id = $1 ORDER BY created_at DESC`,
    [req.auth!.sub],
  );
  const rawApp = (appRes.rows[0] as Record<string, unknown> | undefined) ?? null;
  const examOb = obRes.rows.find(
    (o) => o.obligation_type === 'EXAM_FEE' && (!rawApp || String(o.reference_id) === String(rawApp.exam_cycle)),
  );
  const feeStatus = examOb ? String(examOb.status) : 'PENDING';
  const eligibilityStatus = feeStatus === 'PAID' || feeStatus === 'WAIVED' ? 'ELIGIBLE' : 'PAYMENT_PENDING';
  const application = rawApp
    ? { ...rawApp, fee_status: feeStatus, eligibility_status: eligibilityStatus }
    : null;
  res.json({
    application,
    obligations: obRes.rows,
  });
});

app.post('/api/applications', requireRole(['CANDIDATE'], JWT_SECRET), async (req: AuthenticatedRequest, res) => {
  const parsed = ApplicationSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.flatten() });
    return;
  }
  try {
    const result = await submitApplication(
      pool,
      minio,
      PHOTO_BUCKET,
      clock,
      { ...parsed.data, applicantId: req.auth!.sub },
      req.correlationId,
    );
    res.status(201).json(result);
  } catch (err) {
    if (err instanceof DomainValidationError) {
      res.status(400).json({ error: err.message });
      return;
    }
    logger.error('Application submission error', { error: String(err) });
    res.status(500).json({ error: 'Failed to submit application' });
  }
});

app.put('/api/applications/me/photo', requireRole(['CANDIDATE'], JWT_SECRET), async (req: AuthenticatedRequest, res) => {
  const photoBase64 = String(req.body?.photoBase64 ?? '');
  const photoContentType = String(req.body?.photoContentType ?? 'image/jpeg');
  if (!photoBase64) {
    res.status(400).json({ error: 'photoBase64 is required' });
    return;
  }
  try {
    const result = await updateCandidatePhoto(
      pool,
      minio,
      PHOTO_BUCKET,
      req.auth!.sub,
      photoBase64,
      photoContentType,
      req.correlationId,
    );
    res.json(result);
  } catch (err) {
    if (err instanceof DomainValidationError) {
      res.status(400).json({ error: err.message });
      return;
    }
    logger.error('Photo update error', { error: String(err) });
    res.status(500).json({ error: 'Failed to update photo' });
  }
});

app.get('/api/applications/me/photo', requireRole(['CANDIDATE'], JWT_SECRET), async (req: AuthenticatedRequest, res) => {
  const rowRes = await pool.query(
    'SELECT photo_object_key FROM applications WHERE applicant_id = $1',
    [req.auth!.sub],
  );
  const key = rowRes.rows[0]?.photo_object_key as string | undefined;
  if (!key) {
    res.status(404).json({ error: 'No candidate photo uploaded' });
    return;
  }
  const buf = await minio.getObjectBuffer(PHOTO_BUCKET, key);
  res.setHeader('content-type', key.endsWith('.png') ? 'image/png' : 'image/jpeg');
  res.send(buf);
});

// Candidate & Finance Payment routes
app.get('/api/payments/obligations', requireRole(['CANDIDATE', 'FINANCE', 'ADMIN'], JWT_SECRET), async (req: AuthenticatedRequest, res) => {
  const targetApplicantId =
    req.auth!.role === 'CANDIDATE' ? req.auth!.sub : (req.query.applicantId ? String(req.query.applicantId) : req.auth!.sub);

  const obligations = await pool.query(
    `SELECT o.*,
            COALESCE(json_agg(DISTINCT a.*) FILTER (WHERE a.id IS NOT NULL), '[]') AS attempts,
            row_to_json(r.*) AS refund
     FROM fee_obligations o
     LEFT JOIN payment_attempts a ON a.obligation_id = o.id
     LEFT JOIN refund_records r ON r.obligation_id = o.id
     WHERE o.applicant_id = $1
     GROUP BY o.id, r.id
     ORDER BY o.created_at DESC`,
    [targetApplicantId],
  );
  res.json({ obligations: obligations.rows });
});

app.post('/api/payments/objection-fee', requireRole(['CANDIDATE'], JWT_SECRET), async (req: AuthenticatedRequest, res) => {
  const referenceId = String(req.body?.referenceId ?? '').trim();
  if (!referenceId) {
    res.status(400).json({ error: 'referenceId (objectionId) required' });
    return;
  }
  const obligation = await createOrGetObjectionObligation(pool, req.auth!.sub, referenceId);
  res.status(201).json({ obligation });
});

app.post('/api/payments/initiate', requireRole(['CANDIDATE'], JWT_SECRET), async (req: AuthenticatedRequest, res) => {
  const obligationId = String(req.body?.obligationId ?? '');
  const idempotencyKey = String(req.body?.idempotencyKey ?? '').trim();
  if (!obligationId || !idempotencyKey) {
    res.status(400).json({ error: 'obligationId and idempotencyKey are required' });
    return;
  }
  try {
    const result = await initiatePaymentAttempt(
      pool,
      SIMULATORS_URL,
      req.auth!.sub,
      obligationId,
      idempotencyKey,
      req.correlationId,
    );
    res.status(201).json(result);
  } catch (err) {
    if (err instanceof DomainConflictError) {
      res.status(409).json({ error: err.message });
      return;
    }
    if (err instanceof DomainValidationError) {
      res.status(400).json({ error: err.message });
      return;
    }
    logger.error('Payment initiate error', { error: String(err) });
    res.status(500).json({ error: 'Failed to initiate payment' });
  }
});

// Webhook callback endpoint called by Payment Gateway Simulator
app.post('/api/payments/webhook', async (req, res) => {
  try {
    const result = await processPaymentWebhook(pool, SIMULATORS_URL, req.body ?? {}, req.correlationId);
    res.json(result);
  } catch (err) {
    logger.error('Webhook processing error', { error: String(err) });
    res.status(500).json({ error: 'Webhook processing error' });
  }
});

app.post('/api/payments/reconcile/:attemptId', requireRole(['CANDIDATE', 'FINANCE', 'ADMIN'], JWT_SECRET), async (req: AuthenticatedRequest, res) => {
  if (req.auth!.role === 'CANDIDATE') {
    const owner = await pool.query(
      `SELECT o.applicant_id FROM payment_attempts a JOIN fee_obligations o ON o.id = a.obligation_id WHERE a.id = $1`,
      [req.params.attemptId],
    );
    if (owner.rows[0]?.applicant_id !== req.auth!.sub) {
      res.status(403).json({ error: 'Forbidden' });
      return;
    }
  }
  const result = await reconcilePaymentAttempt(pool, SIMULATORS_URL, req.params.attemptId, req.correlationId);
  res.json(result);
});

// Finance Officer Overview & Ledger
app.get('/api/payments/finance/overview', requireRole(['FINANCE', 'ADMIN'], JWT_SECRET), async (_req, res) => {
  const summaryRes = await pool.query(`
    SELECT
      COUNT(*)::int AS total_obligations,
      COUNT(*) FILTER (WHERE status = 'PAID')::int AS paid_count,
      COUNT(*) FILTER (WHERE status = 'WAIVED')::int AS waived_count,
      COUNT(*) FILTER (WHERE status = 'PENDING')::int AS pending_count,
      COUNT(*) FILTER (WHERE status = 'REFUNDED')::int AS refunded_count,
      COALESCE(SUM(amount_paise) FILTER (WHERE status = 'PAID'), 0)::bigint AS collected_paise,
      COALESCE(SUM(amount_paise) FILTER (WHERE status = 'REFUNDED'), 0)::bigint AS refunded_paise
    FROM fee_obligations
  `);
  const obligationsRes = await pool.query(`
    SELECT o.*, u.full_name, u.email
    FROM fee_obligations o
    JOIN applicants u ON u.id = o.applicant_id
    ORDER BY o.updated_at DESC
    LIMIT 100
  `);
  const anomaliesRes = await pool.query(`
    SELECT a.*, o.applicant_id, o.obligation_type, o.reference_id
    FROM payment_attempts a
    JOIN fee_obligations o ON o.id = a.obligation_id
    WHERE a.status IN ('PENDING_RECONCILE', 'INITIATED', 'LATE_CAPTURED_DUPLICATE', 'FAILED')
    ORDER BY a.updated_at DESC
    LIMIT 100
  `);
  const refundsRes = await pool.query(`
    SELECT r.*, o.applicant_id, o.obligation_type, o.reference_id
    FROM refund_records r
    JOIN fee_obligations o ON o.id = r.obligation_id
    ORDER BY r.updated_at DESC
    LIMIT 100
  `);

  res.json({
    summary: summaryRes.rows[0],
    obligations: obligationsRes.rows,
    anomalies: anomaliesRes.rows,
    refunds: refundsRes.rows,
  });
});

app.post('/api/payments/finance/reconcile-pending', requireRole(['FINANCE', 'ADMIN'], JWT_SECRET), async (req, res) => {
  const pending = await pool.query(
    `SELECT id FROM payment_attempts WHERE status IN ('INITIATED', 'PENDING_RECONCILE') ORDER BY created_at ASC LIMIT 50`,
  );
  const outcomes = [];
  for (const row of pending.rows) {
    const out = await reconcilePaymentAttempt(pool, SIMULATORS_URL, String(row.id), req.correlationId);
    outcomes.push({ attemptId: row.id, ...out });
  }
  res.json({ reconciledCount: outcomes.length, outcomes });
});

// Controllable SystemClock
app.get('/api/admin/clock', async (_req, res) => {
  await clock.syncFromRedis();
  res.json({ now: clock.now().toISOString(), state: clock.getState() });
});

app.put('/api/admin/clock', requireRole(['ADMIN'], JWT_SECRET), async (req, res) => {
  const { mode, frozenAt, advanceMs } = req.body ?? {};
  if (mode === 'REAL') {
    await clock.resetToReal();
  } else if (typeof advanceMs === 'number') {
    await clock.advanceByMs(advanceMs);
  } else if (frozenAt) {
    await clock.setVirtualFrozen(String(frozenAt));
  } else {
    res.status(400).json({ error: 'Provide mode=REAL, frozenAt, or advanceMs' });
    return;
  }
  res.json({ now: clock.now().toISOString(), state: clock.getState() });
});

app.get('/info', (_req, res) => {
  res.json({
    service: SERVICE_NAME,
    ownedSchema: 'app_payment_schema',
    phase: 4,
    status: 'operational',
  });
});

outboxRelay.start();

const server = app.listen(PORT, '0.0.0.0', () => {
  logger.info(`${SERVICE_NAME} listening on port ${PORT}`);
});

const shutdown = async () => {
  outboxRelay.stop();
  server.close();
  await pool.end();
  redis.disconnect();
  process.exit(0);
};

process.on('SIGTERM', () => void shutdown());
process.on('SIGINT', () => void shutdown());
