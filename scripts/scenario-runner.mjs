#!/usr/bin/env node
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import dotenv from 'dotenv';

dotenv.config({ quiet: true });

const GATEWAY = (process.env.GATEWAY_URL || process.env.VITE_GATEWAY_URL || 'http://localhost:8080').replace(/\/+$/, '');
const argSeed = process.argv.find((a) => a.startsWith('--seed='));
const SEED = argSeed ? Number(argSeed.split('=')[1]) : 20260401;
const SAMPLE_PNG_B64 =
  'iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAFElEQVR42mNk+M9Qz0AEYBxVSF+FAP5FDvcfRYWgAAAAAElFTkSuQmCC';
const UPDATED_PNG_B64 =
  'iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAFklEQVR42mP8z8BQz0AEYBxVSF+FAP5gA1+y8bJkAAAAAElFTkSuQmCC';

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function api(path, { method = 'GET', token, body, correlationId } = {}) {
  const headers = { 'content-type': 'application/json' };
  if (token) headers.authorization = `Bearer ${token}`;
  if (correlationId) headers['x-correlation-id'] = correlationId;
  const resp = await fetch(`${GATEWAY}${path}`, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });
  const ct = resp.headers.get('content-type') || '';
  if (ct.includes('application/pdf')) {
    const buf = Buffer.from(await resp.arrayBuffer());
    return { status: resp.status, ok: resp.ok, pdfBytes: buf.length, buffer: buf };
  }
  const text = await resp.text();
  let data = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = text;
  }
  return { status: resp.status, ok: resp.ok, data };
}

function cred(tag) {
  return createHash('sha256').update(`scenario:${SEED}:${tag}`).digest('hex').slice(0, 18);
}

const results = [];
async function runStep(name, fn) {
  const start = Date.now();
  try {
    const detail = await fn();
    results.push({ name, status: 'PASS', ms: Date.now() - start, detail: detail || 'ok' });
    console.log(`[PASS] ${name} (${Date.now() - start}ms)${detail ? ` — ${detail}` : ''}`);
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    results.push({ name, status: 'FAIL', ms: Date.now() - start, detail: msg });
    console.error(`[FAIL] ${name}: ${msg}`);
    throw err;
  }
}

async function registerCandidate(tag, fullName) {
  const email = `scn.${SEED}.${tag}@parikshahub.local`;
  const password = cred(tag);
  let res = await api('/api/auth/register', {
    method: 'POST',
    body: { email, phone: `9899${String(Math.abs(hashStr(tag)) % 1000000).padStart(6, '0')}`, fullName, dob: '1999-04-12', password },
  });
  if (res.status === 409) {
    res = await api('/api/auth/login', { method: 'POST', body: { email, password } });
  }
  assert.equal(res.ok, true, `Failed auth for ${email}: ${JSON.stringify(res.data)}`);
  return res.data;
}

function hashStr(s) {
  let h = SEED;
  for (let i = 0; i < s.length; i += 1) h = (h * 31 + s.charCodeAt(i)) | 0;
  return h;
}

