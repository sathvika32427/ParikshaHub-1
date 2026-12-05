#!/usr/bin/env node
import dotenv from 'dotenv';

dotenv.config({ quiet: true });

const GATEWAY = (process.env.GATEWAY_URL || process.env.VITE_GATEWAY_URL || 'http://localhost:8080').replace(/\/+$/, '');
const STAGES = [10, 25, 50, 100, 150];
const DURATION_PER_STAGE_MS = 3000;

function percentile(sorted, p) {
  if (sorted.length === 0) return 0;
  const idx = Math.min(sorted.length - 1, Math.floor((p / 100) * sorted.length));
  return sorted[idx];
}

async function runStage(concurrency, path) {
  const latencies = [];
  let okCount = 0;
  let errCount = 0;
  const endAt = Date.now() + DURATION_PER_STAGE_MS;

  const worker = async () => {
    while (Date.now() < endAt) {
      const t0 = performance.now();
      try {
        const resp = await fetch(`${GATEWAY}${path}`, { signal: AbortSignal.timeout(4000) });
        await resp.arrayBuffer();
        const elapsed = performance.now() - t0;
        latencies.push(elapsed);
        if (resp.ok || resp.status === 403) okCount += 1;
        else errCount += 1;
      } catch {
        errCount += 1;
      }
    }
  };

  const tStart = Date.now();
  await Promise.all(Array.from({ length: concurrency }, () => worker()));
  const totalSec = Math.max(0.001, (Date.now() - tStart) / 1000);
  latencies.sort((a, b) => a - b);

  return {
    concurrency,
    requests: okCount + errCount,
    rps: ((okCount + errCount) / totalSec).toFixed(1),
    p50: percentile(latencies, 50).toFixed(1),
    p95: percentile(latencies, 95).toFixed(1),
    p99: percentile(latencies, 99).toFixed(1),
    errRatePct: (((errCount / Math.max(1, okCount + errCount)) * 100)).toFixed(2),
  };
}

async function main() {
  console.log(`[load-test] Target Gateway: ${GATEWAY}/api/results/merit?limit=50`);
  const probe = await fetch(`${GATEWAY}/health/live`).catch(() => null);
  if (!probe || !probe.ok) {
    throw new Error('Gateway /health/live unreachable. Start Docker stack before running load test.');
  }

  console.log('\nConcurrency | Requests |   Req/s | p50(ms) | p95(ms) | p99(ms) | Err(%)');
  console.log('------------+----------+---------+---------+---------+---------+-------');

  let kneeFound = null;
  for (const c of STAGES) {
    const r = await runStage(c, '/api/results/merit?limit=50');
    console.log(
      `${String(r.concurrency).padStart(11)} | ${String(r.requests).padStart(8)} | ${String(r.rps).padStart(7)} | ${String(r.p50).padStart(7)} | ${String(r.p95).padStart(7)} | ${String(r.p99).padStart(7)} | ${String(r.errRatePct).padStart(6)}`,
    );
    if (!kneeFound && (Number(r.p95) > 250 || Number(r.errRatePct) > 1)) {
      kneeFound = `Concurrency=${r.concurrency} (p95=${r.p95}ms, err=${r.errRatePct}%)`;
    }
  }

  console.log(`\n[load-test] Completed. ${kneeFound ? `Saturation knee detected at ${kneeFound}` : 'Zero saturation knee reached up to 150 concurrent workers.'}`);
}

main().catch((err) => {
  console.error('[load-test] Error:', err.message);
  process.exit(1);
});
