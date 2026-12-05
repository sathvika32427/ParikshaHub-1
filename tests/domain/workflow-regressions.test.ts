import { afterEach, describe, expect, it, vi } from 'vitest';
import { EVENT_TYPES } from '../../packages/shared/src/index.js';
import { reconcilePaymentAttempt } from '../../services/app-payment/src/domain/paymentCore.js';
import { ingestAttendanceBatch, initUploadSession } from '../../services/scan-score/src/domain/scanIngest.js';
import {
  applyKeyModifications,
  buildDefaultAnswerKeyItems,
  computeEvaluationDiff,
  scoreResponseMap,
} from '../../services/scan-score/src/domain/scoringEngine.js';
import { rebuildMeritFromEventArchive } from '../../services/results/src/domain/resultsEngine.js';

const originalFetch = globalThis.fetch;

afterEach(() => {
  globalThis.fetch = originalFetch;
  vi.restoreAllMocks();
});

describe('Workflow Regression Safeguards (Scenarios 1, 7, 10, 15, 18)', () => {
  it('applies answer overrides, dropped questions, and multi-correct options and explains exact mark-change diff (Scenario 10)', () => {
    const baseKey = buildDefaultAnswerKeyItems(10, 1);
    const candidateResponses: Record<string, string[]> = {
      '1': ['B'], // baseKey[1] = C (wrong -> override to B makes it CORRECT: -0.25 -> +1.00 = +1.25)
      '2': ['C'], // baseKey[2] = D (wrong -> override to C makes it CORRECT: -0.25 -> +1.00 = +1.25)
      '3': ['A'], // baseKey[3] = A (correct -> override to D makes it WRONG: +1.00 -> -0.25 = -1.25)
      '4': [], // blank -> dropped makes it DROPPED: 0 -> +1.00 = +1.00
      '5': ['B'], // baseKey[5] = C -> multi-correct ['A','B'] makes it CORRECT: -0.25 -> +1.00 = +1.25
      '6': ['D'],
      '7': ['A'],
      '8': ['B'],
      '9': ['C'],
      '10': ['D'],
    };

    const provScore = scoreResponseMap(candidateResponses, baseKey);
    const modified = applyKeyModifications(baseKey, {
      answerOverrides: { '1': ['B'], '2': ['C'], '3': ['D'] },
      droppedQuestions: [4],
      multiCorrectQuestions: { '5': ['A', 'B'] },
    });

    expect(modified.changedQuestions).toEqual([1, 2, 3, 4, 5]);
    expect(modified.keyItems['4'].dropped).toBe(true);
    expect(modified.keyItems['5'].correctOptions).toEqual(['A', 'B']);
    // Base key remains immutable
    expect(baseKey['4'].dropped).toBe(false);

    const finalScore = scoreResponseMap(candidateResponses, modified.keyItems);
    const diff = computeEvaluationDiff(provScore.breakdown, finalScore.breakdown);

    expect(diff.map((d) => d.qNo)).toEqual([1, 2, 3, 4, 5]);
    expect(diff.find((d) => d.qNo === 1)?.netDelta).toBe(1.25);
    expect(diff.find((d) => d.qNo === 3)?.netDelta).toBe(-1.25);
    expect(diff.find((d) => d.qNo === 4)?.currentStatus).toBe('DROPPED');
    expect(diff.find((d) => d.qNo === 4)?.netDelta).toBe(1);
    expect(Number((finalScore.rawScore - provScore.rawScore).toFixed(2))).toBe(3.5);
  });

  it('returns top-level sessionId from initUploadSession and ignores duplicate completed batches (Scenario 7)', async () => {
    const sessions = new Map<string, { id: string; hub_id: string; batch_checksum: string; status: string }>();

    const fakePool = {
      query: async (sql: string, params: unknown[] = []) => {
        if (sql.includes('SELECT * FROM upload_sessions WHERE hub_id')) {
          const key = `${params[0]}:${params[1]}`;
          const found = sessions.get(key);
          return found ? { rowCount: 1, rows: [{ ...found }] } : { rowCount: 0, rows: [] };
        }
        if (sql.includes('INSERT INTO upload_sessions')) {
          const row = {
            id: String(params[0]),
            hub_id: String(params[1]),
            batch_checksum: String(params[2]),
            status: 'UPLOADING',
          };
          sessions.set(`${row.hub_id}:${row.batch_checksum}`, row);
          return { rowCount: 1, rows: [{ ...row }] };
        }
        if (sql.includes("SET status = 'DUPLICATE_IGNORED'")) {
          for (const row of sessions.values()) {
            if (row.id === String(params[0])) row.status = 'DUPLICATE_IGNORED';
          }
          return { rowCount: 1, rows: [] };
        }
        if (sql.includes('SELECT * FROM upload_sessions WHERE id = $1')) {
          const found = [...sessions.values()].find((r) => r.id === String(params[0]));
          return found ? { rowCount: 1, rows: [{ ...found }] } : { rowCount: 0, rows: [] };
        }
        return { rowCount: 0, rows: [] };
      },
    };

    const created = await initUploadSession(fakePool as never, {
      hubId: 'HUB-01',
      batchChecksum: 'chk-batch-1',
      totalChunks: 2,
    });
    expect(created.sessionId).toBeTruthy();
    expect(created.duplicateIgnored).toBe(false);

    // Mark session completed and verify duplicate re-init returns duplicateIgnored=true with same sessionId
    sessions.get('HUB-01:chk-batch-1')!.status = 'COMPLETED';
    const dup = await initUploadSession(fakePool as never, {
      hubId: 'HUB-01',
      batchChecksum: 'chk-batch-1',
      totalChunks: 2,
    });
    expect(dup.sessionId).toBe(created.sessionId);
    expect(dup.duplicateIgnored).toBe(true);
  });

  it('flags sheets FLAGGED_ABSENT on late ABSENT attendance and restores OMR_PARSED when corrected to PRESENT (Scenario 15)', async () => {
    const sheet = {
      id: 'sheet-1',
      applicant_id: 'cand-1',
      shift_id: 1,
      ingest_status: 'OMR_PARSED',
      parsed_responses_json: { '1': ['A'] },
      disposition_reason: null as string | null,
    };

    const fakeClient = {
      query: async (sql: string, params: unknown[] = []) => {
        if (sql.includes("SET ingest_status = 'FLAGGED_ABSENT'")) {
          if (sheet.applicant_id === params[0] && sheet.shift_id === params[1]) {
            sheet.ingest_status = 'FLAGGED_ABSENT';
            sheet.disposition_reason = 'LATE_ATTENDANCE_ABSENT_CONFLICT';
            return { rowCount: 1, rows: [{ id: sheet.id }] };
          }
          return { rowCount: 0, rows: [] };
        }
        if (sql.includes("AND ingest_status = 'FLAGGED_ABSENT'")) {
          if (sheet.applicant_id === params[0] && sheet.shift_id === params[1] && sheet.ingest_status === 'FLAGGED_ABSENT') {
            sheet.ingest_status = sheet.parsed_responses_json ? 'OMR_PARSED' : 'RECEIVED';
            sheet.disposition_reason = null;
            return { rowCount: 1, rows: [{ id: sheet.id }] };
          }
          return { rowCount: 0, rows: [] };
        }
        return { rowCount: 1, rows: [] };
      },
      release: () => undefined,
    };

    const fakePool = { connect: async () => fakeClient };

    const absOut = await ingestAttendanceBatch(fakePool as never, [
      { applicantId: 'cand-1', shiftId: 1, centreId: 'ctr-1', status: 'ABSENT', markedAt: new Date().toISOString() },
    ]);
    expect(absOut.flaggedAbsentSheets).toBe(1);
    expect(sheet.ingest_status).toBe('FLAGGED_ABSENT');

    const presOut = await ingestAttendanceBatch(fakePool as never, [
      { applicantId: 'cand-1', shiftId: 1, centreId: 'ctr-1', status: 'PRESENT', markedAt: new Date().toISOString() },
    ]);
    expect(presOut.syncedCount).toBe(1);
    expect(sheet.ingest_status).toBe('OMR_PARSED');
    expect(sheet.disposition_reason).toBeNull();
  });

  it('returns attempt status CAPTURED from reconcilePaymentAttempt after gateway confirms capture (Scenario 1)', async () => {
    const attempt = {
      id: 'att-rec-1',
      obligation_id: 'ob-rec-1',
      gateway_order_id: 'ord-rec-1',
      gateway_txn_id: null as string | null,
      amount_paise: 50000,
      status: 'INITIATED',
    };
    const ob = {
      id: 'ob-rec-1',
      applicant_id: 'cand-1',
      obligation_type: 'EXAM_FEE',
      reference_id: 'SSRB-2026',
      amount_paise: 50000,
      status: 'PENDING',
      settled_attempt_id: null as string | null,
    };

    const fakeClient = {
      query: async (sql: string, params: unknown[] = []) => {
        if (sql.includes('FROM payment_attempts WHERE id = $1')) return { rowCount: 1, rows: [{ ...attempt }] };
        if (sql.includes('FROM fee_obligations WHERE id = $1')) return { rowCount: 1, rows: [{ ...ob }] };
        if (sql.includes("SET status = 'CAPTURED'")) {
          attempt.status = 'CAPTURED';
          attempt.gateway_txn_id = String(params[1]);
        }
        if (sql.includes("SET status = 'PAID'")) {
          ob.status = 'PAID';
          ob.settled_attempt_id = String(params[1]);
        }
        return { rowCount: 1, rows: [] };
      },
      release: () => undefined,
    };

    const fakePool = {
      query: async (sql: string) => {
        if (sql.includes('FROM payment_attempts WHERE id = $1')) return { rowCount: 1, rows: [{ ...attempt }] };
        return { rowCount: 1, rows: [] };
      },
      connect: async () => fakeClient,
    };

    globalThis.fetch = vi.fn().mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        status: 'CAPTURED',
        orderId: 'ord-rec-1',
        attemptId: 'att-rec-1',
        gatewayTxnId: 'txn-rec-1',
        amountPaise: 50000,
      }),
    } as unknown as Response);

    const rec = await reconcilePaymentAttempt(fakePool as never, 'http://simulators:4006', 'att-rec-1', 'corr-rec');
    expect(rec.reconciled).toBe(true);
    expect(rec.status).toBe('CAPTURED');
    expect(ob.status).toBe('PAID');
  });

  it('rebuilds merit deterministically from event_archive even when NormalisationComputed precedes ApplicationSubmitted (Scenario 18)', async () => {
    const insertedMerit: Array<unknown[]> = [];
    const fakeClient = {
      query: async (sql: string, params: unknown[] = []) => {
        if (sql.includes('FROM result_publications')) {
          return { rowCount: 1, rows: [{ active_revision: 1, prepared_revision: 1 }] };
        }
        if (sql.includes('FROM result_revisions')) {
          return { rowCount: 1, rows: [{ merit_checksum: null, published_at: new Date().toISOString() }] };
        }
        if (sql.includes('FROM event_archive')) {
          return {
            rowCount: 2,
            rows: [
              // Out-of-order: NormalisationComputed arrives BEFORE ApplicationSubmitted
              {
                event_type: EVENT_TYPES.NORMALISATION_COMPUTED,
                payload_json: {
                  candidateScores: [
                    {
                      applicantId: 'cand-ooo-1',
                      shiftId: 1,
                      rawScore: 112.5,
                      normalisedScore: 115.25,
                      wrongCount: 2,
                      disposition: 'SCORED_FINAL',
                      lineage: { versionNo: 1 },
                    },
                  ],
                },
              },
              {
                event_type: EVENT_TYPES.APPLICATION_SUBMITTED,
                payload_json: {
                  applicantId: 'cand-ooo-1',
                  fullName: 'Out Of Order Candidate',
                  dob: '1997-04-12',
                  deptPreferences: ['DEPT_REVENUE'],
                },
              },
            ],
          };
        }
        if (sql.includes('FROM department_posts')) {
          return {
            rowCount: 1,
            rows: [{ department_id: 'DEPT_REVENUE', department_name: 'Revenue', quota_count: 5 }],
          };
        }
        if (sql.includes('INSERT INTO merit_entries')) {
          insertedMerit.push(params);
        }
        return { rowCount: 1, rows: [] };
      },
      release: () => undefined,
    };

    const fakePool = {
      query: async () => ({ rowCount: 1, rows: [] }),
      connect: async () => fakeClient,
    };

    const fakeRedis = {
      pipeline: () => ({
        set: () => undefined,
        exec: async () => [],
      }),
    };

    const res = await rebuildMeritFromEventArchive(fakePool as never, fakeRedis as never);
    expect(res.eventsReplayed).toBe(2);
    expect(res.rebuiltChecksum).toHaveLength(64);
    expect(insertedMerit).toHaveLength(1);
    expect(insertedMerit[0][1]).toBe('cand-ooo-1');
    expect(insertedMerit[0][2]).toBe('Out Of Order Candidate');
    expect(insertedMerit[0][8]).toBe('DEPT_REVENUE');
  });
});
