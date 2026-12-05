import { createHash, randomUUID } from 'node:crypto';
import type { Pool } from 'pg';
import {
  EVENT_TYPES,
  QUEUE_NAMES,
  deterministicJobId,
  enqueueDurableJob,
  writeOutboxEvent,
} from '../../../../packages/shared/src/index.js';

export interface AllocApplicantInput {
  applicantId: string;
  examCycle: string;
  prefDistrict1: string;
  prefDistrict2: string;
  prefDistrict3: string;
  needsGroundFloor: boolean;
  needsScribe: boolean;
  photoSha256: string | null;
  appliedAt: Date;
}

export interface AllocCentreShift {
  centreShiftId: string;
  centreId: string;
  centreCode: string;
  centreName: string;
  districtCode: string;
  shiftId: number;
  totalCapacity: number;
  groundFloorCapacity: number;
  scribeCapacity: number;
  status: 'OPEN' | 'CANCELLED';
}

export interface PlannedAssignment {
  applicantId: string;
  centreShiftId: string;
  seatNumber: number;
  isGroundFloor: boolean;
  hasScribe: boolean;
}

export interface PlannedUnplaced {
  applicantId: string;
  reasonCode: string;
}

export interface AllocationPlanResult {
  assignments: PlannedAssignment[];
  unplaced: PlannedUnplaced[];
  checksum: string;
}

export function computeAllocationChecksum(assignments: PlannedAssignment[]): string {
  const canonical = [...assignments]
    .sort((a, b) => a.applicantId.localeCompare(b.applicantId))
    .map((a) => `${a.applicantId}:${a.centreShiftId}:${a.seatNumber}:${a.isGroundFloor ? 1 : 0}:${a.hasScribe ? 1 : 0}`)
    .join('|');
  return createHash('sha256').update(canonical).digest('hex');
}

function compareApplicants(a: AllocApplicantInput, b: AllocApplicantInput): number {
  const timeDiff = a.appliedAt.getTime() - b.appliedAt.getTime();
  if (timeDiff !== 0) return timeDiff;
  return a.applicantId.localeCompare(b.applicantId);
}

function compareShifts(a: AllocCentreShift, b: AllocCentreShift): number {
  const codeCmp = a.centreCode.localeCompare(b.centreCode);
  if (codeCmp !== 0) return codeCmp;
  return a.shiftId - b.shiftId;
}

/**
 * Pure deterministic two-pass allocation engine:
 * Pass 1: Eligible accessibility-flagged applicants ordered (appliedAt ASC, applicantId ASC)
 *         allocated across district preferences [1, 2, 3], then (centreCode ASC, shiftId ASC).
 *         Always placed on ground floor [1..groundFloorCapacity].
 * Pass 2: Remaining eligible applicants ordered (appliedAt ASC, applicantId ASC)
 *         allocated across district preferences [1, 2, 3], then (centreCode ASC, shiftId ASC),
 *         consuming upper seats [(groundFloorCapacity+1)..totalCapacity] first before any unused
 *         ground-floor seats so Pass 1 capacity is preserved cleanly.
 */
