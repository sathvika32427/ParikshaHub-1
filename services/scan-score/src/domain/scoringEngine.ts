import { randomUUID } from 'node:crypto';
import Decimal from 'decimal.js';
import type { Pool } from 'pg';
import {
  EVENT_TYPES,
  EXAM_CYCLE_DEFAULT,
  QUEUE_NAMES,
  calculateNormalisedScore,
  computePopulationStats,
  deterministicJobId,
  enqueueDurableJob,
  writeOutboxEvent,
} from '../../../../packages/shared/src/index.js';

export interface KeyItemRule {
  correctOptions: string[];
  dropped?: boolean;
}

export interface QuestionBreakdownItem {
  qNo: number;
  marked: string[];
  status: 'CORRECT' | 'WRONG' | 'BLANK' | 'DROPPED';
  delta: number;
}

export interface SheetScoreOutcome {
  rawScore: number;
  correctCount: number;
  wrongCount: number;
  blankCount: number;
  breakdown: QuestionBreakdownItem[];
}

export function buildDefaultAnswerKeyItems(questionCount = 150, shiftSeed = 1): Record<string, KeyItemRule> {
  const opts = ['A', 'B', 'C', 'D'];
  const items: Record<string, KeyItemRule> = {};
  for (let q = 1; q <= questionCount; q += 1) {
    items[String(q)] = {
      correctOptions: [opts[(q + shiftSeed) % 4]],
      dropped: false,
    };
  }
  return items;
}

/**
 * Exact Page 3 Paper Rule:
 * - 150 questions per shift (or however many exist in keyItems)
 * - Correct answer: +1
 * - Wrong answer: -0.25
 * - Blank: 0
 * - Dropped question: everyone gets +1
 * - Multi-correct: accepts ANY of correctOptions for +1
 */
export function scoreResponseMap(
  responses: Record<string, string[]>,
  keyItems: Record<string, KeyItemRule>,
): SheetScoreOutcome {
  let raw = new Decimal(0);
  let correctCount = 0;
  let wrongCount = 0;
  let blankCount = 0;
  const breakdown: QuestionBreakdownItem[] = [];

  const qKeys = Object.keys(keyItems).sort((a, b) => Number(a) - Number(b));
  for (const qKey of qKeys) {
    const qNo = Number(qKey);
    const rule = keyItems[qKey];
    const marked = Array.isArray(responses?.[qKey]) ? responses[qKey].filter(Boolean) : [];

    if (rule.dropped) {
      raw = raw.plus(1);
      correctCount += 1;
      breakdown.push({ qNo, marked, status: 'DROPPED', delta: 1 });
      continue;
    }

    if (marked.length === 0) {
      blankCount += 1;
      breakdown.push({ qNo, marked, status: 'BLANK', delta: 0 });
      continue;
    }

    const correctSet = new Set(rule.correctOptions.map((c) => c.toUpperCase()));
    const isHit = marked.length === 1 && correctSet.has(marked[0].toUpperCase());
    if (isHit) {
      raw = raw.plus(1);
      correctCount += 1;
      breakdown.push({ qNo, marked, status: 'CORRECT', delta: 1 });
    } else {
      raw = raw.minus('0.25');
      wrongCount += 1;
      breakdown.push({ qNo, marked, status: 'WRONG', delta: -0.25 });
    }
  }

  return {
    rawScore: raw.toDecimalPlaces(2, Decimal.ROUND_HALF_UP).toNumber(),
    correctCount,
    wrongCount,
    blankCount,
    breakdown,
  };
}