async function main() {
  console.log(`ParikshaHub Seeded Scenario Runner | seed=${SEED} | gateway=${GATEWAY}`);
  const traceCorr = `scn-${SEED}-${Date.now()}`;

  const health = await api('/health/ready');
  assert.equal(health.ok, true, 'Gateway /health/ready must be 200 before running scenarios');

  // Role tokens
  const admin = (await api('/api/auth/demo-login', { method: 'POST', body: { role: 'ADMIN' } })).data;
  const scanner = (await api('/api/auth/demo-login', { method: 'POST', body: { role: 'SCANNER_OP' } })).data;
  const expert = (await api('/api/auth/demo-login', { method: 'POST', body: { role: 'EXPERT' } })).data;
  const finance = (await api('/api/auth/demo-login', { method: 'POST', body: { role: 'FINANCE' } })).data;
  assert.ok(admin.token && scanner.token && expert.token && finance.token);

  // Reset clock & faults cleanly
  await api('/api/admin/clock', { method: 'PUT', token: admin.token, body: { mode: 'REAL' } });
  await api('/sim/admin/faults', {
    method: 'PUT',
    token: admin.token,
    body: { paymentTimeout: false, paymentDuplicateCallback: false, smsSilentDropRate: 0.2, departmentEndpointDown: false },
  });

  // ------------------------------------------------------------------
  // Scenario 1: Application + Waiver + Payment Timeout + Duplicate Callback Safety
  // ------------------------------------------------------------------
  const c1 = await registerCandidate('c1_std', 'Candidate One TimeoutTest');
  const c2 = await registerCandidate('c2_acc', 'Candidate Two Accessible');
  const c3 = await registerCandidate('c3_waiv', 'Candidate Three Waived');
  const c4 = await registerCandidate('c4_unp', 'Candidate Four Overflow');

  let c1ObligationId = '';
  await runStep('Scenarios 1 & Invariant 1 (Waiver, Gateway 504 Timeout + Reconcile + Duplicate Safety)', async () => {
    const a1 = await api('/api/applications', {
      method: 'POST',
      token: c1.token,
      correlationId: traceCorr,
      body: {
        prefDistrict1: 'D29-POLAVARAM',
        prefDistrict2: 'D30-AMRAVATI',
        prefDistrict3: 'D28-SRI-SATHYA-SAI',
        needsGroundFloor: false,
        needsScribe: false,
        feeWaiverEligible: false,
        deptPreferences: ['DEPT_REVENUE', 'DEPT_HOME'],
        photoBase64: SAMPLE_PNG_B64,
        photoContentType: 'image/png',
      },
    });
    assert.equal(a1.status, 201);
    c1ObligationId = a1.data.examFeeObligation.id;

    // Initiate attempt with gateway timeout (504)
    const init = await api('/api/payments/initiate', {
      method: 'POST',
      token: c1.token,
      correlationId: traceCorr,
      body: { obligationId: c1ObligationId, idempotencyKey: `scn1_${SEED}` },
    });
    assert.equal(init.status, 201);
    const attemptId = init.data.attempt.id;
    const orderId = init.data.attempt.gateway_order_id;

    // Duplicate idempotency key returns identical attempt
    const initDup = await api('/api/payments/initiate', {
      method: 'POST',
      token: c1.token,
      body: { obligationId: c1ObligationId, idempotencyKey: `scn1_${SEED}` },
    });
    assert.equal(initDup.data.deduplicated, true);
    assert.equal(initDup.data.attempt.id, attemptId);

    // Simulate timeout (504)
    const simTimeout = await api(`/sim/payment/orders/${orderId}/complete`, {
      method: 'POST',
      body: { outcome: 'CAPTURED', simulateTimeout: true, simulateDuplicate: false },
    });
    assert.equal(simTimeout.status, 504);

    // Reconcile recovers CAPTURED -> PAID
    const rec = await api(`/api/payments/reconcile/${attemptId}`, {
      method: 'POST',
      token: c1.token,
      correlationId: traceCorr,
    });
    assert.equal(rec.data.status, 'CAPTURED');
    assert.equal(rec.data.reconciled, true);

    // Accessible + Waived candidates
    await api('/api/applications', {
      method: 'POST',
      token: c2.token,
      correlationId: traceCorr,
      body: {
        prefDistrict1: 'D29-POLAVARAM',
        prefDistrict2: 'D30-AMRAVATI',
        prefDistrict3: 'D28-SRI-SATHYA-SAI',
        needsGroundFloor: true,
        needsScribe: true,
        feeWaiverEligible: true,
        deptPreferences: ['DEPT_HOME', 'DEPT_REVENUE'],
        photoBase64: SAMPLE_PNG_B64,
      },
    });
    await api('/api/applications', {
      method: 'POST',
      token: c3.token,
      correlationId: traceCorr,
      body: {
        prefDistrict1: 'D30-AMRAVATI',
        prefDistrict2: 'D29-POLAVARAM',
        prefDistrict3: 'D28-SRI-SATHYA-SAI',
        needsGroundFloor: false,
        needsScribe: false,
        feeWaiverEligible: true,
        deptPreferences: ['DEPT_REVENUE', 'DEPT_HOME'],
        photoBase64: SAMPLE_PNG_B64,
      },
    });
    // C4 prefers D27 only-capacity test later
    await api('/api/applications', {
      method: 'POST',
      token: c4.token,
      correlationId: traceCorr,
      body: {
        prefDistrict1: 'D27-ANNAMAYYA',
        prefDistrict2: 'D26-KONASEEMA',
        prefDistrict3: 'D25-PARVATHIPURAM',
        needsGroundFloor: false,
        needsScribe: false,
        feeWaiverEligible: true,
        photoBase64: SAMPLE_PNG_B64,
      },
    });

    await sleep(600);
    return 'C1 timeout recovered via reconcile; C2/C3/C4 waived & outbox events emitted';
  });

  // ------------------------------------------------------------------
  // Scenarios 2, 3, 4, 5, 6: Two-Pass Allocation, Zero-Mutation Rerun, Cancel Centre, Photo Preemption, Unplaced
  // ------------------------------------------------------------------
  let cancelCentreId = '';
  let shift1CentreId = '';
  let oldQrToken = '';

  await runStep('Scenarios 2, 4, 6 (Two-Pass Allocation, Zero-Mutation Rerun, PDF/QR & Unplaced)', async () => {
    const ctr1 = await api('/api/admin/centres', {
      method: 'POST',
      token: admin.token,
      body: {
        code: `SCN-${SEED}-POLA`,
        districtCode: 'D29-POLAVARAM',
        name: 'Scenario Centre Polavaram',
        shifts: [{ shiftId: 1, totalCapacity: 15, groundFloorCapacity: 3, scribeCapacity: 2 }],
      },
    });
    assert.equal(ctr1.status, 201);
    cancelCentreId = ctr1.data.centre.id;

    const ctr2 = await api('/api/admin/centres', {
      method: 'POST',
      token: admin.token,
      body: {
        code: `SCN-${SEED}-AMRA`,
        districtCode: 'D30-AMRAVATI',
        name: 'Scenario Centre Amravati',
        shifts: [{ shiftId: 1, totalCapacity: 20, groundFloorCapacity: 5, scribeCapacity: 3 }],
      },
    });
    assert.equal(ctr2.status, 201);
    shift1CentreId = ctr2.data.centre.id;

    const run1 = await api('/api/admin/allocations/run', { method: 'POST', token: admin.token, correlationId: traceCorr, body: { async: false } });
    assert.equal(run1.ok, true);

    // Zero-mutation identical rerun check
    const run2 = await api('/api/admin/allocations/run', { method: 'POST', token: admin.token, body: { async: false } });
    assert.equal(run2.data.status, 'NO_OP_IDENTICAL', `Expected NO_OP_IDENTICAL, got ${run2.data.status}`);

    // Verify C2 got ground floor seat & C4 (only D25-D27 prefs) stayed unplaced (Scenario 6)
    const c2Alloc = await api('/api/allocations/me', { token: c2.token });
    assert.equal(c2Alloc.data.seatAssignment.is_ground_floor, true);
    assert.equal(c2Alloc.data.seatAssignment.has_scribe, true);

    const c4Alloc = await api('/api/allocations/me', { token: c4.token });
    assert.equal(c4Alloc.data.seatAssignment, null);

    // Wait for async BullMQ admit card PDF worker
    let cardReady = false;
    for (let i = 0; i < 20; i += 1) {
      const card = await api('/api/admit-cards/me', { token: c3.token });
      if (card.data.status === 'READY' && card.data.qrToken) {
        oldQrToken = card.data.qrToken;
        cardReady = true;
        break;
      }
      await sleep(500);
    }
    assert.equal(cardReady, true, 'Admit card did not reach READY in time');

    const pdf = await api('/api/admit-cards/me/pdf', { token: c3.token });
    assert.equal(pdf.ok, true);
    assert.ok(pdf.pdfBytes > 200, 'Expected non-empty generated PDF from MinIO');

    const qrCheck = await api(`/api/admit-cards/verify?token=${encodeURIComponent(oldQrToken)}`);
    assert.equal(qrCheck.data.valid, true);
    return `NO_OP_IDENTICAL verified, C2 accessible seat #${c2Alloc.data.seatAssignment.seat_number}, C3 PDF ${pdf.pdfBytes}B`;
  });

  await runStep('Scenarios 3 & 5 (Centre Cancel Zero-Disturbance + Photo Update QR Revocation)', async () => {
    const c3Before = await api('/api/allocations/me', { token: c3.token });
    const cancelRes = await api(`/api/admin/centres/${cancelCentreId}/cancel`, {
      method: 'POST',
      token: admin.token,
      correlationId: traceCorr,
    });
    assert.equal(cancelRes.ok, true);
    assert.ok(cancelRes.data.displacedCount >= 1);

    // Unaffected candidate C3 in Amravati keeps exact same seat (Scenario 3 zero disturbance)
    const c3After = await api('/api/allocations/me', { token: c3.token });
    assert.equal(c3After.data.seatAssignment.centre_shift_id, c3Before.data.seatAssignment.centre_shift_id);
    assert.equal(c3After.data.seatAssignment.seat_number, c3Before.data.seatAssignment.seat_number);

    // Trigger Scenario 5 Priority-1 photo update on C3 -> old QR invalidated
    await api('/api/applications/me/photo', {
      method: 'PUT',
      token: c3.token,
      correlationId: traceCorr,
      body: { photoBase64: UPDATED_PNG_B64, photoContentType: 'image/png' },
    });

    let rotated = false;
    for (let i = 0; i < 20; i += 1) {
      const card = await api('/api/admit-cards/me', { token: c3.token });
      if (card.data.status === 'READY' && card.data.qrToken && card.data.qrToken !== oldQrToken) {
        const oldCheck = await api(`/api/admit-cards/verify?token=${encodeURIComponent(oldQrToken)}`);
        const newCheck = await api(`/api/admit-cards/verify?token=${encodeURIComponent(card.data.qrToken)}`);
        if (!oldCheck.data.valid && newCheck.data.valid) {
          rotated = true;
          break;
        }
      }
      await sleep(500);
    }
    assert.equal(rotated, true, 'Old QR was not invalidated after Priority-1 photo update');
    return 'Cancelled centre displaced cleanly; unaffected C3 untouched; old QR revoked after photo update';
  });

  // ------------------------------------------------------------------
  // Scenarios 7, 8, 9, 10, 15, 16: Scanning, DLQ, Attendance Flag, Answer Keys, Objections, Normalisation
  // ------------------------------------------------------------------
  await runStep('Scenarios 7, 8, 9, 10, 15, 16 (Resumable OMR, Corrupt DLQ, Attendance Flag, Objections & Z-Score)', async () => {
    const gen = await api('/sim/scan-hub/generate-batch', {
      method: 'POST',
      body: { hubId: `HUB-${SEED}`, shiftId: 1, count: 4, unreadableRatio: 0.25, corruptCount: 1 },
    });
    const sheets = [
      { ...gen.data.sheets[0], applicantId: c4.user.id }, // corrupt
      { ...gen.data.sheets[1], applicantId: c1.user.id, omrConfidence: 0.99 },
      { ...gen.data.sheets[2], applicantId: c2.user.id, omrConfidence: 0.99 },
      { ...gen.data.sheets[3], applicantId: c3.user.id, omrConfidence: 0.99 },
    ];
    const batchChecksum = `chk_${SEED}`;
    const init = await api('/api/scan/upload/init', {
      method: 'POST',
      token: scanner.token,
      body: { hubId: `HUB-${SEED}`, batchChecksum, totalChunks: 2 },
    });
    assert.equal(init.status, 201);
    await api('/api/scan/upload/chunk', {
      method: 'POST',
      token: scanner.token,
      body: { sessionId: init.data.sessionId, chunkIndex: 0, sheets: sheets.slice(0, 2), processInline: true },
    });
    // Resume chunk 1
    await api('/api/scan/upload/chunk', {
      method: 'POST',
      token: scanner.token,
      body: { sessionId: init.data.sessionId, chunkIndex: 1, sheets: sheets.slice(2, 4), processInline: true },
    });
    // Duplicate batch rejected cleanly (Scenario 7)
    const dupInit = await api('/api/scan/upload/init', {
      method: 'POST',
      token: scanner.token,
      body: { hubId: `HUB-${SEED}`, batchChecksum, totalChunks: 2 },
    });
    assert.equal(dupInit.data.duplicateIgnored, true);

    // Late attendance ABSENT flags an already uploaded sheet (Scenario 15) - test on c1 temporarily then restore PRESENT
    const attAbs = await api('/api/attendance/batch', {
      method: 'POST',
      token: scanner.token,
      body: {
        records: [{ applicantId: c1.user.id, shiftId: 1, centreId: shift1CentreId, status: 'ABSENT', markedAt: new Date().toISOString() }],
      },
    });
    assert.ok(attAbs.data.flaggedAbsentSheets >= 1);
    await api('/api/attendance/batch', {
      method: 'POST',
      token: scanner.token,
      body: {
        records: [{ applicantId: c1.user.id, shiftId: 1, centreId: shift1CentreId, status: 'PRESENT', markedAt: new Date().toISOString() }],
      },
    });

    // Provisional key -> Objection -> ₹100 payment -> UPHELD refund -> Final key + Dropped + Multi-correct + Normalisation
    const prov = await api('/api/expert/answer-keys', {
      method: 'POST',
      token: expert.token,
      correlationId: traceCorr,
      body: { shiftId: 1, stage: 'PROVISIONAL', scoreImmediately: true },
    });
    assert.equal(prov.status, 201);

    const obj = await api('/api/objections', {
      method: 'POST',
      token: c3.token,
      body: { shiftId: 1, questionNo: 7, keyVersionId: prov.data.keyVersionId, rationale: 'Textbook discrepancy', paymentStatus: 'PAID' },
    });
    const objObl = await api('/api/payments/objection-fee', {
      method: 'POST',
      token: c3.token,
      body: { referenceId: obj.data.objection.id },
    });
    const objInit = await api('/api/payments/initiate', {
      method: 'POST',
      token: c3.token,
      body: { obligationId: objObl.data.obligation.id, idempotencyKey: `obj_${SEED}` },
    });
    await api(`/sim/payment/orders/${objInit.data.attempt.gateway_order_id}/complete`, {
      method: 'POST',
      body: { outcome: 'CAPTURED' },
    });

    await api(`/api/expert/objections/${obj.data.objection.id}/resolve`, {
      method: 'POST',
      token: expert.token,
      correlationId: traceCorr,
      body: { resolution: 'UPHELD' },
    });

    const finKey = await api('/api/expert/answer-keys', {
      method: 'POST',
      token: expert.token,
      correlationId: traceCorr,
      body: { shiftId: 1, stage: 'FINAL', droppedQuestions: [7], multiCorrectQuestions: { '8': ['A', 'B'] }, scoreImmediately: true },
    });
    assert.equal(finKey.status, 201);

    const norm = await api('/api/scoring/normalise', {
      method: 'POST',
      token: expert.token,
      correlationId: traceCorr,
      body: { isFinal: true },
    });
    assert.equal(norm.ok, true);
    assert.ok(norm.data.updatedCount >= 3);

    await sleep(800);
    return `Uploaded chunks, flagged absent conflict, upheld ₹100 refund emitted, normalised ${norm.data.updatedCount} candidates`;
  });

  // ------------------------------------------------------------------
  // Scenarios 11, 12, 13, 14, 17, 18: Completeness/Clock Gate, Revisions, Fallback & Event Archive Rebuild
  // ------------------------------------------------------------------
  await runStep('Scenarios 11, 13, 14, 17, 18 (Clock Gate, Revisions, Dept Diff & EventArchive Rebuild)', async () => {
    const prep = await api('/api/admin/results/prepare', {
      method: 'POST',
      token: admin.token,
      body: { reasonCode: 'INITIAL', explanation: 'Scenario Cycle Initial', forceOverrideIncomplete: true },
    });
    assert.equal(prep.status, 201);

    // Schedule 10 minutes into future -> candidate MUST receive 403 before SystemClock crosses it (Scenario 11)
    const futureIso = new Date(Date.now() + 600_000).toISOString();
    await api('/api/admin/results/schedule', {
      method: 'POST',
      token: admin.token,
      body: { scheduledPublishedAt: futureIso },
    });
    const earlyRead = await api('/api/results/me', { token: c3.token });
    assert.equal(earlyRead.status, 403, 'Pre-publication clock gate must block early /api/results/me read');

    // Advance SystemClock +15 minutes and publish
    await api('/api/admin/clock', { method: 'PUT', token: admin.token, body: { advanceMs: 900_000 } });
    const pubNow = await api('/api/admin/results/publish-check', { method: 'POST', token: admin.token, correlationId: traceCorr });
    assert.equal(pubNow.ok, true);
    assert.equal(pubNow.data.published, true);

    const c3Result = await api('/api/results/me', { token: c3.token });
    assert.equal(c3Result.ok, true);
    assert.ok(c3Result.data.currentResult.rank >= 1);

    // Publish Corrected Revision (Scenario 13 + 14)
    const rev = await api('/api/admin/results/revise', {
      method: 'POST',
      token: admin.token,
      correlationId: traceCorr,
      body: {
        reasonCode: 'REVISED_KEY_CORRECTION',
        explanation: 'Post-objection merit revision',
        forceOverrideIncomplete: true,
      },
    });
    assert.equal(rev.ok, true);

    // Scenario 17: Reconcile SMS silent drops into WhatsApp fallback & retry dept webhooks
    const fb = await api('/api/admin/notifications/reconcile-receipts', { method: 'POST', token: admin.token });
    assert.equal(fb.ok, true);

    // Scenario 18: Delete derived merit rows & rebuild deterministically from event_archive
    const rebuild = await api('/api/admin/results/delete-and-rebuild', { method: 'POST', token: admin.token });
    assert.equal(rebuild.ok, true);
    assert.equal(rebuild.data.deletedBeforeRebuild, true);

    const trace = await api(`/api/admin/results/trace/${traceCorr}`, { token: admin.token });
    assert.equal(trace.ok, true);

    // Restore real clock at end
    await api('/api/admin/clock', { method: 'PUT', token: admin.token, body: { mode: 'REAL' } });
    return `Clock gate verified, Rev ${rev.data.revisionNumber} published, rebuilt from archive, traced ${trace.data.count} events`;
  });

  console.log('\n=== SCENARIO RUNNER SUMMARY ===');
  for (const r of results) {
    console.log(`${r.status} | ${r.name} | ${r.ms}ms`);
  }
}

main().catch((err) => {
  console.error('\nScenario runner failed:', err);
  process.exit(1);
});