export function planDeterministicAllocation(
  applicants: AllocApplicantInput[],
  shifts: AllocCentreShift[],
  existingLockedAssignments: PlannedAssignment[] = [],
  allowFallbackDistricts = false,
): AllocationPlanResult {
  const openShifts = shifts.filter((s) => s.status === 'OPEN').sort(compareShifts);

  const shiftState = new Map<
    string,
    {
      shift: AllocCentreShift;
      usedSeats: Set<number>;
      totalUsed: number;
      gfUsed: number;
      scribeUsed: number;
    }
  >();

  for (const s of openShifts) {
    shiftState.set(s.centreShiftId, {
      shift: s,
      usedSeats: new Set<number>(),
      totalUsed: 0,
      gfUsed: 0,
      scribeUsed: 0,
    });
  }

  for (const locked of existingLockedAssignments) {
    const st = shiftState.get(locked.centreShiftId);
    if (!st) continue;
    st.usedSeats.add(locked.seatNumber);
    st.totalUsed += 1;
    if (locked.isGroundFloor || locked.seatNumber <= st.shift.groundFloorCapacity) {
      st.gfUsed += 1;
    }
    if (locked.hasScribe) {
      st.scribeUsed += 1;
    }
  }

  const shiftsByDistrict = new Map<string, AllocCentreShift[]>();
  for (const s of openShifts) {
    const arr = shiftsByDistrict.get(s.districtCode) ?? [];
    arr.push(s);
    shiftsByDistrict.set(s.districtCode, arr);
  }

  const pass1 = applicants
    .filter((a) => a.needsGroundFloor || a.needsScribe)
    .sort(compareApplicants);
  const pass2 = applicants
    .filter((a) => !a.needsGroundFloor && !a.needsScribe)
    .sort(compareApplicants);

  const newAssignments: PlannedAssignment[] = [];
  const unplaced: PlannedUnplaced[] = [];

  const nextSeatNumber = (st: { shift: AllocCentreShift; usedSeats: Set<number> }, preferUpper: boolean): number | null => {
    const { totalCapacity, groundFloorCapacity } = st.shift;
    if (!preferUpper) {
      for (let seat = 1; seat <= groundFloorCapacity; seat += 1) {
        if (!st.usedSeats.has(seat)) return seat;
      }
      return null;
    }
    for (let seat = groundFloorCapacity + 1; seat <= totalCapacity; seat += 1) {
      if (!st.usedSeats.has(seat)) return seat;
    }
    for (let seat = 1; seat <= groundFloorCapacity; seat += 1) {
      if (!st.usedSeats.has(seat)) return seat;
    }
    return null;
  };

  const tryPlace = (app: AllocApplicantInput, isPass1: boolean): boolean => {
    const districtOrder = [app.prefDistrict1, app.prefDistrict2, app.prefDistrict3];
    const candidateShifts: AllocCentreShift[] = [];
    const seen = new Set<string>();

    for (const d of districtOrder) {
      for (const s of shiftsByDistrict.get(d) ?? []) {
        if (!seen.has(s.centreShiftId)) {
          seen.add(s.centreShiftId);
          candidateShifts.push(s);
        }
      }
    }

    if (allowFallbackDistricts) {
      for (const s of openShifts) {
        if (!seen.has(s.centreShiftId)) {
          seen.add(s.centreShiftId);
          candidateShifts.push(s);
        }
      }
    }

    for (const s of candidateShifts) {
      const st = shiftState.get(s.centreShiftId);
      if (!st) continue;
      if (st.totalUsed >= st.shift.totalCapacity) continue;
      if ((isPass1 || app.needsGroundFloor) && st.gfUsed >= st.shift.groundFloorCapacity) continue;
      if (app.needsScribe && st.scribeUsed >= st.shift.scribeCapacity) continue;

      const seatNumber = nextSeatNumber(st, !isPass1 && !app.needsGroundFloor);
      if (seatNumber === null) continue;

      const isGroundFloor = seatNumber <= st.shift.groundFloorCapacity;
      st.usedSeats.add(seatNumber);
      st.totalUsed += 1;
      if (isGroundFloor) st.gfUsed += 1;
      if (app.needsScribe) st.scribeUsed += 1;

      newAssignments.push({
        applicantId: app.applicantId,
        centreShiftId: st.shift.centreShiftId,
        seatNumber,
        isGroundFloor,
        hasScribe: app.needsScribe,
      });
      return true;
    }
    return false;
  };

  for (const app of pass1) {
    if (!tryPlace(app, true)) {
      unplaced.push({ applicantId: app.applicantId, reasonCode: 'NO_ACCESSIBLE_CAPACITY_IN_PREFS' });
    }
  }
  for (const app of pass2) {
    if (!tryPlace(app, false)) {
      unplaced.push({ applicantId: app.applicantId, reasonCode: 'NO_CAPACITY_IN_PREFS' });
    }
  }

  const combined = [...existingLockedAssignments, ...newAssignments];
  return {
    assignments: combined,
    unplaced,
    checksum: computeAllocationChecksum(combined),
  };
}

