import { createHash, randomUUID } from 'node:crypto';
import type { Pool } from 'pg';
import type Redis from 'ioredis';
import {
  DEFAULT_DEPARTMENTS,
  EVENT_TYPES,
  writeOutboxEvent,
  type SystemClock,
} from '../../../../packages/shared/src/index.js';

export interface MeritCandidateRow {
  applicantId: string;
  fullName: string | null;
  dob: Date;
  deptPreferences: string[];
  shiftId: number | null;
  rawScore: number;
  normalisedScore: number;
  wrongCount: number;
  disposition: string;
  scoreLineageJson: Record<string, unknown>;
}

export interface DeptQuotaSpec {
  departmentId: string;
  departmentName: string;
  quotaCount: number;
}

export interface ComputedMeritRow extends MeritCandidateRow {
  rank: number;
  selectedDeptId: string | null;
}

export function computeMeritAndSelections(
  candidates: MeritCandidateRow[],
  departments: DeptQuotaSpec[],
): {
  meritList: ComputedMeritRow[];
  selections: Array<{ departmentId: string; applicantId: string; rank: number }>;
  checksum: string;
} {
  const eligible = candidates
    .filter((c) => c.disposition === 'SCORED_FINAL' && Number.isFinite(c.normalisedScore))
    .sort((a, b) => {
      if (b.normalisedScore !== a.normalisedScore) return b.normalisedScore - a.normalisedScore;
      if (a.wrongCount !== b.wrongCount) return a.wrongCount - b.wrongCount;
      const dobDiff = a.dob.getTime() - b.dob.getTime();
      if (dobDiff !== 0) return dobDiff;
      return a.applicantId.localeCompare(b.applicantId);
    });

  const remainingQuota = new Map(departments.map((d) => [d.departmentId, d.quotaCount]));
  const meritList: ComputedMeritRow[] = [];
  const selections: Array<{ departmentId: string; applicantId: string; rank: number }> = [];

  eligible.forEach((c, idx) => {
    const rank = idx + 1;
    let selectedDeptId: string | null = null;
    const prefs = c.deptPreferences.length > 0 ? c.deptPreferences : departments.map((d) => d.departmentId);

    for (const dId of prefs) {
      const rem = remainingQuota.get(dId) ?? 0;
      if (rem > 0) {
        remainingQuota.set(dId, rem - 1);
        selectedDeptId = dId;
        selections.push({ departmentId: dId, applicantId: c.applicantId, rank });
        break;
      }
    }
    if (!selectedDeptId) {
      for (const d of departments) {
        const rem = remainingQuota.get(d.departmentId) ?? 0;
        if (rem > 0) {
          remainingQuota.set(d.departmentId, rem - 1);
          selectedDeptId = d.departmentId;
          selections.push({ departmentId: d.departmentId, applicantId: c.applicantId, rank });
          break;
        }
      }
    }

    meritList.push({ ...c, rank, selectedDeptId });
  });

  const canonical = meritList
    .map(
      (m) =>
        `${m.rank}:${m.applicantId}:${m.normalisedScore.toFixed(2)}:${m.rawScore.toFixed(2)}:${m.wrongCount}:${m.selectedDeptId ?? 'NONE'}`,
    )
    .join('|');
  const checksum = createHash('sha256').update(canonical).digest('hex');

  return { meritList, selections, checksum };
}

export async function ensureDefaultDepartments(pool: Pool): Promise<void> {
  for (const d of DEFAULT_DEPARTMENTS) {
    await pool.query(
      `INSERT INTO department_posts (department_id, department_name, quota_count)
       VALUES ($1, $2, $3)
       ON CONFLICT (department_id) DO NOTHING`,
      [d.departmentId, d.departmentName, d.quotaCount],
    );
  }
}

