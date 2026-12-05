import { describe, expect, it } from 'vitest';
import {
  EnvValidationError,
  SchemaUpcasterRegistry,
  SystemClock,
  calculateNormalisedScore,
  computePopulationStats,
  createEventEnvelope,
  deterministicJobId,
  enqueueDurableJob,
  objectKeys,
  parseEventEnvelope,
  signAdmitCardQrToken,
  signDepartmentWebhook,
  validateServiceEnv,
  verifyAdmitCardQrToken,
  verifyDepartmentWebhook,
  writeOutboxEvent,
  type SqlExecutor,
} from '../../packages/shared/src/index.js';

describe('Phase 1 Shared Core Infrastructure (No External Daemons)', () => {
  it('validates domain event envelopes and rejects malformed inputs', () => {
    const envelope = createEventEnvelope({
      eventType: 'ExamFeePaid',
      aggregateType: 'FeeObligation',
      aggregateId: 'obl-1',
      aggregateSeq: 1,
      correlationId: 'corr-123',
      payload: { applicantId: 'app-1', amountPaise: 50000 },
    });

    const parsed = parseEventEnvelope(JSON.stringify(envelope));
    expect(parsed.eventId).toBe(envelope.eventId);
    expect(parsed.schemaVersion).toBe(1);
    expect(parsed.payload.amountPaise).toBe(50000);

    expect(() =>
      parseEventEnvelope({
        eventId: 'not-a-uuid',
        eventType: '',
        schemaVersion: 0,
      }),
    ).toThrow();
  });

  it('upcasts v1 AnswerKeyVersionPublished events to v2 cleanly', () => {
    const registry = new SchemaUpcasterRegistry().register(
      'AnswerKeyVersionPublished',
      1,
      2,
      (payload) => ({
        ...payload,
        changedQuestions: payload.changedQuestions ?? [],
        droppedQuestions: payload.droppedQuestions ?? [],
        multiCorrectQuestions: payload.multiCorrectQuestions ?? {},
      }),
    );

    const v1 = createEventEnvelope({
      eventType: 'AnswerKeyVersionPublished',
      schemaVersion: 1,
      aggregateType: 'AnswerKey',
      aggregateId: 'shift-1-v1',
      correlationId: 'corr-upcast',
      payload: { shiftId: 1, versionNo: 1, stage: 'PROVISIONAL' },
    });

    const v2 = registry.upcast(v1, 2);
    expect(v2.schemaVersion).toBe(2);
    expect(v2.payload.stage).toBe('PROVISIONAL');
    expect(v2.payload.changedQuestions).toEqual([]);
    expect(v2.payload.droppedQuestions).toEqual([]);
  });

  it('produces deterministic, BullMQ-safe job IDs and object keys', () => {
    const idA = deterministicJobId.admitCard('app-101', 2);
    const idB = deterministicJobId.admitCard('app-101', 2);
    const idC = deterministicJobId.admitCard('app-101', 3);

    expect(idA).toBe(idB);
    expect(idA).not.toBe(idC);
    expect(idA.includes(':')).toBe(false);

    expect(deterministicJobId.scoringChunk(1, 2, 4)).toBe('score_s1_k2_c4');
    expect(objectKeys.admitCard('2026', 'app-101', 2, 'abcdef123456')).toBe(
      '2026/app-101/v2-abcdef12.pdf',
    );
  });

  it('persists parameterized outbox and job_dispatches writes atomically via SqlExecutor', async () => {
    const calls: Array<{ text: string; values?: unknown[] }> = [];
    const seenJobIds = new Set<string>();
    const fakeTx: SqlExecutor = {
      query: async (text, values) => {
        calls.push({ text, values });
        if (text.includes('INSERT INTO job_dispatches')) {
          const jobId = String(values?.[3]);
          if (seenJobIds.has(jobId)) {
            return { rows: [], rowCount: 0 };
          }
          seenJobIds.add(jobId);
          return { rows: [{ id: values?.[0] }], rowCount: 1 };
        }
        return { rows: [], rowCount: 1 };
      },
    };

    const evt = await writeOutboxEvent(fakeTx, {
      eventType: 'ApplicationSubmitted',
      aggregateType: 'Application',
      aggregateId: 'app-1',
      correlationId: 'corr-1',
      payload: { applicantId: 'app-1' },
    });

    const firstJob = await enqueueDurableJob(fakeTx, {
      queueName: 'q.admit-card',
      jobName: 'generate',
      jobId: deterministicJobId.admitCard('app-1', 1),
      priority: 1,
      payload: { applicantId: 'app-1', versionNo: 1 },
    });
    const dupJob = await enqueueDurableJob(fakeTx, {
      queueName: 'q.admit-card',
      jobName: 'generate',
      jobId: deterministicJobId.admitCard('app-1', 1),
      priority: 1,
      payload: { applicantId: 'app-1', versionNo: 1 },
    });

    expect(calls).toHaveLength(3);
    expect(calls[0].text).toContain('INSERT INTO outbox_events');
    expect(evt.eventType).toBe('ApplicationSubmitted');
    expect(firstJob.inserted).toBe(true);
    expect(dupJob.inserted).toBe(false);
  });

  it('signs and verifies admit-card QR tokens and department webhooks securely', () => {
    const qrToken = signAdmitCardQrToken(
      { cardId: 'card-1', versionNo: 2, jti: 'jti-xyz' },
      'test_qr_secret',
    );
    expect(verifyAdmitCardQrToken(qrToken, 'test_qr_secret')).toEqual({
      valid: true,
      payload: { cardId: 'card-1', versionNo: 2, jti: 'jti-xyz' },
    });
    expect(verifyAdmitCardQrToken(`${qrToken}0`, 'test_qr_secret')).toEqual({ valid: false });

    const body = JSON.stringify({ revision: 2, selected: ['app-1'] });
    const sig = signDepartmentWebhook(1733500000, body, 'test_dept_secret');
    expect(verifyDepartmentWebhook(1733500000, body, sig, 'test_dept_secret')).toBe(true);
    expect(verifyDepartmentWebhook(1733500000, `${body} `, sig, 'test_dept_secret')).toBe(false);
  });

  it('computes exact Page 3 normalisation formula including zero-variance guard and rounding', () => {
    // ((80 - 60) / 10) * 12 + 65 = 2 * 12 + 65 = 89.00
    expect(
      calculateNormalisedScore({
        rawScore: 80,
        shiftMean: 60,
        shiftStandardDeviation: 10,
        overallMean: 65,
        overallStandardDeviation: 12,
      }),
    ).toBe(89);

    // Negative raw penalty & half-up rounding to 2 decimal places
    // ((-1.25 - 10) / 7) * 9 + 50 = (-11.25 / 7) * 9 + 50 = -14.464285... + 50 = 35.5357... -> 35.54
    expect(
      calculateNormalisedScore({
        rawScore: -1.25,
        shiftMean: 10,
        shiftStandardDeviation: 7,
        overallMean: 50,
        overallStandardDeviation: 9,
      }),
    ).toBe(35.54);

    // Zero shift variance guard -> round_2(overallMean)
    expect(
      calculateNormalisedScore({
        rawScore: 42,
        shiftMean: 42,
        shiftStandardDeviation: 0,
        overallMean: 61.335,
        overallStandardDeviation: 8,
      }),
    ).toBe(61.34);

    const stats = computePopulationStats([10, 10, 10]);
    expect(stats.mean.toNumber()).toBe(10);
    expect(stats.standardDeviation.toNumber()).toBe(0);
  });

  it('controls SystemClock in frozen and advancing virtual modes', async () => {
    const clock = new SystemClock();
    await clock.setVirtualFrozen('2026-12-06T12:00:00.000Z');
    expect(clock.now().toISOString()).toBe('2026-12-06T12:00:00.000Z');
    await clock.advanceByMs(120_000);
    expect(clock.now().toISOString()).toBe('2026-12-06T12:02:00.000Z');
    await clock.resetToReal();
    expect(clock.getState().mode).toBe('REAL');
  });

  it('validates required env vars at startup, rejects SQLite/wrong schemas, and enforces production credentials', () => {
    expect(() =>
      validateServiceEnv(
        {
          serviceName: 'alloc-admit-api',
          portVar: 'ALLOC_ADMIT_PORT',
          database: { envVar: 'DATABASE_URL_ALLOC_ADMIT', expectedSchema: 'alloc_admit_schema' },
          requireRedis: true,
        },
        { NODE_ENV: 'development' },
      ),
    ).toThrow(EnvValidationError);

    expect(() =>
      validateServiceEnv(
        {
          serviceName: 'alloc-admit-api',
          portVar: 'ALLOC_ADMIT_PORT',
          database: { envVar: 'DATABASE_URL_ALLOC_ADMIT', expectedSchema: 'alloc_admit_schema' },
        },
        {
          NODE_ENV: 'development',
          ALLOC_ADMIT_PORT: '4002',
          DATABASE_URL_ALLOC_ADMIT: 'file:./dev.db',
        },
      ),
    ).toThrow(/postgresql:\/\//i);

    expect(() =>
      validateServiceEnv(
        {
          serviceName: 'alloc-admit-api',
          portVar: 'ALLOC_ADMIT_PORT',
          database: { envVar: 'DATABASE_URL_ALLOC_ADMIT', expectedSchema: 'alloc_admit_schema' },
        },
        {
          NODE_ENV: 'development',
          ALLOC_ADMIT_PORT: '4002',
          DATABASE_URL_ALLOC_ADMIT: 'postgresql://u:p@postgres:5432/parikshahub?schema=results_schema',
        },
      ),
    ).toThrow(/alloc_admit_schema/);

    expect(() =>
      validateServiceEnv(
        {
          serviceName: 'gateway',
          portVar: 'GATEWAY_PORT',
          requireJwtSecret: true,
        },
        {
          NODE_ENV: 'production',
          GATEWAY_PORT: '8080',
          JWT_SECRET: 'pariksha_local_dev_jwt_secret_change_me',
        },
      ),
    ).toThrow(/development-only/i);

    const ok = validateServiceEnv(
      {
        serviceName: 'alloc-admit-api',
        portVar: 'ALLOC_ADMIT_PORT',
        database: { envVar: 'DATABASE_URL_ALLOC_ADMIT', expectedSchema: 'alloc_admit_schema' },
        requireRedis: true,
        requireMinio: true,
        requireQrSecret: true,
      },
      {
        NODE_ENV: 'production',
        ALLOC_ADMIT_PORT: '4002',
        DATABASE_URL_ALLOC_ADMIT:
          'postgresql://svc_alloc:StrongProdPass99!@postgres:5432/parikshahub?schema=alloc_admit_schema',
        REDIS_URL: 'redis://redis:6379',
        MINIO_ENDPOINT: 'http://minio:9000',
        MINIO_REGION: 'ap-south-1',
        MINIO_ROOT_USER: 'prod_minio_user',
        MINIO_ROOT_PASSWORD: 'StrongProdMinioPassword!123',
        MINIO_BUCKET_PHOTOS: 'candidate-photos',
        MINIO_BUCKET_ADMIT_CARDS: 'admit-cards',
        MINIO_BUCKET_ANSWER_SHEETS: 'answer-sheets',
        QR_HMAC_SECRET: '9a8b7c6d5e4f3a2b1c0d9e8f7a6b5c4d3e2f1a0b9c8d',
      },
    );

    expect(ok.port).toBe(4002);
    expect(ok.minio?.buckets.admitCards).toBe('admit-cards');
  });
});