export async function runBulkAllocation(
  pool: Pool,
  correlationId: string,
): Promise<{
  runId: string;
  status: 'COMPLETED' | 'NO_OP_IDENTICAL';
  placedCount: number;
  unplacedCount: number;
  checksum: string;
}> {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    // Lock all shifts and existing active assignments to serialize bulk allocation cleanly
    const shiftsRes = await client.query(
      `SELECT cs.id AS centre_shift_id, cs.centre_id, c.code AS centre_code, c.name AS centre_name,
              c.district_code, cs.shift_id, cs.total_capacity, cs.ground_floor_capacity,
              cs.scribe_capacity,
              CASE WHEN c.status = 'CANCELLED' OR cs.status = 'CANCELLED' THEN 'CANCELLED' ELSE 'OPEN' END AS status
       FROM centre_shifts cs
       JOIN centres c ON c.id = cs.centre_id
       ORDER BY c.code ASC, cs.shift_id ASC
       FOR UPDATE OF cs`,
    );

    const shifts: AllocCentreShift[] = shiftsRes.rows.map((r) => ({
      centreShiftId: String(r.centre_shift_id),
      centreId: String(r.centre_id),
      centreCode: String(r.centre_code),
      centreName: String(r.centre_name),
      districtCode: String(r.district_code),
      shiftId: Number(r.shift_id),
      totalCapacity: Number(r.total_capacity),
      groundFloorCapacity: Number(r.ground_floor_capacity),
      scribeCapacity: Number(r.scribe_capacity),
      status: r.status === 'CANCELLED' ? 'CANCELLED' : 'OPEN',
    }));

    const appRes = await client.query(
      `SELECT applicant_id, exam_cycle, pref_district_1, pref_district_2, pref_district_3,
              needs_ground_floor, needs_scribe, photo_sha256, applied_at
       FROM applicant_allocation_inputs
       WHERE eligible_for_allocation = true
       ORDER BY applied_at ASC, applicant_id ASC`,
    );

    const applicants: AllocApplicantInput[] = appRes.rows.map((r) => ({
      applicantId: String(r.applicant_id),
      examCycle: String(r.exam_cycle),
      prefDistrict1: String(r.pref_district_1),
      prefDistrict2: String(r.pref_district_2),
      prefDistrict3: String(r.pref_district_3),
      needsGroundFloor: Boolean(r.needs_ground_floor),
      needsScribe: Boolean(r.needs_scribe),
      photoSha256: r.photo_sha256 ? String(r.photo_sha256) : null,
      appliedAt: r.applied_at instanceof Date ? r.applied_at : new Date(String(r.applied_at)),
    }));

    const activeRes = await client.query(
      `SELECT applicant_id, centre_shift_id, seat_number, is_ground_floor, has_scribe
       FROM seat_assignments
       WHERE status = 'ACTIVE'
       FOR UPDATE`,
    );

    const currentActive: PlannedAssignment[] = activeRes.rows.map((r) => ({
      applicantId: String(r.applicant_id),
      centreShiftId: String(r.centre_shift_id),
      seatNumber: Number(r.seat_number),
      isGroundFloor: Boolean(r.is_ground_floor),
      hasScribe: Boolean(r.has_scribe),
    }));

    const currentChecksum = computeAllocationChecksum(currentActive);
    const plan = planDeterministicAllocation(applicants, shifts, []);
    const runId = randomUUID();

    // Zero-mutation rerun when existing assignments match deterministic plan identically
    if (activeRes.rows.length > 0 && plan.checksum === currentChecksum && plan.assignments.length === currentActive.length) {
      await client.query(
        `INSERT INTO allocation_runs (
          id, run_type, status, result_checksum, placed_count, unplaced_count, completed_at
        ) VALUES ($1, 'BULK', 'NO_OP_IDENTICAL', $2, $3, $4, NOW())`,
        [runId, plan.checksum, plan.assignments.length, plan.unplaced.length],
      );
      await client.query('COMMIT');
      return {
        runId,
        status: 'NO_OP_IDENTICAL',
        placedCount: plan.assignments.length,
        unplacedCount: plan.unplaced.length,
        checksum: plan.checksum,
      };
    }

    await client.query(
      `INSERT INTO allocation_runs (
        id, run_type, status, result_checksum, placed_count, unplaced_count
      ) VALUES ($1, 'BULK', 'RUNNING', $2, $3, $4)`,
      [runId, plan.checksum, plan.assignments.length, plan.unplaced.length],
    );

    // Clear prior active rows before inserting reconciled deterministic assignments
    await client.query(
      `UPDATE seat_assignments SET status = 'SUPERSEDED' WHERE status = 'ACTIVE'`,
    );
    await client.query(
      `UPDATE centre_shifts SET total_allocated = 0, ground_floor_allocated = 0, scribe_allocated = 0`,
    );

    const appMap = new Map(applicants.map((a) => [a.applicantId, a]));
    const shiftMap = new Map(shifts.map((s) => [s.centreShiftId, s]));
    const shiftCounters = new Map<string, { total: number; gf: number; scribe: number }>();

    for (const a of plan.assignments) {
      const assignmentId = randomUUID();
      await client.query(
        `INSERT INTO seat_assignments (
          id, allocation_run_id, applicant_id, centre_shift_id, seat_number, is_ground_floor, has_scribe, status
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, 'ACTIVE')`,
        [assignmentId, runId, a.applicantId, a.centreShiftId, a.seatNumber, a.isGroundFloor, a.hasScribe],
      );

      const c = shiftCounters.get(a.centreShiftId) ?? { total: 0, gf: 0, scribe: 0 };
      c.total += 1;
      if (a.isGroundFloor) c.gf += 1;
      if (a.hasScribe) c.scribe += 1;
      shiftCounters.set(a.centreShiftId, c);

      const meta = appMap.get(a.applicantId);
      const sh = shiftMap.get(a.centreShiftId);
      await writeOutboxEvent(client, {
        eventType: EVENT_TYPES.SEAT_ALLOCATED,
        aggregateType: 'SeatAssignment',
        aggregateId: assignmentId,
        correlationId,
        payload: {
          assignmentId,
          allocationRunId: runId,
          applicantId: a.applicantId,
          centreId: sh?.centreId,
          centreCode: sh?.centreCode,
          centreName: sh?.centreName,
          centreShiftId: a.centreShiftId,
          shiftId: sh?.shiftId ?? 1,
          seatNumber: a.seatNumber,
          isGroundFloor: a.isGroundFloor,
          hasScribe: a.hasScribe,
          examCycle: meta?.examCycle ?? 'SSRB-2026',
        },
      });

      const cardRes = await client.query(
        `INSERT INTO admit_cards (id, applicant_id, active_version, status, updated_at)
         VALUES ($1, $2, 0, 'PENDING', NOW())
         ON CONFLICT (applicant_id) DO UPDATE SET status = 'PENDING', updated_at = NOW()
         RETURNING id, active_version`,
        [randomUUID(), a.applicantId],
      );
      const nextVer = Number(cardRes.rows[0].active_version) + 1;
      await enqueueDurableJob(client, {
        queueName: QUEUE_NAMES.ADMIT_CARD,
        jobName: 'generate-admit-card',
        jobId: deterministicJobId.admitCard(a.applicantId, nextVer),
        priority: 10,
        payload: {
          applicantId: a.applicantId,
          seatAssignmentId: assignmentId,
          versionNo: nextVer,
          correlationId,
        },
      });
    }

    for (const [centreShiftId, cnt] of shiftCounters.entries()) {
      await client.query(
        `UPDATE centre_shifts
         SET total_allocated = $2, ground_floor_allocated = $3, scribe_allocated = $4
         WHERE id = $1`,
        [centreShiftId, cnt.total, cnt.gf, cnt.scribe],
      );
    }

    for (const u of plan.unplaced) {
      await client.query(
        `INSERT INTO unplaced_allocations (id, allocation_run_id, applicant_id, reason_code)
         VALUES ($1, $2, $3, $4)`,
        [randomUUID(), runId, u.applicantId, u.reasonCode],
      );
    }

    await client.query(
      `UPDATE allocation_runs SET status = 'COMPLETED', completed_at = NOW() WHERE id = $1`,
      [runId],
    );

    await client.query('COMMIT');
    return {
      runId,
      status: 'COMPLETED',
      placedCount: plan.assignments.length,
      unplacedCount: plan.unplaced.length,
      checksum: plan.checksum,
    };
  } catch (err) {
    await client.query('ROLLBACK').catch(() => undefined);
    throw err;
  } finally {
    client.release();
  }
}