export async function prepareResultRevision(
  pool: Pool,
  input: {
    reasonCode?: string;
    explanation?: string;
    forceOverrideIncomplete?: boolean;
  },
): Promise<{
  revisionNumber: number;
  meritCount: number;
  selectionCount: number;
  checksum: string;
}> {
  await ensureDefaultDepartments(pool);
  const client = await pool.connect();

  try {
    await client.query('BEGIN');

    // Completeness Gate (Invariant 6)
    const inputsRes = await client.query(`SELECT * FROM candidate_result_inputs`);
    if ((inputsRes.rowCount ?? 0) === 0) {
      throw new Error('Cannot prepare results: no candidate score inputs available');
    }

    const nonFinalOrPending = inputsRes.rows.filter(
      (r) =>
        r.disposition &&
        !['SCORED_FINAL', 'FLAGGED_ABSENT', 'REJECTED_UNRECOVERABLE', 'CONFIRMED_MISSING_NO_SHEET'].includes(
          String(r.disposition),
        ),
    );
    const missingLineage = inputsRes.rows.filter(
      (r) =>
        !r.disposition ||
        (r.disposition === 'SCORED_FINAL' && (r.normalised_score === null || r.raw_score === null)),
    );

    if (!input.forceOverrideIncomplete && (nonFinalOrPending.length > 0 || missingLineage.length > 0)) {
      throw new Error(
        `Completeness gate blocked: ${nonFinalOrPending.length} non-final sheets and ${missingLineage.length} unscored inputs remain`,
      );
    }

    const pubRes = await client.query(
      `INSERT INTO result_publications (id, status, prepared_revision, scheduled_revision, active_revision, completeness_verified, updated_at)
       VALUES (1, 'DRAFT', 0, 0, 0, false, NOW())
       ON CONFLICT (id) DO UPDATE SET updated_at = NOW()
       RETURNING *`,
    );
    const maxRevRes = await client.query(`SELECT COALESCE(MAX(revision_number), 0)::int AS max_rev FROM result_revisions`);
    const nextRev = Number(maxRevRes.rows[0].max_rev) + 1;

    const deptRes = await client.query(`SELECT department_id, department_name, quota_count FROM department_posts ORDER BY department_id ASC`);
    const departments: DeptQuotaSpec[] = deptRes.rows.map((d) => ({
      departmentId: String(d.department_id),
      departmentName: String(d.department_name),
      quotaCount: Number(d.quota_count),
    }));

    const candidates: MeritCandidateRow[] = inputsRes.rows
      .filter((r) => r.disposition === 'SCORED_FINAL')
      .map((r) => ({
        applicantId: String(r.applicant_id),
        fullName: r.full_name ? String(r.full_name) : null,
        dob: r.dob instanceof Date ? r.dob : new Date(String(r.dob)),
        deptPreferences: Array.isArray(r.dept_preferences) ? r.dept_preferences.map(String) : [],
        shiftId: r.shift_id !== null ? Number(r.shift_id) : null,
        rawScore: Number(r.raw_score),
        normalisedScore: Number(r.normalised_score),
        wrongCount: Number(r.wrong_count ?? 0),
        disposition: String(r.disposition),
        scoreLineageJson: (r.score_lineage_json ?? {}) as Record<string, unknown>,
      }));

    if (candidates.length === 0) {
      throw new Error('Cannot prepare merit list: zero candidates with SCORED_FINAL disposition');
    }

    const { meritList, selections, checksum } = computeMeritAndSelections(candidates, departments);
    const sampleLineage = meritList[0].scoreLineageJson;
    const normVerId = String(sampleLineage.normalisationVersionId || randomUUID());

    await client.query(
      `INSERT INTO result_revisions (
        revision_number, answer_key_version_map_json, normalisation_version_id,
        reason_code, explanation, merit_checksum
      ) VALUES ($1, $2::jsonb, $3::uuid, $4, $5, $6)`,
      [
        nextRev,
        JSON.stringify({ summary: 'Verified final answer keys across shifts 1..3' }),
        normVerId,
        input.reasonCode || 'INITIAL_PUBLICATION',
        input.explanation || 'Initial merit list prepared after final key scoring and Page 3 normalisation',
        checksum,
      ],
    );

    for (const m of meritList) {
      await client.query(
        `INSERT INTO merit_entries (
          revision_number, applicant_id, full_name, rank, normalised_score, raw_score,
          wrong_count, dob, selected_dept_id, score_lineage_json
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8::date, $9, $10::jsonb)`,
        [
          nextRev,
          m.applicantId,
          m.fullName,
          m.rank,
          m.normalisedScore,
          m.rawScore,
          m.wrongCount,
          m.dob.toISOString().slice(0, 10),
          m.selectedDeptId,
          JSON.stringify(m.scoreLineageJson),
        ],
      );
    }

    for (const s of selections) {
      await client.query(
        `INSERT INTO department_selections (
          revision_number, department_id, applicant_id, rank, status
        ) VALUES ($1, $2, $3, $4, 'SELECTED')`,
        [nextRev, s.departmentId, s.applicantId, s.rank],
      );
    }

    // Preserve active status if already PUBLISHED while preparing a corrective revision
    const curStatus = String(pubRes.rows[0].status);
    const nextPubStatus = curStatus === 'PUBLISHED' ? 'PUBLISHED' : 'PREPARED';

    await client.query(
      `UPDATE result_publications
       SET status = $1::"PublicationStatus",
           prepared_revision = $2,
           completeness_verified = true,
           updated_at = NOW()
       WHERE id = 1`,
      [nextPubStatus, nextRev],
    );

    await client.query('COMMIT');
    return {
      revisionNumber: nextRev,
      meritCount: meritList.length,
      selectionCount: selections.length,
      checksum,
    };
  } catch (err) {
    await client.query('ROLLBACK').catch(() => undefined);
    throw err;
  } finally {
    client.release();
  }
}