export function applyKeyModifications(
  baseKeyItems: Record<string, KeyItemRule>,
  mods: {
    answerOverrides?: Record<string, string[]>;
    droppedQuestions?: number[];
    multiCorrectQuestions?: Record<string, string[]>;
  },
): {
  keyItems: Record<string, KeyItemRule>;
  changedQuestions: number[];
} {
  const cloned: Record<string, KeyItemRule> = {};
  for (const [k, v] of Object.entries(baseKeyItems)) {
    cloned[k] = {
      correctOptions: Array.isArray(v.correctOptions) ? [...v.correctOptions] : [],
      dropped: Boolean(v.dropped),
    };
  }

  const changedSet = new Set<number>();

  if (mods.answerOverrides) {
    for (const [qKey, opts] of Object.entries(mods.answerOverrides)) {
      const cleanOpts = opts.map((o) => o.trim().toUpperCase()).filter(Boolean);
      if (cleanOpts.length === 0) continue;
      cloned[qKey] = {
        correctOptions: cleanOpts,
        dropped: cloned[qKey]?.dropped ?? false,
      };
      const qNum = Number(qKey);
      if (Number.isFinite(qNum)) changedSet.add(qNum);
    }
  }

  if (mods.multiCorrectQuestions) {
    for (const [qKey, opts] of Object.entries(mods.multiCorrectQuestions)) {
      const cleanOpts = opts.map((o) => o.trim().toUpperCase()).filter(Boolean);
      if (cleanOpts.length === 0) continue;
      cloned[qKey] = {
        correctOptions: cleanOpts,
        dropped: cloned[qKey]?.dropped ?? false,
      };
      const qNum = Number(qKey);
      if (Number.isFinite(qNum)) changedSet.add(qNum);
    }
  }

  if (mods.droppedQuestions) {
    for (const qNo of mods.droppedQuestions) {
      const qKey = String(qNo);
      cloned[qKey] = {
        correctOptions: cloned[qKey]?.correctOptions ?? ['A'],
        dropped: true,
      };
      changedSet.add(qNo);
    }
  }

  return {
    keyItems: cloned,
    changedQuestions: [...changedSet].sort((a, b) => a - b),
  };
}

export interface ScoreChangeExplanationItem {
  qNo: number;
  previousStatus: string;
  currentStatus: string;
  previousDelta: number;
  currentDelta: number;
  netDelta: number;
}

export function computeEvaluationDiff(
  previousBreakdown: QuestionBreakdownItem[],
  currentBreakdown: QuestionBreakdownItem[],
): ScoreChangeExplanationItem[] {
  const prevMap = new Map<number, QuestionBreakdownItem>();
  for (const item of previousBreakdown) {
    prevMap.set(item.qNo, item);
  }
  const diffs: ScoreChangeExplanationItem[] = [];
  for (const cur of currentBreakdown) {
    const prev = prevMap.get(cur.qNo);
    if (!prev) continue;
    if (prev.status !== cur.status || prev.delta !== cur.delta) {
      diffs.push({
        qNo: cur.qNo,
        previousStatus: prev.status,
        currentStatus: cur.status,
        previousDelta: prev.delta,
        currentDelta: cur.delta,
        netDelta: Number((cur.delta - prev.delta).toFixed(2)),
      });
    }
  }
  return diffs.sort((a, b) => a.qNo - b.qNo);
}

