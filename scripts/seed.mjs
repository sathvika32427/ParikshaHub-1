#!/usr/bin/env node
import { createHash } from 'node:crypto';
import dotenv from 'dotenv';

dotenv.config({ quiet: true });

const GATEWAY = (process.env.GATEWAY_URL || process.env.VITE_GATEWAY_URL || 'http://localhost:8080').replace(/\/+$/, '');
const DEMO_ROLES = ['CANDIDATE', 'ADMIN', 'SCANNER_OP', 'EXPERT', 'FINANCE', 'DEPARTMENT', 'HELPDESK'];
const DISTRICTS = ['D01-ANANTAPUR', 'D02-CHITTOOR', 'D03-GUNTUR', 'D04-KADAPA'];
const SAMPLE_PNG_B64 =
  'iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAFElEQVR42mNk+M9Qz0AEYBxVSF+FAP5FDvcfRYWgAAAAAElFTkSuQmCC';

async function reqJson(path, { method = 'GET', token, body } = {}) {
  const headers = { 'content-type': 'application/json' };
  if (token) headers.authorization = `Bearer ${token}`;
  const resp = await fetch(`${GATEWAY}${path}`, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });
  const text = await resp.text();
  let json = null;
  try {
    json = text ? JSON.parse(text) : null;
  } catch {
    json = { raw: text };
  }
  return { status: resp.status, ok: resp.ok, data: json };
}

function deriveLocalSeedCredential(email) {
  return process.env.SEED_ACCOUNT_SECRET || createHash('sha256').update(`parikshahub-seed:${email}`).digest('hex').slice(0, 18);
}