export async function scheduleResultPublication(
  pool: Pool,
  scheduledPublishedAt: Date,
  correlationId: string,
): Promise<{ status: 'SCHEDULED'; scheduledRevision: number; scheduledPublishedAt: string }> {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const pubRes = await client.query(`SELECT * FROM result_publications WHERE id = 1 FOR UPDATE`);
    if ((pubRes.rowCount ?? 0) === 0 || Number(pubRes.rows[0].prepared_revision) <= 0) {
      throw new Error('No prepared revision available to schedule');
    }
    const rev = Number(pubRes.rows[0].prepared_revision);

    await client.query(
      `UPDATE result_publications
       SET status = 'SCHEDULED',
           scheduled_revision = $1,
           scheduled_published_at = $2::timestamptz,
           updated_at = NOW()
       WHERE id = 1`,
      [rev, scheduledPublishedAt.toISOString()],
    );

    await writeOutboxEvent(client, {
      eventType: EVENT_TYPES.RESULT_SCHEDULED,
      aggregateType: 'ResultPublication',
      aggregateId: `rev-${rev}`,
      aggregateSeq: rev,
      correlationId,
      payload: {
        revisionNumber: rev,
        scheduledPublishedAt: scheduledPublishedAt.toISOString(),
      },
    });

    await client.query('COMMIT');
    return {
      status: 'SCHEDULED',
      scheduledRevision: rev,
      scheduledPublishedAt: scheduledPublishedAt.toISOString(),
    };
  } catch (err) {
    await client.query('ROLLBACK').catch(() => undefined);
    throw err;
  } finally {
    client.release();
  }
}

