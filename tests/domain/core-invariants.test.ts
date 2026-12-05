import { describe, expect, it } from 'vitest';
import {
  calculateNormalisedScore,
  computePopulationStats,
  createParikshaUpcaster,
  hashPassword,
  signAdmitCardQrToken,
  signAuthJwt,
  signDepartmentWebhook,
  verifyAdmitCardQrToken,
  verifyAuthJwt,
  verifyDepartmentWebhook,
  verifyPassword,
} from '../../packages/shared/src/index.js';
import {
  computeAllocationChecksum,
  planDeterministicAllocation,
  type AllocApplicantInput,
  type AllocCentreShift,
} from '../../services/alloc-admit/src/domain/allocator.js';
import { verifyAdmitCardQr } from '../../services/alloc-admit/src/domain/admitCards.js';
import { scoreResponseMap, type KeyItemRule } from '../../services/scan-score/src/domain/scoringEngine.js';
import { computeMeritAndSelections, type DeptQuotaSpec, type MeritCandidateRow } from '../../services/results/src/domain/resultsEngine.js';

describe('ParikshaHub Core Domain Rules & Invariants', () => {
  it('enforces two-pass accessible priority, preference order, and deterministic seat numbering (Invariants 2 & 3)', () => {
    const shifts: AllocCentreShift[] = [
      {
        centreShiftId: 'cs-b',
        centreId: 'c-b',
        centreCode: 'CTR-02',
        centreName: 'Beta Centre',
        districtCode: 'D01',
        shiftId: 1,
        totalCapacity: 4,
        groundFloorCapacity: 1,
        scribeCapacity: 1,
        status: 'OPEN',
      },
      {
        centreShiftId: 'cs-a',
        centreId: 'c-a',
        centreCode: 'CTR-01',
        centreName: 'Alpha Centre',
        districtCode: 'D01',
        shiftId: 1,
        totalCapacity: 3,
        groundFloorCapacity: 1,
        scribeCapacity: 1,
        status: 'OPEN',
      },
    ];

    const applicants: AllocApplicantInput[] = [
      {
        applicantId: 'app-early-std',
        examCycle: 'SSRB-2026',
        prefDistrict1: 'D01',
        prefDistrict2: 'D02',
        prefDistrict3: 'D03',
        needsGroundFloor: false,
        needsScribe: false,
        photoSha256: null,
        appliedAt: new Date('2026-01-01T08:00:00Z'),
      },
      {
        applicantId: 'app-late-acc',
        examCycle: 'SSRB-2026',
        prefDistrict1: 'D01',
        prefDistrict2: 'D02',
        prefDistrict3: 'D03',
        needsGroundFloor: true,
        needsScribe: true,
        photoSha256: null,
        appliedAt: new Date('2026-01-02T10:00:00Z'),
      },
      {
        applicantId: 'app-overflow-acc',
        examCycle: 'SSRB-2026',
        prefDistrict1: 'D01',
        prefDistrict2: 'D02',
        prefDistrict3: 'D03',
        needsGroundFloor: true,
        needsScribe: true,
        photoSha256: null,
        appliedAt: new Date('2026-01-03T10:00:00Z'),
      },
    ];

    const plan1 = planDeterministicAllocation(applicants, shifts);
    const plan2 = planDeterministicAllocation([...applicants].reverse(), [...shifts].reverse());

    expect(plan1.checksum).toBe(plan2.checksum);
    expect(plan1.unplaced).toHaveLength(0);

    // Accessible applicants take seat #1 (groundFloorCapacity=1) in CTR-01 and CTR-02
    const acc1 = plan1.assignments.find((a) => a.applicantId === 'app-late-acc')!;
    const acc2 = plan1.assignments.find((a) => a.applicantId === 'app-overflow-acc')!;
    expect(acc1.centreShiftId).toBe('cs-a');
    expect(acc1.seatNumber).toBe(1);
    expect(acc1.isGroundFloor).toBe(true);
    expect(acc1.hasScribe).toBe(true);

    expect(acc2.centreShiftId).toBe('cs-b');
    expect(acc2.seatNumber).toBe(1);
    expect(acc2.isGroundFloor).toBe(true);

    // Early standard candidate takes upper floor seat #2 in CTR-01 without starving Pass 1 ground floor!
    const std = plan1.assignments.find((a) => a.applicantId === 'app-early-std')!;
    expect(std.centreShiftId).toBe('cs-a');
    expect(std.seatNumber).toBe(2);
    expect(std.isGroundFloor).toBe(false);
    expect(computeAllocationChecksum(plan1.assignments)).toBe(plan1.checksum);
  });

  it('implements exact Page 3 scoring (+1 / -0.25 / 0 / multi-correct / dropped +1) and z-score normalisation', () => {
    const keyItems: Record<string, KeyItemRule> = {
      '1': { correctOptions: ['A'] },
      '2': { correctOptions: ['B', 'C'] }, // multi-correct
      '3': { correctOptions: ['D'], dropped: true }, // dropped +1 for everyone
      '4': { correctOptions: ['A'] },
      '5': { correctOptions: ['C'] },
    };

    const score = scoreResponseMap(
      {
        '1': ['A'], // +1
        '2': ['C'], // +1 (multi-correct)
        '3': [], // blank on dropped -> still +1!
        '4': ['B'], // -0.25 (wrong)
        '5': [], // 0 (blank)
      },
      keyItems,
    );

    expect(score.correctCount).toBe(3);
    expect(score.wrongCount).toBe(1);
    expect(score.blankCount).toBe(1);
    expect(score.rawScore).toBe(2.75);

    // Zero-variance guard when shift SD == 0
    expect(
      calculateNormalisedScore({
        rawScore: 80,
        shiftMean: 80,
        shiftStandardDeviation: 0,
        overallMean: 74.125,
        overallStandardDeviation: 12,
      }),
    ).toBe(74.13);

    // Standard z-score shift transformation: ((100 - 80) / 10) * 15 + 75 = 105.00
    expect(
      calculateNormalisedScore({
        rawScore: 100,
        shiftMean: 80,
        shiftStandardDeviation: 10,
        overallMean: 75,
        overallStandardDeviation: 15,
      }),
    ).toBe(105);

    const stats = computePopulationStats([60, 80, 100]);
    expect(stats.mean.toNumber()).toBe(80);
    expect(stats.standardDeviation.toFixed(4)).toBe('16.3299');
  });

  it('enforces merit ranking tie-breakers (normalisedScore DESC, wrongCount ASC, dob ASC, applicantId ASC) and quotas', () => {
    const depts: DeptQuotaSpec[] = [
      { departmentId: 'DEPT_REVENUE', departmentName: 'Revenue', quotaCount: 1 },
      { departmentId: 'DEPT_HOME', departmentName: 'Home', quotaCount: 2 },
    ];

    const candidates: MeritCandidateRow[] = [
      {
        applicantId: 'cand-younger',
        fullName: 'Younger',
        dob: new Date('2000-01-01'),
        deptPreferences: ['DEPT_REVENUE', 'DEPT_HOME'],
        shiftId: 1,
        rawScore: 90,
        normalisedScore: 92.5,
        wrongCount: 2,
        disposition: 'SCORED_FINAL',
        scoreLineageJson: {},
      },
      {
        applicantId: 'cand-older',
        fullName: 'Older',
        dob: new Date('1995-01-01'),
        deptPreferences: ['DEPT_REVENUE', 'DEPT_HOME'],
        shiftId: 2,
        rawScore: 89,
        normalisedScore: 92.5,
        wrongCount: 2,
        disposition: 'SCORED_FINAL',
        scoreLineageJson: {},
      },
      {
        applicantId: 'cand-fewer-wrong',
        fullName: 'Fewer Wrong',
        dob: new Date('2001-01-01'),
        deptPreferences: ['DEPT_REVENUE', 'DEPT_HOME'],
        shiftId: 1,
        rawScore: 92.5,
        normalisedScore: 92.5,
        wrongCount: 1,
        disposition: 'SCORED_FINAL',
        scoreLineageJson: {},
      },
    ];

    const out = computeMeritAndSelections(candidates, depts);
    expect(out.meritList.map((m) => m.applicantId)).toEqual([
      'cand-fewer-wrong',
      'cand-older',
      'cand-younger',
    ]);
    expect(out.meritList[0].selectedDeptId).toBe('DEPT_REVENUE');
    expect(out.meritList[1].selectedDeptId).toBe('DEPT_HOME');
    expect(out.meritList[2].selectedDeptId).toBe('DEPT_HOME');
  });

  it('verifies QR HMAC, Department Webhook HMAC, Schema Upcaster v1->v2, and Password/JWT Security', () => {
    const secret = 'test-hmac-secret-at-least-32-chars!!';
    const token = signAdmitCardQrToken({ cardId: 'card-1', versionNo: 2, jti: 'jti-abc' }, secret);
    const verified = verifyAdmitCardQrToken(token, secret);
    expect(verified.valid).toBe(true);
    expect(verifyAdmitCardQrToken(`${token}tampered`, secret).valid).toBe(false);

    const payload = JSON.stringify({ event: 'DepartmentSelectionPublished', revisionNumber: 1 });
    const sig = signDepartmentWebhook(1700000000, payload, secret);
    expect(verifyDepartmentWebhook(1700000000, payload, sig, secret)).toBe(true);
    expect(verifyDepartmentWebhook(1700000001, payload, sig, secret)).toBe(false);

    const upcaster = createParikshaUpcaster();
    const upcasted = upcaster.upcast(
      {
        eventId: 'evt-1',
        eventType: 'AnswerKeyVersionPublished',
        schemaVersion: 1,
        aggregateType: 'AnswerKey',
        aggregateId: '1-v1',
        aggregateSeq: 1,
        correlationId: 'corr-1',
        occurredAt: new Date().toISOString(),
        payload: {
          keyVersionId: 'kv-1',
          shiftId: 1,
          versionNo: 1,
          stage: 'PROVISIONAL',
        },
      },
      2,
    );
    expect(upcasted.schemaVersion).toBe(2);
    expect(upcasted.payload.changedQuestions).toEqual([]);
    expect(upcasted.payload.droppedQuestions).toEqual([]);
    expect(upcasted.payload.multiCorrectQuestions).toEqual({});

    const hash = hashPassword('CorrectHorseBattery99');
    expect(verifyPassword('CorrectHorseBattery99', hash)).toBe(true);
    expect(verifyPassword('WrongPassword', hash)).toBe(false);

    const jwt = signAuthJwt(
      { sub: 'u-1', role: 'FINANCE', email: 'fin@parikshahub.local', fullName: 'Fin', departmentId: null },
      secret,
    );
    const claims = verifyAuthJwt(jwt, secret);
    expect(claims?.role).toBe('FINANCE');
    expect(verifyAuthJwt(jwt, 'different-secret-99999999999999')).toBeNull();
  });

  it('returns UI-aligned verifyAdmitCardQr contract for valid active tokens and rejects revoked/superseded versions', async () => {
    const secret = 'test-qr-secret-at-least-32-chars-long';
    const tokenV2 = signAdmitCardQrToken({ cardId: 'card-42', versionNo: 2, jti: 'jti-v2' }, secret);
    const tokenV1 = signAdmitCardQrToken({ cardId: 'card-42', versionNo: 1, jti: 'jti-v1' }, secret);

    const fakePool = {
      query: async (_sql: string, params: unknown[]) => {
        const versionNo = Number(params[1]);
        if (versionNo === 2) {
          return {
            rowCount: 1,
            rows: [
              {
                version_status: 'ACTIVE',
                version_no: 2,
                applicant_id: 'cand-123',
                photo_sha256: 'abc123',
                card_status: 'READY',
                active_version: 2,
                seat_number: 1,
                is_ground_floor: true,
                has_scribe: false,
                seat_status: 'ACTIVE',
                shift_id: 1,
                centre_code: 'CTR-D01',
                centre_name: 'Model Polytechnic',
                district_code: 'D01-ANANTAPUR',
                centre_status: 'OPEN',
              },
            ],
          };
        }
        return {
          rowCount: 1,
          rows: [
            {
              version_status: 'REVOKED',
              version_no: 1,
              applicant_id: 'cand-123',
              photo_sha256: 'oldhash',
              card_status: 'READY',
              active_version: 2,
              seat_number: 1,
              is_ground_floor: true,
              has_scribe: false,
              seat_status: 'ACTIVE',
              shift_id: 1,
              centre_code: 'CTR-D01',
              centre_name: 'Model Polytechnic',
              district_code: 'D01-ANANTAPUR',
              centre_status: 'OPEN',
            },
          ],
        };
      },
    };

    const validRes = await verifyAdmitCardQr(fakePool as never, secret, tokenV2);
    expect(validRes.valid).toBe(true);
    expect(validRes.reason).toBe('VALID_ACTIVE_ADMIT_CARD');
    expect(validRes.applicantId).toBe('cand-123');
    expect(validRes.versionNo).toBe(2);
    expect(validRes.activeVersion).toBe(2);
    expect(validRes.cardStatus).toBe('READY');
    expect(validRes.seatAssignment).toEqual({
      centreCode: 'CTR-D01',
      centreName: 'Model Polytechnic',
      districtCode: 'D01-ANANTAPUR',
      shiftId: 1,
      seatNumber: 1,
      isGroundFloor: true,
      hasScribe: false,
    });

    const revokedRes = await verifyAdmitCardQr(fakePool as never, secret, tokenV1);
    expect(revokedRes.valid).toBe(false);
    expect(revokedRes.reason).toBe('ADMIT_CARD_REVOKED');
    expect(revokedRes.activeVersion).toBe(2);

    const tamperedRes = await verifyAdmitCardQr(fakePool as never, secret, `${tokenV2}x`);
    expect(tamperedRes.valid).toBe(false);
    expect(tamperedRes.reason).toBe('INVALID_HMAC_SIGNATURE');
  });
});
