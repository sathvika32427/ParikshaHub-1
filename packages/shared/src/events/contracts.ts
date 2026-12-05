import { SchemaUpcasterRegistry } from './upcaster.js';

export const EVENT_TYPES = {
  APPLICATION_SUBMITTED: 'ApplicationSubmitted',
  EXAM_FEE_PAID: 'ExamFeePaid',
  CANDIDATE_PHOTO_UPDATED: 'CandidatePhotoUpdated',
  SEAT_ALLOCATED: 'SeatAllocated',
  SEAT_REALLOCATED: 'SeatReallocated',
  ADMIT_CARD_ISSUED: 'AdmitCardIssued',
  OBJECTIVE_OBJECTION_RESOLVED: 'ObjectionResolved',
  ANSWER_KEY_VERSION_PUBLISHED: 'AnswerKeyVersionPublished',
  NORMALISATION_COMPUTED: 'NormalisationComputed',
  RESULT_SCHEDULED: 'ResultScheduled',
  RESULT_PUBLISHED: 'ResultPublished',
  RESULT_REVISION_PUBLISHED: 'ResultRevisionPublished',
} as const;

export const EXAM_FEE_PAISE = 50_000; // Rs 500
export const OBJECTION_FEE_PAISE = 10_000; // Rs 100
export const EXAM_CYCLE_DEFAULT = 'SSRB-2026';

export const SAPTAGIRI_DISTRICTS = [
  'D01-ANANTAPUR',
  'D02-CHITTOOR',
  'D03-GUNTUR',
  'D04-KADAPA',
  'D05-KRISHNA',
  'D06-KURNOOL',
  'D07-NELLORE',
  'D08-PRAKASAM',
  'D09-SRIKAKULAM',
  'D10-VISAKHAPATNAM',
  'D11-VIZIANAGARAM',
  'D12-WEST-GODAVARI',
  'D13-EAST-GODAVARI',
  'D14-TIRUPATI',
  'D15-KAKINADA',
  'D16-ELURU',
  'D17-ONGOLE',
  'D18-MACHILIPATNAM',
  'D19-NANDYAL',
  'D20-BAPATLA',
  'D21-PALNADU',
  'D22-NTR',
  'D23-ANAKAPALLI',
  'D24-ALLURI',
  'D25-PARVATHIPURAM',
  'D26-KONASEEMA',
  'D27-ANNAMAYYA',
  'D28-SRI-SATHYA-SAI',
  'D29-POLAVARAM',
  'D30-AMRAVATI',
] as const;

export const DEFAULT_DEPARTMENTS = [
  { departmentId: 'DEPT_REVENUE', departmentName: 'State Revenue & Land Administration', quotaCount: 10 },
  { departmentId: 'DEPT_HOME', departmentName: 'Home & Civil Supplies', quotaCount: 10 },
  { departmentId: 'DEPT_HEALTH', departmentName: 'Public Health & Family Welfare', quotaCount: 10 },
  { departmentId: 'DEPT_FINANCE', departmentName: 'State Treasury & Accounts', quotaCount: 10 },
  { departmentId: 'DEPT_EDUCATION', departmentName: 'School & Technical Education', quotaCount: 10 },
] as const;

export function createParikshaUpcaster(): SchemaUpcasterRegistry {
  return new SchemaUpcasterRegistry().register(
    EVENT_TYPES.ANSWER_KEY_VERSION_PUBLISHED,
    1,
    2,
    (payload) => ({
      ...payload,
      changedQuestions: Array.isArray(payload.changedQuestions) ? payload.changedQuestions : [],
      droppedQuestions: Array.isArray(payload.droppedQuestions) ? payload.droppedQuestions : [],
      multiCorrectQuestions:
        payload.multiCorrectQuestions && typeof payload.multiCorrectQuestions === 'object'
          ? payload.multiCorrectQuestions
          : {},
    }),
  );
}