export async function publishAnswerKeyVersion(
  pool: Pool,
  input: {
    shiftId: number;
    stage: 'PROVISIONAL' | 'REVISED' | 'FINAL';
    keyItems: Record<string, KeyItemRule>;
    answerOverrides?: Record<string, string[]>;
    changedQuestions?: number[];
    droppedQuestions?: number[];
    multiCorrectQuestions?: Record<string, string[]>;
    schemaVersion?: 1 | 2;
    chunkSize?: number;
  },
  correlationId: string,
): Promise<{
  keyVersionId: string;
  shiftId: number;
  versionNo: number;
  stage: string;
  chunksEnqueued: number;
}> {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    const latestRes = await client.query(
      `SELECT COALESCE(MAX(version_no), 0)::int AS max_ver
       FROM answer_key_versions WHERE shift_id = $1`,
      [input.shiftId],
    );
    const nextVersionNo = Number(latestRes.rows[0].max_ver) + 1;
    const keyVersionId = randomUUID();

    const applied = applyKeyModifications(input.keyItems, {
      answerOverrides: input.answerOverrides,
      droppedQuestions: input.droppedQuestions,
      multiCorrectQuestions: input.multiCorrectQuestions,
    });
    const mergedChanged = Array.from(
      new Set([...(input.changedQuestions ?? []), ...applied.changedQuestions]),
    ).sort((a, b) => a - b);

    await client.query(
      `INSERT INTO answer_key_versions (id, shift_id, version_no, stage, key_items_json, published_at)
       VALUES ($1, $2, $3, $4::"AnswerKeyStage", $5::jsonb, NOW())`,
      [keyVersionId, input.shiftId, nextVersionNo, input.stage, JSON.stringify(applied.keyItems)],
    );

    const schemaVer = input.schemaVersion ?? 2;
    const basePayload: Record<string, unknown> = {
      keyVersionId,
      shiftId: input.shiftId,
      versionNo: nextVersionNo,
      stage: input.stage,
    };
    if (schemaVer >= 2) {
      basePayload.changedQuestions = mergedChanged;
      basePayload.droppedQuestions = input.droppedQuestions ?? [];
      basePayload.multiCorrectQuestions = input.multiCorrectQuestions ?? {};
    }

    await writeOutboxEvent(client, {
      eventType: EVENT_TYPES.ANSWER_KEY_VERSION_PUBLISHED,
      schemaVersion: schemaVer,
      aggregateType: 'AnswerKey',
      aggregateId: `${input.shiftId}-v${nextVersionNo}`,
      aggregateSeq: nextVersionNo,
      correlationId,
      payload: basePayload,
    });

    // Enqueue chunked scoring jobs across all parsed sheets in this shift
    const sheetsRes = await client.query(
      `SELECT id FROM answer_sheets
       WHERE shift_id = $1 AND ingest_status IN ('OMR_PARSED', 'SCORED_FINAL')
       ORDER BY id ASC`,
      [input.shiftId],
    );

    const chunkSize = input.chunkSize ?? 100;
    const ids = sheetsRes.rows.map((r) => String(r.id));
    let chunksEnqueued = 0;

    for (let i = 0; i < ids.length; i += chunkSize) {
      const chunkIds = ids.slice(i, i + chunkSize);
      const chunkIdx = Math.floor(i / chunkSize);
      await enqueueDurableJob(client, {
        queueName: QUEUE_NAMES.SCORING,
        jobName: 'score-shift-chunk',
        jobId: deterministicJobId.scoringChunk(input.shiftId, nextVersionNo, chunkIdx),
        priority: 5,
        payload: {
          shiftId: input.shiftId,
          keyVersionId,
          versionNo: nextVersionNo,
          sheetIds: chunkIds,
          chunkIdx,
          correlationId,
        },
      });
      chunksEnqueued += 1;
    }

    await client.query('COMMIT');
    return {
      keyVersionId,
      shiftId: input.shiftId,
      versionNo: nextVersionNo,
      stage: input.stage,
      chunksEnqueued,
    };
  } catch (err) {
    await client.query('ROLLBACK').catch(() => undefined);
    throw err;
  } finally {
    client.release();
  }
}