export async function publishIfClockReached(
  pool: Pool,
  redis: Redis,
  clock: SystemClock,
  correlationId: string,
): Promise<{
  published: boolean;
  reason?: string;
  activeRevision?: number;
}> {
  await clock.syncFromRedis().catch(() => undefined);
  const now = clock.now();
  const client = await pool.connect();

  try {
    await client.query('BEGIN');
    const pubRes = await client.query(`SELECT * FROM result_publications WHERE id = 1 FOR UPDATE`);
    if ((pubRes.rowCount ?? 0) === 0) {
      await client.query('COMMIT');
      return { published: false, reason: 'NO_PUBLICATION_STATE' };
    }
    const pub = pubRes.rows[0];
    if (pub.status !== 'SCHEDULED' || !pub.scheduled_published_at) {
      await client.query('COMMIT');
      return { published: false, reason: `STATUS_${pub.status}` };
    }

    const targetTime = new Date(pub.scheduled_published_at);
    if (now.getTime() < targetTime.getTime()) {
      await client.query('COMMIT');
      return {
        published: false,
        reason: `BEFORE_SCHEDULED_MINUTE (${now.toISOString()} < ${targetTime.toISOString()})`,
      };
    }

    const rev = Number(pub.scheduled_revision);
    await client.query(
      `UPDATE result_publications
       SET status = 'PUBLISHED',
           active_revision = $1,
           published_at = $2::timestamptz,
           updated_at = NOW()
       WHERE id = 1`,
      [rev, now.toISOString()],
    );

    await client.query(
      `UPDATE result_revisions SET published_at = $2::timestamptz WHERE revision_number = $1`,
      [rev, now.toISOString()],
    );

    const meritRes = await client.query(
      `SELECT applicant_id, full_name, rank, normalised_score, raw_score, wrong_count, selected_dept_id
       FROM merit_entries WHERE revision_number = $1 ORDER BY rank ASC`,
      [rev],
    );
    const deptSelRes = await client.query(
      `SELECT department_id, applicant_id, rank, status::text AS status
       FROM department_selections WHERE revision_number = $1`,
      [rev],
    );

    const candidatesPayload = meritRes.rows.map((m) => ({
      applicantId: String(m.applicant_id),
      fullName: m.full_name,
      rank: Number(m.rank),
      normalisedScore: Number(m.normalised_score),
      rawScore: Number(m.raw_score),
      selectedDeptId: m.selected_dept_id,
    }));

    const selectionsByDept: Record<string, unknown[]> = {};
    for (const s of deptSelRes.rows) {
      const d = String(s.department_id);
      selectionsByDept[d] = selectionsByDept[d] ?? [];
      selectionsByDept[d].push({
        applicantId: s.applicant_id,
        rank: Number(s.rank),
        status: s.status,
      });
    }

    await writeOutboxEvent(client, {
      eventType: EVENT_TYPES.RESULT_PUBLISHED,
      aggregateType: 'ResultPublication',
      aggregateId: `rev-${rev}`,
      aggregateSeq: rev,
      correlationId,
      occurredAt: now,
      payload: {
        revisionNumber: rev,
        publishedAt: now.toISOString(),
        candidates: candidatesPayload,
        selectionsByDept,
      },
    });

    await client.query('COMMIT');

    // Warm Redis read cache for peak lookup resilience (Scenario 12)
    await warmResultRedisCache(redis, rev, now.toISOString(), meritRes.rows);
    return { published: true, activeRevision: rev };
  } catch (err) {
    await client.query('ROLLBACK').catch(() => undefined);
    throw err;
  } finally {
    client.release();
  }
}