async function main() {
  console.log(`[seed] Connecting to Gateway at ${GATEWAY}...`);
  const ready = await reqJson('/health/ready');
  if (!ready.ok) {
    throw new Error(`Gateway health/ready returned ${ready.status}: ${JSON.stringify(ready.data)}`);
  }

  // 1. Provision all 7 role accounts via dev demo-login
  const roleTokens = {};
  for (const role of DEMO_ROLES) {
    const res = await reqJson('/api/auth/demo-login', {
      method: 'POST',
      body: { role, departmentId: role === 'DEPARTMENT' ? 'DEPT_REVENUE' : undefined },
    });
    if (!res.ok) throw new Error(`Demo login failed for ${role}: ${JSON.stringify(res.data)}`);
    roleTokens[role] = res.data.token;
    console.log(`[seed] Provisioned role account ${role}: ${res.data.user.email}`);
  }

  const adminToken = roleTokens.ADMIN;

  // 2. Seed centres & shifts across districts
  const centres = [
    { code: 'CTR-D01-01', districtCode: 'D01-ANANTAPUR', name: 'Govt Polytechnic Anantapur', totalCapacity: 40, groundFloorCapacity: 10, scribeCapacity: 5 },
    { code: 'CTR-D01-02', districtCode: 'D01-ANANTAPUR', name: 'SSBN Degree College Anantapur', totalCapacity: 40, groundFloorCapacity: 10, scribeCapacity: 5 },
    { code: 'CTR-D02-01', districtCode: 'D02-CHITTOOR', name: 'SVCE Chittoor Campus', totalCapacity: 40, groundFloorCapacity: 10, scribeCapacity: 5 },
    { code: 'CTR-D03-01', districtCode: 'D03-GUNTUR', name: 'JNTU Engineering Guntur', totalCapacity: 40, groundFloorCapacity: 10, scribeCapacity: 5 },
    { code: 'CTR-D04-01', districtCode: 'D04-KADAPA', name: 'Yogi Vemana Hall Kadapa', totalCapacity: 40, groundFloorCapacity: 10, scribeCapacity: 5 },
  ];

  for (const c of centres) {
    const res = await reqJson('/api/admin/centres', {
      method: 'POST',
      token: adminToken,
      body: {
        code: c.code,
        districtCode: c.districtCode,
        name: c.name,
        shifts: [
          { shiftId: 1, totalCapacity: c.totalCapacity, groundFloorCapacity: c.groundFloorCapacity, scribeCapacity: c.scribeCapacity },
          { shiftId: 2, totalCapacity: c.totalCapacity, groundFloorCapacity: c.groundFloorCapacity, scribeCapacity: c.scribeCapacity },
        ],
      },
    });
    if (!res.ok) throw new Error(`Centre seed failed (${c.code}): ${JSON.stringify(res.data)}`);
  }
  console.log(`[seed] Seeded ${centres.length} examination centres (10 shifts total).`);

  // 3. Seed 12 candidate cohort (mix of fee paid, waived, ground floor, scribe)
  let seededCandidates = 0;
  let newlyPaid = 0;
  let alreadySettled = 0;
  for (let i = 1; i <= 12; i += 1) {
    const email = `seed.candidate.${String(i).padStart(2, '0')}@parikshahub.local`;
    const pw = deriveLocalSeedCredential(email);
    let authRes = await reqJson('/api/auth/register', {
      method: 'POST',
      body: {
        email,
        phone: `98481000${String(i).padStart(2, '0')}`,
        fullName: `Seeded Candidate ${String(i).padStart(2, '0')}`,
        dob: `199${i % 9}-0${(i % 8) + 1}-15`,
        password: pw,
      },
    });
    if (authRes.status === 409) {
      authRes = await reqJson('/api/auth/login', { method: 'POST', body: { email, password: pw } });
    }
    if (!authRes.ok || !authRes.data?.token) {
      throw new Error(`Candidate seed auth failed for ${email} (${authRes.status}): ${JSON.stringify(authRes.data)}`);
    }

    const token = authRes.data.token;
    const d1 = DISTRICTS[(i - 1) % DISTRICTS.length];
    const d2 = DISTRICTS[i % DISTRICTS.length];
    const d3 = DISTRICTS[(i + 1) % DISTRICTS.length];
    const waived = i % 4 === 0;

    const appRes = await reqJson('/api/applications', {
      method: 'POST',
      token,
      body: {
        prefDistrict1: d1,
        prefDistrict2: d2,
        prefDistrict3: d3,
        needsGroundFloor: i <= 3,
        needsScribe: i === 1,
        feeWaiverEligible: waived,
        deptPreferences: ['DEPT_REVENUE', 'DEPT_HOME', 'DEPT_HEALTH', 'DEPT_FINANCE', 'DEPT_EDUCATION'],
        photoBase64: SAMPLE_PNG_B64,
        photoContentType: 'image/png',
      },
    });
    if (!appRes.ok) {
      throw new Error(`Application seed failed for ${email} (${appRes.status}): ${JSON.stringify(appRes.data)}`);
    }

    const obligation = appRes.data?.examFeeObligation;
    if (!waived && obligation?.status === 'PENDING') {
      const initRes = await reqJson('/api/payments/initiate', {
        method: 'POST',
        token,
        body: {
          obligationId: obligation.id,
          idempotencyKey: `seed_pay_${obligation.id}`,
        },
      });
      const gatewayOrderId = initRes.data?.attempt?.gateway_order_id;
      if (!initRes.ok || !gatewayOrderId) {
        throw new Error(`Payment initiation seed failed for ${email} (${initRes.status}): ${JSON.stringify(initRes.data)}`);
      }
      const completeRes = await reqJson(`/sim/payment/orders/${gatewayOrderId}/complete`, {
        method: 'POST',
        body: { outcome: 'CAPTURED' },
      });
      if (!completeRes.ok) {
        throw new Error(`Payment capture seed failed for ${email} (${completeRes.status}): ${JSON.stringify(completeRes.data)}`);
      }
      newlyPaid += 1;
    } else {
      alreadySettled += 1;
    }
    seededCandidates += 1;
  }

  console.log(
    `[seed] Completed idempotently. Ready candidates=${seededCandidates} (newlyPaid=${newlyPaid}, waivedOrAlreadySettled=${alreadySettled}), centres=${centres.length}.`,
  );
}

main().catch((err) => {
  console.error('[seed] Failed:', err.message);
  process.exit(1);
});