export async function scoreSheetChunk(
  pool: Pool,
  input: {
    shiftId: number;
    keyVersionId: string;
    sheetIds?: string[];
  },
): Promise<{ scoredCount: number }> {
  const keyRes = await pool.query(
    `SELECT id, version_no, stage::text AS stage, key_items_json
     FROM answer_key_versions WHERE id = $1`,
    [input.keyVersionId],
  );
  if ((keyRes.rowCount ?? 0) === 0) {
    throw new Error(`AnswerKeyVersion ${input.keyVersionId} not found`);
  }
  const keyRow = keyRes.rows[0] as {
    id: string;
    version_no: number;
    stage: string;
    key_items_json: Record<string, KeyItemRule>;
  };

  const sheetsQuery = input.sheetIds?.length
    ? await pool.query(
        `SELECT id, applicant_id, parsed_responses_json, ingest_status::text AS ingest_status
         FROM answer_sheets
         WHERE id = ANY($1::uuid[]) AND ingest_status IN ('OMR_PARSED', 'SCORED_FINAL')`,
        [input.sheetIds],
      )
    : await pool.query(
        `SELECT id, applicant_id, parsed_responses_json, ingest_status::text AS ingest_status
         FROM answer_sheets
         WHERE shift_id = $1 AND ingest_status IN ('OMR_PARSED', 'SCORED_FINAL')`,
        [input.shiftId],
      );

  let scoredCount = 0;
  for (const sheet of sheetsQuery.rows) {
    // Verify attendance is not ABSENT before scoring
    const attRes = await pool.query(
      `SELECT status::text AS status FROM attendance_records WHERE applicant_id = $1 AND shift_id = $2`,
      [sheet.applicant_id, input.shiftId],
    );
    if (attRes.rows[0]?.status === 'ABSENT') {
      await pool.query(
        `UPDATE answer_sheets SET ingest_status = 'FLAGGED_ABSENT', resolved_at = NOW() WHERE id = $1`,
        [sheet.id],
      );
      continue;
    }

    const responses = (sheet.parsed_responses_json ?? {}) as Record<string, string[]>;
    const outcome = scoreResponseMap(responses, keyRow.key_items_json);

    const client = await pool.connect();
    try {
      await client.query('BEGIN');

      // Idempotency check if already scored against this exact keyVersionId
      const existing = await client.query(
        `SELECT id FROM sheet_evaluations
         WHERE sheet_id = $1 AND answer_key_version_id = $2`,
        [sheet.id, keyRow.id],
      );
      if ((existing.rowCount ?? 0) === 0) {
        await client.query(
          `UPDATE sheet_evaluations SET is_current = false WHERE sheet_id = $1 AND is_current = true`,
          [sheet.id],
        );

        await client.query(
          `INSERT INTO sheet_evaluations (
            id, sheet_id, answer_key_version_id, normalisation_version_id,
            raw_score, correct_count, wrong_count, blank_count, question_breakdown_json, is_current
          ) VALUES ($1, $2, $3, NULL, $4, $5, $6, $7, $8::jsonb, true)`,
          [
            randomUUID(),
            sheet.id,
            keyRow.id,
            outcome.rawScore,
            outcome.correctCount,
            outcome.wrongCount,
            outcome.blankCount,
            JSON.stringify(outcome.breakdown),
          ],
        );
      }

      if (keyRow.stage === 'FINAL') {
        await client.query(
          `UPDATE answer_sheets SET ingest_status = 'SCORED_FINAL', resolved_at = COALESCE(resolved_at, NOW()) WHERE id = $1`,
          [sheet.id],
        );
      }

      await client.query('COMMIT');
      scoredCount += 1;
    } catch (err) {
      await client.query('ROLLBACK').catch(() => undefined);
      throw err;
    } finally {
      client.release();
    }
  }

  return { scoredCount };
}