export async function cancelCentreAndReallocate(
  pool: Pool,
  centreId: string,
  correlationId: string,
): Promise<{
  runId: string;
  displacedCount: number;
  reallocatedCount: number;
  unplacedCount: number;
}> {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    const centreRes = await client.query(
      'SELECT id, code, name, status::text AS status FROM centres WHERE id = $1 FOR UPDATE',
      [centreId],
    );
    if ((centreRes.rowCount ?? 0) === 0) {
      throw new Error('Centre not found');
    }

    await client.query(`UPDATE centres SET status = 'CANCELLED' WHERE id = $1`, [centreId]);
    await client.query(`UPDATE centre_shifts SET status = 'CANCELLED' WHERE centre_id = $1`, [centreId]);

    // Lock all shifts & active assignments
    const shiftsRes = await client.query(
      `SELECT cs.id AS centre_shift_id, cs.centre_id, c.code AS centre_code, c.name AS centre_name,
              c.district_code, cs.shift_id, cs.total_capacity, cs.ground_floor_capacity,
              cs.scribe_capacity,
              CASE WHEN c.status = 'CANCELLED' OR cs.status = 'CANCELLED' THEN 'CANCELLED' ELSE 'OPEN' END AS status
       FROM centre_shifts cs
       JOIN centres c ON c.id = cs.centre_id
       ORDER BY c.code ASC, cs.shift_id ASC
       FOR UPDATE OF cs`,
    );

    const shifts: AllocCentreShift[] = shiftsRes.rows.map((r) => ({
      centreShiftId: String(r.centre_shift_id),
      centreId: String(r.centre_id),
      centreCode: String(r.centre_code),
      centreName: String(r.centre_name),
      districtCode: String(r.district_code),
      shiftId: Number(r.shift_id),
      totalCapacity: Number(r.total_capacity),
      groundFloorCapacity: Number(r.ground_floor_capacity),
      scribeCapacity: Number(r.scribe_capacity),
      status: r.status === 'CANCELLED' ? 'CANCELLED' : 'OPEN',
    }));

    const activeRes = await client.query(
      `SELECT sa.id, sa.applicant_id, sa.centre_shift_id, sa.seat_number, sa.is_ground_floor, sa.has_scribe, cs.centre_id
       FROM seat_assignments sa
       JOIN centre_shifts cs ON cs.id = sa.centre_shift_id
       WHERE sa.status = 'ACTIVE'
       FOR UPDATE OF sa`,
    );

    const lockedUnaffected: PlannedAssignment[] = [];
    const displacedIds: string[] = [];
    const displacedAssignmentIds: string[] = [];

    for (const row of activeRes.rows) {
      if (String(row.centre_id) === centreId) {
        displacedIds.push(String(row.applicant_id));
        displacedAssignmentIds.push(String(row.id));
      } else {
        lockedUnaffected.push({
          applicantId: String(row.applicant_id),
          centreShiftId: String(row.centre_shift_id),
          seatNumber: Number(row.seat_number),
          isGroundFloor: Boolean(row.is_ground_floor),
          hasScribe: Boolean(row.has_scribe),
        });
      }
    }

    if (displacedIds.length === 0) {
      const emptyRunId = randomUUID();
      await client.query(
        `INSERT INTO allocation_runs (id, run_type, status, placed_count, unplaced_count, completed_at)
         VALUES ($1, 'CANCELLATION_REALLOC', 'NO_OP_IDENTICAL', 0, 0, NOW())`,
        [emptyRunId],
      );
      await client.query('COMMIT');
      return { runId: emptyRunId, displacedCount: 0, reallocatedCount: 0, unplacedCount: 0 };
    }

    const displacedAppsRes = await client.query(
      `SELECT applicant_id, exam_cycle, pref_district_1, pref_district_2, pref_district_3,
              needs_ground_floor, needs_scribe, photo_sha256, applied_at
       FROM applicant_allocation_inputs
       WHERE applicant_id = ANY($1::uuid[])
       ORDER BY applied_at ASC, applicant_id ASC`,
      [displacedIds],
    );

    const displacedApplicants: AllocApplicantInput[] = displacedAppsRes.rows.map((r) => ({
      applicantId: String(r.applicant_id),
      examCycle: String(r.exam_cycle),
      prefDistrict1: String(r.pref_district_1),
      prefDistrict2: String(r.pref_district_2),
      prefDistrict3: String(r.pref_district_3),
      needsGroundFloor: Boolean(r.needs_ground_floor),
      needsScribe: Boolean(r.needs_scribe),
      photoSha256: r.photo_sha256 ? String(r.photo_sha256) : null,
      appliedAt: r.applied_at instanceof Date ? r.applied_at : new Date(String(r.applied_at)),
    }));

    // Lock unaffected active seats untouched; place ONLY displaced candidates into open slots
    const plan = planDeterministicAllocation(displacedApplicants, shifts, lockedUnaffected, true);
    const unaffectedSet = new Set(lockedUnaffected.map((a) => a.applicantId));
    const newlyPlaced = plan.assignments.filter((a) => !unaffectedSet.has(a.applicantId));

    const runId = randomUUID();
    await client.query(
      `INSERT INTO allocation_runs (
        id, run_type, status, result_checksum, placed_count, unplaced_count
      ) VALUES ($1, 'CANCELLATION_REALLOC', 'RUNNING', $2, $3, $4)`,
      [runId, plan.checksum, newlyPlaced.length, plan.unplaced.length],
    );

    // Supersede displaced active seat assignments & revoke their active admit card versions immediately
    await client.query(
      `UPDATE seat_assignments SET status = 'CANCELLED' WHERE id = ANY($1::uuid[])`,
      [displacedAssignmentIds],
    );
    await client.query(
      `UPDATE centre_shifts SET total_allocated = 0, ground_floor_allocated = 0, scribe_allocated = 0 WHERE centre_id = $1`,
      [centreId],
    );
    await client.query(
      `UPDATE admit_card_versions SET status = 'REVOKED' WHERE applicant_id = ANY($1::uuid[]) AND status = 'ACTIVE'`,
      [displacedIds],
    );
    await client.query(
      `UPDATE admit_cards SET status = 'REVOKED', updated_at = NOW() WHERE applicant_id = ANY($1::uuid[])`,
      [displacedIds],
    );

    const shiftMap = new Map(shifts.map((s) => [s.centreShiftId, s]));
    const appMap = new Map(displacedApplicants.map((a) => [a.applicantId, a]));

    for (const a of newlyPlaced) {
      const assignmentId = randomUUID();
      await client.query(
        `INSERT INTO seat_assignments (
          id, allocation_run_id, applicant_id, centre_shift_id, seat_number, is_ground_floor, has_scribe, status
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, 'ACTIVE')`,
        [assignmentId, runId, a.applicantId, a.centreShiftId, a.seatNumber, a.isGroundFloor, a.hasScribe],
      );

      await client.query(
        `UPDATE centre_shifts
         SET total_allocated = total_allocated + 1,
             ground_floor_allocated = ground_floor_allocated + $2,
             scribe_allocated = scribe_allocated + $3
         WHERE id = $1`,
        [a.centreShiftId, a.isGroundFloor ? 1 : 0, a.hasScribe ? 1 : 0],
      );

      const sh = shiftMap.get(a.centreShiftId);
      const meta = appMap.get(a.applicantId);

      await writeOutboxEvent(client, {
        eventType: EVENT_TYPES.SEAT_REALLOCATED,
        aggregateType: 'SeatAssignment',
        aggregateId: assignmentId,
        correlationId,
        payload: {
          assignmentId,
          allocationRunId: runId,
          applicantId: a.applicantId,
          cancelledCentreId: centreId,
          centreId: sh?.centreId,
          centreCode: sh?.centreCode,
          centreName: sh?.centreName,
          centreShiftId: a.centreShiftId,
          shiftId: sh?.shiftId ?? 1,
          seatNumber: a.seatNumber,
          isGroundFloor: a.isGroundFloor,
          hasScribe: a.hasScribe,
          examCycle: meta?.examCycle ?? 'SSRB-2026',
        },
      });

      const cardRes = await client.query(
        `INSERT INTO admit_cards (id, applicant_id, active_version, status, updated_at)
         VALUES ($1, $2, 0, 'PENDING', NOW())
         ON CONFLICT (applicant_id) DO UPDATE SET status = 'PENDING', updated_at = NOW()
         RETURNING id, active_version`,
        [randomUUID(), a.applicantId],
      );
      const nextVer = Number(cardRes.rows[0].active_version) + 1;

      await enqueueDurableJob(client, {
        queueName: QUEUE_NAMES.ADMIT_CARD,
        jobName: 'generate-admit-card',
        jobId: deterministicJobId.admitCard(a.applicantId, nextVer),
        priority: 1, // Priority preemption for cancelled centre emergency reissue
        payload: {
          applicantId: a.applicantId,
          seatAssignmentId: assignmentId,
          versionNo: nextVer,
          correlationId,
        },
      });
    }

    for (const u of plan.unplaced) {
      await client.query(
        `INSERT INTO unplaced_allocations (id, allocation_run_id, applicant_id, reason_code)
         VALUES ($1, $2, $3, $4)`,
        [randomUUID(), runId, u.applicantId, u.reasonCode],
      );
    }

    await client.query(
      `UPDATE allocation_runs SET status = 'COMPLETED', completed_at = NOW() WHERE id = $1`,
      [runId],
    );

    await client.query('COMMIT');
    return {
      runId,
      displacedCount: displacedIds.length,
      reallocatedCount: newlyPlaced.length,
      unplacedCount: plan.unplaced.length,
    };
  } catch (err) {
    await client.query('ROLLBACK').catch(() => undefined);
    throw err;
  } finally {
    client.release();
  }
}
