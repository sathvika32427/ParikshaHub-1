import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Award, ArrowRight, Clock, QrCode, RefreshCw, Search, ShieldCheck } from 'lucide-react';
import { apiFetch } from '../lib/api';
import { StatusText } from '../components/AppShell';
import { useAuth } from '../context/AuthContext';

interface ResultStatusResp {
  clockNow: string;
  publication: {
    status: string;
    active_revision: number;
    scheduled_published_at: string | null;
    published_at: string | null;
  };
  revisions: Array<{
    revision_number: number;
    reason_code: string;
    explanation: string;
    merit_checksum: string | null;
    published_at: string | null;
  }>;
}

interface MeritResp {
  published: boolean;
  activeRevision: number;
  entries: Array<{
    applicant_id: string;
    full_name: string | null;
    rank: number;
    normalised_score: string | number;
    raw_score: string | number;
    wrong_count: number;
    selected_dept_id: string | null;
  }>;
}

export function PublicHomePage() {
  const { user } = useAuth();
  const [statusData, setStatusData] = useState<ResultStatusResp | null>(null);
  const [meritData, setMeritData] = useState<MeritResp | null>(null);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadPublicResults = async () => {
    setLoading(true);
    setError(null);
    try {
      const [sRes, mRes] = await Promise.all([
        apiFetch<ResultStatusResp>('/api/results/status'),
        apiFetch<MeritResp>('/api/results/merit?limit=100'),
      ]);
      setStatusData(sRes.data);
      setMeritData(mRes.data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to reach Gateway API');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadPublicResults();
  }, []);

  const filteredEntries = (meritData?.entries ?? []).filter((e) => {
    if (!search.trim()) return true;
    const q = search.trim().toLowerCase();
    return (
      (e.full_name ?? '').toLowerCase().includes(q) ||
      e.applicant_id.toLowerCase().includes(q) ||
      (e.selected_dept_id ?? '').toLowerCase().includes(q) ||
      String(e.rank) === q
    );
  });

  return (
    <div className="space-y-6">
      <section className="bg-white border border-slate-200 p-6">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
          <div className="max-w-3xl">
            <div className="text-xs font-mono uppercase tracking-wider text-blue-700 font-semibold">
              Saptagiri State Recruitment Board · SSRB-2026 Cycle
            </div>
            <h1 className="text-2xl font-bold text-slate-900 mt-1">
              Statewide Combined Recruitment Examination Portal
            </h1>
            <p className="text-sm text-slate-600 mt-2">
              End-to-end administration covering candidate registration, ₹500 fee reconciliation and waivers,
              two-pass accessible centre allocation, cryptographic QR admit cards, multi-shift OMR evaluation
              with z-score normalisation, and department selection notifications.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <Link
              to={user ? '/candidate/apply' : '/login'}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-blue-700 text-white text-xs font-medium hover:bg-blue-800 whitespace-nowrap"
            >
              {user ? 'Open My Workspace' : 'Candidate & Staff Sign In'}
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              to="/verify-qr"
              className="inline-flex items-center gap-1.5 px-4 py-2 border border-slate-300 bg-white text-slate-800 text-xs font-medium hover:bg-slate-50 whitespace-nowrap"
            >
              <QrCode className="w-3.5 h-3.5" />
              Verify Admit Card QR
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-slate-200 border border-slate-200 mt-6">
          <div className="bg-white p-4">
            <div className="text-xs text-slate-500">System Clock</div>
            <div className="font-mono text-sm font-semibold text-slate-900 mt-1 tabular-nums">
              {statusData?.clockNow ? new Date(statusData.clockNow).toLocaleString() : '—'}
            </div>
          </div>
          <div className="bg-white p-4">
            <div className="text-xs text-slate-500">Publication Gate</div>
            <div className="mt-1">
              <StatusText
                status={statusData?.publication.status ?? (error ? 'OFFLINE' : 'LOADING')}
                tone={
                  statusData?.publication.status === 'PUBLISHED'
                    ? 'ok'
                    : statusData?.publication.status === 'SCHEDULED'
                      ? 'warn'
                      : 'neutral'
                }
              />
            </div>
          </div>
          <div className="bg-white p-4">
            <div className="text-xs text-slate-500">Active Merit Revision</div>
            <div className="font-mono text-sm font-semibold text-slate-900 mt-1 tabular-nums">
              Rev {statusData?.publication.active_revision ?? 0}
            </div>
          </div>
          <div className="bg-white p-4">
            <div className="text-xs text-slate-500">Participating Departments</div>
            <div className="font-mono text-sm font-semibold text-slate-900 mt-1 tabular-nums">
              5 Departments · 50 Posts
            </div>
          </div>
        </div>
      </section>

      {error && (
        <div className="bg-amber-50 border border-amber-200 p-4 text-xs text-amber-900 flex items-center justify-between gap-4">
          <div>
            Gateway API unreachable ({error}). Ensure Docker Compose stack is running and inspect{' '}
            <Link to="/admin/system-health" className="underline font-semibold">
              System Health
            </Link>
            .
          </div>
          <button
            type="button"
            onClick={loadPublicResults}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-amber-300 text-amber-900 font-medium cursor-pointer shrink-0"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Retry
          </button>
        </div>
      )}

      {/* Public Merit List Search */}
      <section className="bg-white border border-slate-200">
        <div className="px-5 py-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold text-slate-900 flex items-center gap-2">
              <Award className="w-4 h-4 text-blue-700" />
              Published Merit List &amp; Revision Audit
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Clock-gated public merit projection served exclusively from isolated <span className="font-mono">results_schema</span> + Redis cache.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search rank, name, UUID, dept..."
                className="pl-8 pr-3 py-1.5 border border-slate-300 text-xs w-60 focus:outline-none focus:border-blue-700"
              />
            </div>
            <button
              type="button"
              onClick={loadPublicResults}
              className="px-3 py-1.5 border border-slate-300 bg-white text-xs font-medium hover:bg-slate-50 cursor-pointer"
            >
              Refresh
            </button>
          </div>
        </div>

        {loading ? (
          <div className="p-6 text-xs text-slate-500">Loading public result status...</div>
        ) : !meritData?.published ? (
          <div className="p-8 text-center space-y-2">
            <Clock className="w-6 h-6 text-slate-400 mx-auto" />
            <div className="text-sm font-medium text-slate-800">
              Merit List Not Published Yet ({statusData?.publication.status ?? 'DRAFT'})
            </div>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              {statusData?.publication.scheduled_published_at
                ? `Scheduled release at ${new Date(statusData.publication.scheduled_published_at).toLocaleString()}. Pre-publication access is enforced by SystemClock.`
                : 'No merit revision has passed the completeness and publication schedule gate yet.'}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-slate-600 font-semibold">
                  <th className="py-2.5 px-4">Rank</th>
                  <th className="py-2.5 px-4">Candidate Name</th>
                  <th className="py-2.5 px-4">Applicant ID</th>
                  <th className="py-2.5 px-4 text-right">Raw Score</th>
                  <th className="py-2.5 px-4 text-right">Wrong Count</th>
                  <th className="py-2.5 px-4 text-right">Normalised Score</th>
                  <th className="py-2.5 px-4">Allocated Department</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {filteredEntries.map((row) => (
                  <tr key={row.applicant_id} className="hover:bg-slate-50">
                    <td className="py-2.5 px-4 font-mono font-semibold text-slate-900 tabular-nums">
                      #{row.rank}
                    </td>
                    <td className="py-2.5 px-4 font-medium text-slate-900">
                      {row.full_name || 'Candidate'}
                    </td>
                    <td className="py-2.5 px-4 font-mono text-slate-500">{row.applicant_id.slice(0, 13)}…</td>
                    <td className="py-2.5 px-4 text-right font-mono tabular-nums">{Number(row.raw_score).toFixed(2)}</td>
                    <td className="py-2.5 px-4 text-right font-mono tabular-nums">{row.wrong_count}</td>
                    <td className="py-2.5 px-4 text-right font-mono font-semibold text-slate-900 tabular-nums">
                      {Number(row.normalised_score).toFixed(2)}
                    </td>
                    <td className="py-2.5 px-4 font-mono text-xs">
                      {row.selected_dept_id ? (
                        <span className="text-emerald-700 font-medium">{row.selected_dept_id}</span>
                      ) : (
                        <span className="text-slate-400">NOT_SELECTED</span>
                      )}
                    </td>
                  </tr>
                ))}
                {filteredEntries.length === 0 && (
                  <tr>
                    <td colSpan={7} className="py-6 text-center text-slate-500">
                      No merit entries match your filter.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white border border-slate-200 p-4 space-y-1.5">
          <div className="text-xs font-semibold text-slate-900 flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-blue-700" />
            Role Workspaces
          </div>
          <p className="text-xs text-slate-600">
            Dedicated operational consoles for Candidates, Exam Administrators, Scanning Hub Operators, Subject Evaluators, Finance Officers, and Departments.
          </p>
        </div>
        <div className="bg-white border border-slate-200 p-4 space-y-1.5">
          <div className="text-xs font-semibold text-slate-900">Zero-Trust Service Boundaries</div>
          <p className="text-xs text-slate-600">
            Five isolated PostgreSQL schemas with separate service credentials, durable outbox relays, Redis Streams pub/sub, BullMQ queues, and MinIO buckets.
          </p>
        </div>
        <div className="bg-white border border-slate-200 p-4 space-y-1.5">
          <div className="text-xs font-semibold text-slate-900">Diagnostics &amp; Infrastructure View</div>
          <p className="text-xs text-slate-600">
            Inspect live health readiness and service schema boundaries on the{' '}
            <Link to="/admin/system-health" className="text-blue-700 font-medium hover:underline">
              System Health page
            </Link>
            .
          </p>
        </div>
      </section>
    </div>
  );
}