export async function computeAndPersistNormalisation(
  pool: Pool,
  input: {
    examCycle?: string;
    isFinal?: boolean;
    overrideShiftStats?: Record<string, { mean: number; sd: number }>;
  },
  correlationId: string,
): Promise<{
  normalisationVersionId: string;
  versionNo: number;
  overallMean: number;
  overallSd: number;
  shiftStats: Record<string, { count: number; mean: number; sd: number }>;
  updatedCount: number;
}> {
  const examCycle = input.examCycle?.trim() || EXAM_CYCLE_DEFAULT;
  const client = await pool.connect();

  try {
    await client.query('BEGIN');

    // Fetch current evaluation for each valid scored sheet (excluding FLAGGED_ABSENT / CORRUPT_DLQ / REJECTED)
    const evalRes = await client.query(`
      SELECT se.id AS eval_id, se.sheet_id, se.answer_key_version_id, se.raw_score,
             se.wrong_count, se.correct_count, se.blank_count, se.question_breakdown_json,
             s.applicant_id, s.shift_id, s.object_key AS sheet_object_key, s.ingest_status::text AS ingest_status,
             ak.version_no AS answer_key_version_no, ak.stage::text AS answer_key_stage
      FROM sheet_evaluations se
      JOIN answer_sheets s ON s.id = se.sheet_id
      JOIN answer_key_versions ak ON ak.id = se.answer_key_version_id
      WHERE se.is_current = true
        AND s.ingest_status IN ('OMR_PARSED', 'SCORED_FINAL')
      ORDER BY s.shift_id ASC, s.applicant_id ASC
      FOR UPDATE OF se
    `);

    if ((evalRes.rowCount ?? 0) === 0) {
      throw new Error('No scored answer sheets available for normalisation');
    }

    const byShift = new Map<number, number[]>();
    const allRawScores: number[] = [];
    for (const r of evalRes.rows) {
      const sh = Number(r.shift_id);
      const raw = Number(r.raw_score);
      allRawScores.push(raw);
      const arr = byShift.get(sh) ?? [];
      arr.push(raw);
      byShift.set(sh, arr);
    }

    const overallStats = computePopulationStats(allRawScores);
    const shiftStats: Record<string, { count: number; mean: number; sd: number }> = {};

    for (const [sh, vals] of byShift.entries()) {
      const override = input.overrideShiftStats?.[String(sh)];
      if (override) {
        shiftStats[String(sh)] = { count: vals.length, mean: override.mean, sd: override.sd };
      } else {
        const stats = computePopulationStats(vals);
        shiftStats[String(sh)] = {
          count: stats.count,
          mean: stats.mean.toDecimalPlaces(6, Decimal.ROUND_HALF_UP).toNumber(),
          sd: stats.standardDeviation.toDecimalPlaces(6, Decimal.ROUND_HALF_UP).toNumber(),
        };
      }
    }

    const maxNormRes = await client.query(
      `SELECT COALESCE(MAX(version_no), 0)::int AS max_ver FROM normalisation_versions WHERE exam_cycle = $1`,
      [examCycle],
    );
    const nextVersionNo = Number(maxNormRes.rows[0].max_ver) + 1;
    const normId = randomUUID();
    const overallMeanNum = overallStats.mean.toDecimalPlaces(6, Decimal.ROUND_HALF_UP).toNumber();
    const overallSdNum = overallStats.standardDeviation.toDecimalPlaces(6, Decimal.ROUND_HALF_UP).toNumber();

    await client.query(
      `INSERT INTO normalisation_versions (
        id, exam_cycle, version_no, shift_stats_json, overall_mean, overall_sd, is_final
      ) VALUES ($1, $2, $3, $4::jsonb, $5, $6, $7)`,
      [
        normId,
        examCycle,
        nextVersionNo,
        JSON.stringify(shiftStats),
        overallMeanNum,
        overallSdNum,
        Boolean(input.isFinal),
      ],
    );

    const candidateScores: Array<{
      applicantId: string;
      shiftId: number;
      rawScore: number;
      normalisedScore: number;
      wrongCount: number;
      disposition: string;
      lineage: Record<string, unknown>;
    }> = [];

    for (const r of evalRes.rows) {
      const shKey = String(r.shift_id);
      const st = shiftStats[shKey];
      const rawScoreNum = Number(r.raw_score);
      const normalisedScore = calculateNormalisedScore({
        rawScore: rawScoreNum,
        shiftMean: st.mean,
        shiftStandardDeviation: st.sd,
        overallMean: overallMeanNum,
        overallStandardDeviation: overallSdNum,
      });

      await client.query(
        `UPDATE sheet_evaluations
         SET normalisation_version_id = $2, normalised_score = $3
         WHERE id = $1`,
        [r.eval_id, normId, normalisedScore],
      );

      candidateScores.push({
        applicantId: String(r.applicant_id),
        shiftId: Number(r.shift_id),
        rawScore: rawScoreNum,
        normalisedScore,
        wrongCount: Number(r.wrong_count),
        disposition: String(r.ingest_status),
        lineage: {
          sheetId: r.sheet_id,
          sheetObjectKey: r.sheet_object_key,
          answerKeyVersionId: r.answer_key_version_id,
          answerKeyVersionNo: Number(r.answer_key_version_no),
          answerKeyStage: r.answer_key_stage,
          normalisationVersionId: normId,
          normalisationVersionNo: nextVersionNo,
          shiftMean: st.mean,
          shiftSd: st.sd,
          overallMean: overallMeanNum,
          overallSd: overallSdNum,
          rawScore: rawScoreNum,
          normalisedScore,
        },
      });
    }

    // Include terminal non-scorable sheet dispositions so Results completeness gate tracks them (Invariant 6)
    const terminalRes = await client.query(`
      SELECT applicant_id, shift_id, ingest_status::text AS ingest_status, disposition_reason
      FROM answer_sheets
      WHERE ingest_status IN ('FLAGGED_ABSENT', 'REJECTED_UNRECOVERABLE', 'CONFIRMED_MISSING_NO_SHEET')
    `);
    const scoredCount = candidateScores.length;
    for (const tr of terminalRes.rows) {
      candidateScores.push({
        applicantId: String(tr.applicant_id),
        shiftId: Number(tr.shift_id),
        rawScore: 0,
        normalisedScore: 0,
        wrongCount: 0,
        disposition: String(tr.ingest_status),
        lineage: {
          disposition: String(tr.ingest_status),
          dispositionReason: tr.disposition_reason ?? null,
          normalisationVersionId: normId,
          normalisationVersionNo: nextVersionNo,
        },
      });
    }

    // Check completeness across non-absent / non-rejected sheets
    const pendingRes = await client.query(`
      SELECT
        COUNT(*) FILTER (WHERE ingest_status IN ('MANUAL_REVIEW_PENDING', 'CORRUPT_DLQ', 'UNRESOLVED_ATTENDANCE_CONFLICT', 'RECEIVED'))::int AS unresolved_sheets,
        COUNT(*) FILTER (WHERE ingest_status = 'OMR_PARSED')::int AS non_final_sheets
      FROM answer_sheets
    `);

    const unresolvedCount = Number(pendingRes.rows[0].unresolved_sheets);
    const nonFinalCount = Number(pendingRes.rows[0].non_final_sheets);

    await writeOutboxEvent(client, {
      eventType: EVENT_TYPES.NORMALISATION_COMPUTED,
      aggregateType: 'NormalisationVersion',
      aggregateId: normId,
      aggregateSeq: nextVersionNo,
      correlationId,
      payload: {
        normalisationVersionId: normId,
        versionNo: nextVersionNo,
        examCycle,
        isFinal: Boolean(input.isFinal),
        overallMean: overallMeanNum,
        overallSd: overallSdNum,
        shiftStats,
        completeness: {
          unresolvedSheets: unresolvedCount,
          nonFinalSheets: nonFinalCount,
          readyForFinalPublication: unresolvedCount === 0 && nonFinalCount === 0 && Boolean(input.isFinal),
        },
        candidateScores,
      },
    });

    await client.query('COMMIT');
    return {
      normalisationVersionId: normId,
      versionNo: nextVersionNo,
      overallMean: overallMeanNum,
      overallSd: overallSdNum,
      shiftStats,
      updatedCount: scoredCount,
    };
  } catch (err) {
    await client.query('ROLLBACK').catch(() => undefined);
    throw err;
  } finally {
    client.release();
  }
}
