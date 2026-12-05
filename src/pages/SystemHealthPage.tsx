import { useEffect, useState } from 'react';
import { Server, Database, Layers, HardDrive, ShieldCheck, RefreshCw } from 'lucide-react';
import { getGatewayBaseUrl } from '../lib/api';

interface ServiceSpec {
  name: string;
  port: number;
  schema: string;
  worker: string;
  queues: string[];
  phase1Status: string;
}

const SERVICES: ServiceSpec[] = [
  {
    name: 'Application & Payment',
    port: 4001,
    schema: 'app_payment_schema',
    worker: 'app-payment-worker',
    queues: ['q.payment-reconcile'],
    phase1Status: 'Schema + Outbox + JobDispatch + SystemClock + Payment/Waiver Workflows',
  },
  {
    name: 'Allocation & Admit Card',
    port: 4002,
    schema: 'alloc_admit_schema',
    worker: 'alloc-admit-worker',
    queues: ['q.allocation', 'q.admit-card'],
    phase1Status: 'Schema + DB Seat Invariants + Two-Pass Allocator + PDF/QR Generator',
  },
  {
    name: 'Scanning & Scoring',
    port: 4003,
    schema: 'scan_score_schema',
    worker: 'scan-score-worker',
    queues: ['q.scan-ingest', 'q.scan-dlq', 'q.scoring'],
    phase1Status: 'Schema + Chunked OMR Ingest + Upcaster + Page 3 Decimal Normalisation',
  },
  {
    name: 'Results',
    port: 4004,
    schema: 'results_schema',
    worker: 'results-worker',
    queues: ['q.results-build', 'cg:event-archive'],
    phase1Status: 'Schema + EventArchive Replay + Scheduled Publication + Merit Revisions',
  },
  {
    name: 'Notification',
    port: 4005,
    schema: 'notification_schema',
    worker: 'notification-worker',
    queues: ['q.notif-sms (100/s)', 'q.notif-whatsapp (450/s)', 'q.dept-webhook'],
    phase1Status: 'Schema + Rate-Limited Workers + Silent-Drop Fallback + HMAC Webhooks',
  },
];

