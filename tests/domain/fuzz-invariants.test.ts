import { describe, expect, it } from 'vitest';
import {
  planDeterministicAllocation,
  type AllocApplicantInput,
  type AllocCentreShift,
} from '../../services/alloc-admit/src/domain/allocator.js';
import { scoreResponseMap, type KeyItemRule } from '../../services/scan-score/src/domain/scoringEngine.js';
import { computeMeritAndSelections, type DeptQuotaSpec, type MeritCandidateRow } from '../../services/results/src/domain/resultsEngine.js';

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffle<T>(items: T[], rng: () => number): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

describe('Randomized Invariant Fuzz Tests (Invariants 2, 3, 5, 6)', () => {
  it('fuzzes 60 random cohorts verifying zero capacity/seat collisions, accessibility preservation, and order invariance', () => {
    const districts = ['D01', 'D02', 'D03', 'D04', 'D05'];

    for (let trial = 0; trial < 60; trial += 1) {
      const rng = mulberry32(1000 + trial * 7919);

      const shifts: AllocCentreShift[] = [];
      const shiftCount = 4 + Math.floor(rng() * 5);
      for (let s = 0; s < shiftCount; s += 1) {
        const total = 5 + Math.floor(rng() * 15);
        const gf = Math.floor(rng() * (total + 1));
        const sc = Math.floor(rng() * (gf + 1));
        shifts.push({
          centreShiftId: `cs-${s}`,
          centreId: `c-${Math.floor(s / 2)}`,
          centreCode: `CTR-${String(Math.floor(s / 2)).padStart(2, '0')}`,
          centreName: `Centre ${s}`,
          districtCode: districts[Math.floor(rng() * districts.length)],
          shiftId: (s % 2) + 1,
          totalCapacity: total,
          groundFloorCapacity: gf,
          scribeCapacity: sc,
          status: 'OPEN',
        });
      }

      const applicantCount = 15 + Math.floor(rng() * 40);
      const applicants: AllocApplicantInput[] = [];
      for (let i = 0; i < applicantCount; i += 1) {
        const dOrder = shuffle(districts, rng);
        applicants.push({
          applicantId: `app-${String(i).padStart(4, '0')}`,
          examCycle: 'SSRB-2026',
          prefDistrict1: dOrder[0],
          prefDistrict2: dOrder[1],
          prefDistrict3: dOrder[2],
          needsGroundFloor: rng() < 0.25,
          needsScribe: rng() < 0.15,
          photoSha256: null,
          appliedAt: new Date(1767225600000 + Math.floor(rng() * 100_000) * 1000),
        });
      }

      const plan = planDeterministicAllocation(applicants, shifts);
      const shuffledPlan = planDeterministicAllocation(shuffle(applicants, rng), shuffle(shifts, rng));

      // Invariant: Exact permutation determinism
      expect(plan.checksum).toBe(shuffledPlan.checksum);

      const appById = new Map(applicants.map((a) => [a.applicantId, a]));
      const shiftById = new Map(shifts.map((s) => [s.centreShiftId, s]));
      const seatsPerShift = new Map<string, Set<number>>();
      const countsPerShift = new Map<string, { total: number; gf: number; scribe: number }>();

      for (const a of plan.assignments) {
        const sh = shiftById.get(a.centreShiftId)!;
        const app = appById.get(a.applicantId)!;

        // Seat number bounded & unique per centre_shift
        expect(a.seatNumber).toBeGreaterThanOrEqual(1);
        expect(a.seatNumber).toBeLessThanOrEqual(sh.totalCapacity);
        const used = seatsPerShift.get(a.centreShiftId) ?? new Set<number>();
        expect(used.has(a.seatNumber)).toBe(false);
        used.add(a.seatNumber);
        seatsPerShift.set(a.centreShiftId, used);

        // Accessibility invariants
        if (app.needsGroundFloor || app.needsScribe) {
          expect(a.isGroundFloor).toBe(true);
          expect(a.seatNumber).toBeLessThanOrEqual(sh.groundFloorCapacity);
        }
        if (app.needsScribe) {
          expect(a.hasScribe).toBe(true);
        }

        const c = countsPerShift.get(a.centreShiftId) ?? { total: 0, gf: 0, scribe: 0 };
        c.total += 1;
        if (a.isGroundFloor) c.gf += 1;
        if (a.hasScribe) c.scribe += 1;
        countsPerShift.set(a.centreShiftId, c);
      }

      // Shift capacities never exceeded
      for (const [csId, cnt] of countsPerShift.entries()) {
        const sh = shiftById.get(csId)!;
        expect(cnt.total).toBeLessThanOrEqual(sh.totalCapacity);
        expect(cnt.gf).toBeLessThanOrEqual(sh.groundFloorCapacity);
        expect(cnt.scribe).toBeLessThanOrEqual(sh.scribeCapacity);
      }

      // Invariant: Locked unaffected assignments stay untouched during partial cancellation reallocation
      if (plan.assignments.length > 0 && shifts.length > 1) {
        const cancelCentreId = shifts[0].centreId;
        const remainingShifts = shifts.map((s) =>
          s.centreId === cancelCentreId ? { ...s, status: 'CANCELLED' as const } : s,
        );
        const locked = plan.assignments.filter((a) => shiftById.get(a.centreShiftId)!.centreId !== cancelCentreId);
        const displacedApps = plan.assignments
          .filter((a) => shiftById.get(a.centreShiftId)!.centreId === cancelCentreId)
          .map((a) => appById.get(a.applicantId)!);

        const realloc = planDeterministicAllocation(displacedApps, remainingShifts, locked, true);
        for (const unaffected of locked) {
          const matched = realloc.assignments.find((x) => x.applicantId === unaffected.applicantId)!;
          expect(matched.centreShiftId).toBe(unaffected.centreShiftId);
          expect(matched.seatNumber).toBe(unaffected.seatNumber);
        }
      }
    }
  });

  it('fuzzes random scoring keys & merit tie-breakers validating dropped monotonicity and quota caps', () => {
    const rng = mulberry32(998877);
    const opts = ['A', 'B', 'C', 'D'];
    const depts: DeptQuotaSpec[] = [
      { departmentId: 'DEPT_REVENUE', departmentName: 'Revenue', quotaCount: 3 },
      { departmentId: 'DEPT_HOME', departmentName: 'Home', quotaCount: 3 },
    ];

    for (let t = 0; t < 25; t += 1) {
      const keyBase: Record<string, KeyItemRule> = {};
      const keyDropped: Record<string, KeyItemRule> = {};
      for (let q = 1; q <= 30; q += 1) {
        const ans = opts[Math.floor(rng() * 4)];
        keyBase[String(q)] = { correctOptions: [ans], dropped: false };
        keyDropped[String(q)] = { correctOptions: [ans], dropped: q <= 2 };
      }

      const candidates: MeritCandidateRow[] = [];
      for (let i = 0; i < 15; i += 1) {
        const responses: Record<string, string[]> = {};
        for (let q = 1; q <= 30; q += 1) {
          const r = rng();
          responses[String(q)] = r < 0.2 ? [] : [opts[Math.floor(rng() * 4)]];
        }
        const s1 = scoreResponseMap(responses, keyBase);
        const s2 = scoreResponseMap(responses, keyDropped);
        // Dropping questions only awards +1 where not already +1 -> score never decreases
        expect(s2.rawScore).toBeGreaterThanOrEqual(s1.rawScore);

        candidates.push({
          applicantId: `cand-${String(i).padStart(3, '0')}`,
          fullName: `Cand ${i}`,
          dob: new Date(900000000000 + Math.floor(rng() * 100000000)),
          deptPreferences: shuffle(['DEPT_REVENUE', 'DEPT_HOME'], rng),
          shiftId: (i % 2) + 1,
          rawScore: s2.rawScore,
          normalisedScore: s2.rawScore,
          wrongCount: s2.wrongCount,
          disposition: 'SCORED_FINAL',
          scoreLineageJson: {},
        });
      }

      const merit1 = computeMeritAndSelections(candidates, depts);
      const merit2 = computeMeritAndSelections(shuffle(candidates, rng), depts);
      expect(merit1.checksum).toBe(merit2.checksum);

      const revSelected = merit1.selections.filter((s) => s.departmentId === 'DEPT_REVENUE');
      const homeSelected = merit1.selections.filter((s) => s.departmentId === 'DEPT_HOME');
      expect(revSelected.length).toBeLessThanOrEqual(3);
      expect(homeSelected.length).toBeLessThanOrEqual(3);
    }
  });
});