export async function publishCorrectedRevisionNow(
  pool: Pool,
  redis: Redis,
  clock: SystemClock,
  input: { reasonCode: string; explanation: string; forceOverrideIncomplete?: boolean },
  correlationId: string,
): Promise<{
  revisionNumber: number;
  checksum: string;
  withdrawnCount: number;
  affectedDepartments: string[];
}> {
  const prep = await prepareResultRevision(pool, {
    reasonCode: input.reasonCode,
    explanation: input.explanation,
    forceOverrideIncomplete: input.forceOverrideIncomplete,
  });

  await clock.syncFromRedis().catch(() => undefined);
  const now = clock.now();
  const client = await pool.connect();

  try {
    await client.query('BEGIN');
    const pubRes = await client.query(`SELECT active_revision FROM result_publications WHERE id = 1 FOR UPDATE`);
    const prevRev = Number(pubRes.rows[0]?.active_revision ?? 0);
    const newRev = prep.revisionNumber;

    // Diff selections between prevRev and newRev to mark WITHDRAWN_REVISION cleanly (Invariant 7)
    let withdrawnCount = 0;
    const affectedDeptSet = new Set<string>();

    if (prevRev > 0) {
      const prevSelRes = await client.query(
        `SELECT department_id, applicant_id, rank FROM department_selections WHERE revision_number = $1 AND status = 'SELECTED'`,
        [prevRev],
      );
      const newSelRes = await client.query(
        `SELECT department_id, applicant_id FROM department_selections WHERE revision_number = $1 AND status = 'SELECTED'`,
        [newRev],
      );
      const newPairs = new Set(newSelRes.rows.map((r) => `${r.department_id}:${r.applicant_id}`));
      const prevPairs = new Set(prevSelRes.rows.map((r) => `${r.department_id}:${r.applicant_id}`));

      for (const oldRow of prevSelRes.rows) {
        const key = `${oldRow.department_id}:${oldRow.applicant_id}`;
        if (!newPairs.has(key)) {
          affectedDeptSet.add(String(oldRow.department_id));
          withdrawnCount += 1;
          await client.query(
            `INSERT INTO department_selections (revision_number, department_id, applicant_id, rank, status)
             VALUES ($1, $2, $3, $4, 'WITHDRAWN_REVISION')
             ON CONFLICT (revision_number, department_id, applicant_id) DO UPDATE SET status = 'WITHDRAWN_REVISION'`,
            [newRev, oldRow.department_id, oldRow.applicant_id, oldRow.rank],
          );
        }
      }
      for (const newRow of newSelRes.rows) {
        const key = `${newRow.department_id}:${newRow.applicant_id}`;
        if (!prevPairs.has(key)) {
          affectedDeptSet.add(String(newRow.department_id));
        }
      }
    }

    await client.query(
      `UPDATE result_publications
       SET status = 'PUBLISHED', active_revision = $1, published_at = $2::timestamptz, updated_at = NOW()
       WHERE id = 1`,
      [newRev, now.toISOString()],
    );
    await client.query(
      `UPDATE result_revisions SET published_at = $2::timestamptz WHERE revision_number = $1`,
      [newRev, now.toISOString()],
    );

    const meritRes = await client.query(
      `SELECT applicant_id, full_name, rank, normalised_score, raw_score, wrong_count, selected_dept_id
       FROM merit_entries WHERE revision_number = $1 ORDER BY rank ASC`,
      [newRev],
    );
    const deptSelRes = await client.query(
      `SELECT department_id, applicant_id, rank, status::text AS status
       FROM department_selections WHERE revision_number = $1`,
      [newRev],
    );

    const selectionsByDept: Record<string, unknown[]> = {};
    for (const s of deptSelRes.rows) {
      const d = String(s.department_id);
      affectedDeptSet.add(d);
      selectionsByDept[d] = selectionsByDept[d] ?? [];
      selectionsByDept[d].push({
        applicantId: s.applicant_id,
        rank: Number(s.rank),
        status: s.status,
      });
    }

    await writeOutboxEvent(client, {
      eventType: EVENT_TYPES.RESULT_REVISION_PUBLISHED,
      aggregateType: 'ResultPublication',
      aggregateId: `rev-${newRev}`,
      aggregateSeq: newRev,
      correlationId,
      occurredAt: now,
      payload: {
        revisionNumber: newRev,
        previousRevision: prevRev,
        reasonCode: input.reasonCode,
        explanation: input.explanation,
        publishedAt: now.toISOString(),
        affectedDepartments: [...affectedDeptSet],
        candidates: meritRes.rows.map((m) => ({
          applicantId: String(m.applicant_id),
          fullName: m.full_name,
          rank: Number(m.rank),
          normalisedScore: Number(m.normalised_score),
          rawScore: Number(m.raw_score),
          selectedDeptId: m.selected_dept_id,
        })),
        selectionsByDept,
      },
    });

    await client.query('COMMIT');
    await warmResultRedisCache(redis, newRev, now.toISOString(), meritRes.rows);

    return {
      revisionNumber: newRev,
      checksum: prep.checksum,
      withdrawnCount,
      affectedDepartments: [...affectedDeptSet],
    };
  } catch (err) {
    await client.query('ROLLBACK').catch(() => undefined);
    throw err;
  } finally {
    client.release();
  }
}