export function SystemHealthPage() {
  const gatewayUrl = getGatewayBaseUrl();
  const [gatewayProbe, setGatewayProbe] = useState<string>('Probing gateway...');
  const [upstreamDetail, setUpstreamDetail] = useState<Record<string, { ok: boolean; status?: number }> | null>(null);
  const [clockStatus, setClockStatus] = useState<{ now: string; mode?: string } | null>(null);
  const [simStatus, setSimStatus] = useState<{ simulatorsActive?: string[] } | null>(null);
  const [probing, setProbing] = useState(false);

  const probeGateway = async () => {
    setProbing(true);
    try {
      const [readyRes, clockRes, simRes] = await Promise.allSettled([
        fetch(`${gatewayUrl}/health/ready`, { signal: AbortSignal.timeout(2500) }),
        fetch(`${gatewayUrl}/api/admin/clock`, { signal: AbortSignal.timeout(2500) }),
        fetch(`${gatewayUrl}/sim/info`, { signal: AbortSignal.timeout(2500) }),
      ]);

      if (readyRes.status === 'fulfilled') {
        const resp = readyRes.value;
        const data = (await resp.json()) as {
          status?: string;
          upstreams?: Record<string, { ok: boolean; status?: number }>;
        };
        setGatewayProbe(`${resp.status} ${data.status ?? 'unknown'}`);
        setUpstreamDetail(data.upstreams ?? null);
      } else {
        setGatewayProbe(
          `Unreachable (${readyRes.reason instanceof Error ? readyRes.reason.message : 'connect error'}) — run via Docker Compose`,
        );
        setUpstreamDetail(null);
      }

      if (clockRes.status === 'fulfilled' && clockRes.value.ok) {
        const cData = (await clockRes.value.json()) as { now: string; state?: { mode?: string } };
        setClockStatus({ now: cData.now, mode: cData.state?.mode });
      } else {
        setClockStatus(null);
      }

      if (simRes.status === 'fulfilled' && simRes.value.ok) {
        const sData = (await simRes.value.json()) as { simulatorsActive?: string[] };
        setSimStatus(sData);
      } else {
        setSimStatus(null);
      }
    } catch (err) {
      setGatewayProbe(
        `Unreachable (${err instanceof Error ? err.message : 'connect error'}) — run via Docker Compose`,
      );
      setUpstreamDetail(null);
    } finally {
      setProbing(false);
    }
  };

  useEffect(() => {
    void probeGateway();
  }, []);

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <p className="text-xs font-mono uppercase tracking-wider text-blue-700 font-semibold">
            Architecture &amp; Infrastructure Health
          </p>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 mt-1">
            Isolated Service Boundaries &amp; Live Gateway Readiness
          </h1>
          <p className="text-slate-600 text-xs mt-1">
            5 isolated services, PostgreSQL 16 per-service schemas, Redis Streams + BullMQ, and MinIO private object buckets.
          </p>
        </div>
        <button
          type="button"
          onClick={probeGateway}
          disabled={probing}
          className="inline-flex items-center gap-2 px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-medium cursor-pointer disabled:opacity-50 whitespace-nowrap shrink-0"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${probing ? 'animate-spin' : ''}`} />
          Probe Gateway ({gatewayUrl})
        </button>
      </div>

      <section className="grid grid-cols-1 md:grid-cols-4 gap-px bg-slate-200 border border-slate-200">
        <div className="bg-white p-4">
          <div className="flex items-center gap-2 text-slate-900 text-xs font-semibold">
            <Database className="w-4 h-4 text-blue-700" />
            PostgreSQL 16
          </div>
          <p className="text-xs text-slate-600 mt-2">
            5 isolated schemas + per-service roles. Cross-schema privileges revoked at DB level.
          </p>
        </div>
        <div className="bg-white p-4">
          <div className="flex items-center gap-2 text-slate-900 text-xs font-semibold">
            <Layers className="w-4 h-4 text-red-700" />
            Redis 7 (AOF + noeviction)
          </div>
          <p className="text-xs text-slate-600 mt-2">
            Redis Streams (<span className="font-mono">stream:domain-events</span>) + BullMQ (<span className="font-mono">q.*</span>).
          </p>
        </div>
        <div className="bg-white p-4">
          <div className="flex items-center gap-2 text-slate-900 text-xs font-semibold">
            <HardDrive className="w-4 h-4 text-emerald-700" />
            MinIO (S3 Private)
          </div>
          <p className="text-xs text-slate-600 mt-2">
            Buckets: <span className="font-mono">candidate-photos</span>, <span className="font-mono">admit-cards</span>,{' '}
            <span className="font-mono">answer-sheets</span>.
          </p>
        </div>
        <div className="bg-white p-4">
          <div className="flex items-center gap-2 text-slate-900 text-xs font-semibold">
            <ShieldCheck className="w-4 h-4 text-amber-700" />
            Gateway Probe
          </div>
          <p className="text-xs font-mono text-slate-800 mt-2 break-words">{gatewayProbe}</p>
          {clockStatus && (
            <p className="text-[11px] font-mono text-slate-500 mt-1">
              Clock ({clockStatus.mode || 'REAL'}): {clockStatus.now}
            </p>
          )}
          {simStatus?.simulatorsActive && (
            <p className="text-[11px] font-mono text-emerald-700 mt-1">
              Simulators: {simStatus.simulatorsActive.length} active
            </p>
          )}
        </div>
      </section>

      {upstreamDetail && (
        <section className="bg-white border border-slate-200 p-4">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">
            Upstream Gateway Readiness Matrix
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3 text-xs font-mono">
            {Object.entries(upstreamDetail).map(([name, st]) => (
              <div key={name} className="border border-slate-200 p-2.5">
                <div className="text-slate-600">{name}</div>
                <div className={st.ok ? 'text-emerald-700 font-semibold mt-1' : 'text-red-700 font-semibold mt-1'}>
                  {st.ok ? `OK (${st.status ?? 200})` : 'DOWN'}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="space-y-3">
        <h2 className="text-sm font-semibold text-slate-900 flex items-center gap-2">
          <Server className="w-4 h-4 text-blue-700" />
          Logical Service Boundaries &amp; Owned Schemas
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {SERVICES.map((svc) => (
            <div key={svc.schema} className="bg-white border border-slate-200 p-5 space-y-2">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-sm text-slate-900">{svc.name}</h3>
                <span className="text-xs font-mono text-slate-500 tabular-nums">:{svc.port}</span>
              </div>
              <div className="text-xs text-slate-600 space-y-1 font-mono">
                <div>schema: {svc.schema}</div>
                <div>worker: {svc.worker}</div>
                <div>queues: {svc.queues.join(', ')}</div>
              </div>
              <p className="text-xs text-slate-700 pt-1">{svc.phase1Status}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