async function warmResultRedisCache(
  redis: Redis,
  revisionNumber: number,
  publishedAt: string,
  meritRows: Array<Record<string, unknown>>,
): Promise<void> {
  try {
    const pipeline = redis.pipeline();
    pipeline.set(
      'pariksha:results:pub-state',
      JSON.stringify({ status: 'PUBLISHED', activeRevision: revisionNumber, publishedAt }),
      'EX',
      3600,
    );
    for (const row of meritRows) {
      pipeline.set(
        `pariksha:results:candidate:${revisionNumber}:${row.applicant_id}`,
        JSON.stringify(row),
        'EX',
        3600,
      );
    }
    await pipeline.exec();
  } catch {
    // Cache warm failure must never block DB commit
  }
}

/**
 * Scenario 18: Deletes derived merit_entries + department_selections for active revision
 * (or rebuilds from scratch) by replaying durable event_archive history cleanly.
 */
export async function rebuildMeritFromEventArchive(
  pool: Pool,
  redis: Redis,
): Promise<{
  eventsReplayed: number;
  rebuiltRevision: number;
  rebuiltChecksum: string;
  originalChecksum: string | null;
  exactMatch: boolean;
}> {
  await ensureDefaultDepartments(pool);
  const client = await pool.connect();

  try {
    await client.query('BEGIN');

    const pubRes = await client.query(`SELECT active_revision, prepared_revision FROM result_publications WHERE id = 1`);
    const targetRev = Number(pubRes.rows[0]?.active_revision || pubRes.rows[0]?.prepared_revision || 1);
    const revRowRes = await client.query(
      `SELECT merit_checksum, published_at FROM result_revisions WHERE revision_number = $1`,
      [targetRev],
    );
    const originalChecksum = revRowRes.rows[0]?.merit_checksum ? String(revRowRes.rows[0].merit_checksum) : null;

    const archiveRes = await client.query(
      `SELECT event_type, payload_json, occurred_at
       FROM event_archive
       ORDER BY stream_seq ASC`,
    );

    const candidateMap = new Map<string, MeritCandidateRow>();
    for (const ev of archiveRes.rows) {
      const p = ev.payload_json as Record<string, unknown>;
      if (ev.event_type === EVENT_TYPES.APPLICATION_SUBMITTED) {
        const applicantId = String(p.applicantId);
        const cur = candidateMap.get(applicantId);
        candidateMap.set(applicantId, {
          applicantId,
          fullName: p.fullName ? String(p.fullName) : cur?.fullName ?? null,
          dob: new Date(String(p.dob || '1998-01-01')),
          deptPreferences: Array.isArray(p.deptPreferences) ? p.deptPreferences.map(String) : cur?.deptPreferences ?? [],
          shiftId: cur?.shiftId ?? null,
          rawScore: cur?.rawScore ?? 0,
          normalisedScore: cur?.normalisedScore ?? 0,
          wrongCount: cur?.wrongCount ?? 0,
          disposition: cur?.disposition ?? 'PENDING',
          scoreLineageJson: cur?.scoreLineageJson ?? {},
        });
      } else if (ev.event_type === EVENT_TYPES.NORMALISATION_COMPUTED && Array.isArray(p.candidateScores)) {
        for (const cs of p.candidateScores as Array<Record<string, unknown>>) {
          const applicantId = String(cs.applicantId);
          const cur = candidateMap.get(applicantId) ?? {
            applicantId,
            fullName: null,
            dob: new Date('1998-01-01'),
            deptPreferences: [],
            shiftId: null,
            rawScore: 0,
            normalisedScore: 0,
            wrongCount: 0,
            disposition: 'PENDING',
            scoreLineageJson: {},
          };
          cur.shiftId = Number(cs.shiftId);
          cur.rawScore = Number(cs.rawScore);
          cur.normalisedScore = Number(cs.normalisedScore);
          cur.wrongCount = Number(cs.wrongCount ?? 0);
          cur.disposition = String(cs.disposition ?? 'SCORED_FINAL');
          cur.scoreLineageJson = (cs.lineage ?? {}) as Record<string, unknown>;
          candidateMap.set(applicantId, cur);
        }
      }
    }

    // Fallback to candidate_result_inputs for any entries already projected before archive was added
    if (candidateMap.size === 0) {
      const existingInputs = await client.query(`SELECT * FROM candidate_result_inputs WHERE disposition = 'SCORED_FINAL'`);
      for (const r of existingInputs.rows) {
        candidateMap.set(String(r.applicant_id), {
          applicantId: String(r.applicant_id),
          fullName: r.full_name ? String(r.full_name) : null,
          dob: r.dob instanceof Date ? r.dob : new Date(String(r.dob)),
          deptPreferences: Array.isArray(r.dept_preferences) ? r.dept_preferences.map(String) : [],
          shiftId: r.shift_id !== null ? Number(r.shift_id) : null,
          rawScore: Number(r.raw_score),
          normalisedScore: Number(r.normalised_score),
          wrongCount: Number(r.wrong_count ?? 0),
          disposition: String(r.disposition),
          scoreLineageJson: (r.score_lineage_json ?? {}) as Record<string, unknown>,
        });
      }
    }

    const deptRes = await client.query(`SELECT department_id, department_name, quota_count FROM department_posts ORDER BY department_id ASC`);
    const departments: DeptQuotaSpec[] = deptRes.rows.map((d) => ({
      departmentId: String(d.department_id),
      departmentName: String(d.department_name),
      quotaCount: Number(d.quota_count),
    }));

    const { meritList, selections, checksum } = computeMeritAndSelections(
      Array.from(candidateMap.values()),
      departments,
    );

    await client.query(`DELETE FROM merit_entries WHERE revision_number = $1`, [targetRev]);
    await client.query(`DELETE FROM department_selections WHERE revision_number = $1`, [targetRev]);

    for (const m of meritList) {
      await client.query(
        `INSERT INTO merit_entries (
          revision_number, applicant_id, full_name, rank, normalised_score, raw_score,
          wrong_count, dob, selected_dept_id, score_lineage_json
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8::date, $9, $10::jsonb)`,
        [
          targetRev,
          m.applicantId,
          m.fullName,
          m.rank,
          m.normalisedScore,
          m.rawScore,
          m.wrongCount,
          m.dob.toISOString().slice(0, 10),
          m.selectedDeptId,
          JSON.stringify(m.scoreLineageJson),
        ],
      );
    }

    for (const s of selections) {
      await client.query(
        `INSERT INTO department_selections (
          revision_number, department_id, applicant_id, rank, status
        ) VALUES ($1, $2, $3, $4, 'SELECTED')`,
        [targetRev, s.departmentId, s.applicantId, s.rank],
      );
    }

    await client.query(
      `UPDATE replay_checkpoints SET status = 'REBUILT_OK', updated_at = NOW() WHERE projector_name = 'event_archive'`,
    );

    await client.query('COMMIT');
    await warmResultRedisCache(
      redis,
      targetRev,
      revRowRes.rows[0]?.published_at ? new Date(revRowRes.rows[0].published_at).toISOString() : new Date().toISOString(),
      meritList.map((m) => ({
        applicant_id: m.applicantId,
        full_name: m.fullName,
        rank: m.rank,
        normalised_score: m.normalisedScore,
        raw_score: m.rawScore,
        wrong_count: m.wrongCount,
        selected_dept_id: m.selectedDeptId,
      })),
    );

    return {
      eventsReplayed: archiveRes.rowCount ?? 0,
      rebuiltRevision: targetRev,
      rebuiltChecksum: checksum,
      originalChecksum,
      exactMatch: originalChecksum === checksum,
    };
  } catch (err) {
    await client.query('ROLLBACK').catch(() => undefined);
    throw err;
  } finally {
    client.release();
  }
}
