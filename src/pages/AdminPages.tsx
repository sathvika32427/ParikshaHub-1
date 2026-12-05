import { useEffect, useState } from 'react';
import { Award, Clock, MapPin, RefreshCw, Search, ShieldAlert, Sliders } from 'lucide-react';
import { apiFetch } from '../lib/api';
import { StatusText } from '../components/AppShell';
import { useAuth } from '../context/AuthContext';

export function AdminCentresPage() {
  const { user, setLastCorrelationId } = useAuth();
  const [centres, setCentres] = useState<Array<Record<string, unknown>>>([]);
  const [districts, setDistricts] = useState<string[]>([]);
  const [applications, setApplications] = useState<Array<Record<string, unknown>>>([]);
  const [code, setCode] = useState('CTR-D01-A');
  const [districtCode, setDistrictCode] = useState('D01-ANANTAPUR');
  const [name, setName] = useState('Government Polytechnic Anantapur');
  const [totalCapacity, setTotalCapacity] = useState(120);
  const [groundFloorCapacity, setGroundFloorCapacity] = useState(30);
  const [scribeCapacity, setScribeCapacity] = useState(10);
  const [msg, setMsg] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const loadAll = async () => {
    try {
      const [cRes, dRes, aRes] = await Promise.all([
        apiFetch<{ centres: Array<Record<string, unknown>> }>('/api/admin/centres'),
        apiFetch<{ districts: string[] }>('/api/applications/districts'),
        apiFetch<{ applications: Array<Record<string, unknown>> }>('/api/applications/admin-list'),
      ]);
      setCentres(cRes.data.centres);
      setDistricts(dRes.data.districts);
      setApplications(aRes.data.applications);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load centres');
    }
  };

  useEffect(() => {
    void loadAll();
  }, []);

  const createCentre = async (e: React.FormEvent) => {
    e.preventDefault();
    setMsg(null);
    setError(null);
    try {
      await apiFetch('/api/admin/centres', {
        method: 'POST',
        body: {
          code,
          districtCode,
          name,
          shifts: [
            { shiftId: 1, totalCapacity, groundFloorCapacity, scribeCapacity },
            { shiftId: 2, totalCapacity, groundFloorCapacity, scribeCapacity },
          ],
        },
      });
      setMsg(`Centre ${code} saved with Shift 1 & Shift 2 capacities.`);
      await loadAll();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create centre');
    }
  };

  const cancelCentre = async (centreId: string, centreCode: string) => {
    setMsg(null);
    setError(null);
    try {
      const { data, correlationId } = await apiFetch<{
        displacedCount: number;
        reallocatedCount: number;
        unplacedCount: number;
      }>(`/api/admin/centres/${centreId}/cancel`, { method: 'POST' });
      if (correlationId) setLastCorrelationId(correlationId);
      setMsg(
        `Centre ${centreCode} cancelled. Displaced=${data.displacedCount}, Reallocated=${data.reallocatedCount}, Unplaced=${data.unplacedCount}. Unaffected candidates preserved with zero seat disturbance.`,
      );
      await loadAll();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Centre cancellation failed');
    }
  };

  return (
    <div className="space-y-6">
      {user?.role === 'ADMIN' && (
        <div className="bg-white border border-slate-200 p-6">
          <h1 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <MapPin className="w-5 h-5 text-blue-700" />
            Create / Update Exam Centre &amp; Shifts
          </h1>
          {msg && <div className="mt-3 p-3 bg-emerald-50 border border-emerald-200 text-xs text-emerald-900">{msg}</div>}
          {error && <div className="mt-3 p-3 bg-red-50 border border-red-200 text-xs text-red-800">{error}</div>}

          <form onSubmit={createCentre} className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
            <div>
              <label className="block text-xs text-slate-600 mb-1">Centre Code</label>
              <input
                type="text"
                required
                value={code}
                onChange={(e) => setCode(e.target.value)}
                className="w-full border border-slate-300 px-2.5 py-1.5 text-xs font-mono"
              />
            </div>
            <div>
              <label className="block text-xs text-slate-600 mb-1">District</label>
              <select
                value={districtCode}
                onChange={(e) => setDistrictCode(e.target.value)}
                className="w-full border border-slate-300 px-2.5 py-1.5 text-xs font-mono bg-white"
              >
                {districts.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>
            <div className="lg:col-span-2">
              <label className="block text-xs text-slate-600 mb-1">Centre Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full border border-slate-300 px-2.5 py-1.5 text-xs"
              />
            </div>
            <div>
              <label className="block text-xs text-slate-600 mb-1">Total / Ground</label>
              <div className="flex gap-1.5">
                <input
                  type="number"
                  min={10}
                  value={totalCapacity}
                  onChange={(e) => setTotalCapacity(Number(e.target.value))}
                  className="w-1/2 border border-slate-300 px-2 py-1.5 text-xs font-mono"
                />
                <input
                  type="number"
                  min={0}
                  value={groundFloorCapacity}
                  onChange={(e) => setGroundFloorCapacity(Number(e.target.value))}
                  className="w-1/2 border border-slate-300 px-2 py-1.5 text-xs font-mono"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs text-slate-600 mb-1">Scribe Cap</label>
              <div className="flex gap-2">
                <input
                  type="number"
                  min={0}
                  value={scribeCapacity}
                  onChange={(e) => setScribeCapacity(Number(e.target.value))}
                  className="w-20 border border-slate-300 px-2 py-1.5 text-xs font-mono"
                />
                <button
                  type="submit"
                  className="px-3 py-1.5 bg-blue-700 text-white text-xs font-semibold hover:bg-blue-800 cursor-pointer shrink-0"
                >
                  Save
                </button>
              </div>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white border border-slate-200 p-5">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold text-slate-900">Registered Centres &amp; Shift Capacities</h2>
          <button
            type="button"
            onClick={() => void loadAll()}
            className="px-3 py-1.5 border border-slate-300 text-xs font-medium hover:bg-slate-50 cursor-pointer"
          >
            Refresh
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-slate-600">
                <th className="py-2 px-3">Code</th>
                <th className="py-2 px-3">District</th>
                <th className="py-2 px-3">Name</th>
                <th className="py-2 px-3">Shifts &amp; Occupancy</th>
                <th className="py-2 px-3">Status</th>
                {user?.role === 'ADMIN' && <th className="py-2 px-3 text-right">Emergency Action</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {centres.map((c) => {
                const shifts = Array.isArray(c.shifts) ? (c.shifts as Array<Record<string, unknown>>) : [];
                return (
                  <tr key={String(c.id)}>
                    <td className="py-2.5 px-3 font-mono font-semibold">{String(c.code)}</td>
                    <td className="py-2.5 px-3 font-mono">{String(c.district_code)}</td>
                    <td className="py-2.5 px-3">{String(c.name)}</td>
                    <td className="py-2.5 px-3 font-mono text-[11px]">
                      {shifts
                        .map(
                          (s) =>
                            `S${String(s.shiftId)}: ${String(s.totalAllocated)}/${String(s.totalCapacity)} (GF ${String(s.groundFloorAllocated)}/${String(s.groundFloorCapacity)})`,
                        )
                        .join(' · ')}
                    </td>
                    <td className="py-2.5 px-3">
                      <StatusText status={String(c.status)} tone={c.status === 'OPEN' ? 'ok' : 'error'} />
                    </td>
                    {user?.role === 'ADMIN' && (
                      <td className="py-2.5 px-3 text-right">
                        {c.status === 'OPEN' && (
                          <button
                            type="button"
                            onClick={() => void cancelCentre(String(c.id), String(c.code))}
                            className="px-2.5 py-1 border border-red-300 bg-red-50 text-red-800 text-[11px] font-medium hover:bg-red-100 cursor-pointer"
                          >
                            Cancel &amp; Reallocate
                          </button>
                        )}
                      </td>
                    )}
                  </tr>
                );
              })}
              {centres.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-6 text-center text-slate-500">
                    No centres created yet. Add one above or run <span className="font-mono">npm run seed</span>.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-white border border-slate-200 p-5">
        <h2 className="text-sm font-semibold text-slate-900 mb-3">
          Submitted Applications ({applications.length})
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-slate-600">
                <th className="py-2 px-3">Applicant</th>
                <th className="py-2 px-3">District Prefs</th>
                <th className="py-2 px-3">Accessibility</th>
                <th className="py-2 px-3">Fee Status</th>
                <th className="py-2 px-3">Eligibility</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {applications.map((a) => {
                const feeStatus = String(a.fee_status || (a.fee_waiver_eligible ? 'WAIVED' : 'PENDING'));
                const eligStatus = String(
                  a.eligibility_status || (feeStatus === 'PAID' || feeStatus === 'WAIVED' ? 'ELIGIBLE' : 'PAYMENT_PENDING'),
                );
                return (
                  <tr key={String(a.id)}>
                    <td className="py-2 px-3">
                      <div className="font-medium text-slate-900">{String(a.full_name)}</div>
                      <div className="font-mono text-[11px] text-slate-500">{String(a.applicant_id)}</div>
                    </td>
                    <td className="py-2 px-3 font-mono text-[11px]">
                      {String(a.pref_district_1)} → {String(a.pref_district_2)} → {String(a.pref_district_3)}
                    </td>
                    <td className="py-2 px-3 font-mono text-[11px]">
                      {a.needs_ground_floor ? 'GF ' : ''}
                      {a.needs_scribe ? 'Scribe' : !a.needs_ground_floor ? 'Standard' : ''}
                    </td>
                    <td className="py-2 px-3">
                      <StatusText
                        status={feeStatus}
                        tone={feeStatus === 'PAID' || feeStatus === 'WAIVED' ? 'ok' : 'warn'}
                      />
                    </td>
                    <td className="py-2 px-3">
                      <StatusText
                        status={eligStatus}
                        tone={eligStatus === 'ELIGIBLE' ? 'ok' : 'warn'}
                      />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export function AdminAllocationsPage() {
  const { user, setLastCorrelationId } = useAuth();
  const [runsData, setRunsData] = useState<{
    runs: Array<Record<string, unknown>>;
    unplaced: Array<Record<string, unknown>>;
    stats: Record<string, unknown>;
  } | null>(null);
  const [cardSummary, setCardSummary] = useState<Record<string, unknown> | null>(null);
  const [msg, setMsg] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const loadData = async () => {
    try {
      const [r, c] = await Promise.all([
        apiFetch<{
          runs: Array<Record<string, unknown>>;
          unplaced: Array<Record<string, unknown>>;
          stats: Record<string, unknown>;
        }>('/api/admin/allocations/runs'),
        apiFetch<Record<string, unknown>>('/api/admin/admit-cards/summary'),
      ]);
      setRunsData(r.data);
      setCardSummary(c.data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load allocation state');
    }
  };

  useEffect(() => {
    void loadData();
  }, []);

  const triggerBulkAllocation = async () => {
    setMsg(null);
    setError(null);
    try {
      const { data, correlationId } = await apiFetch<{
        runId: string;
        status: string;
        placedCount: number;
        unplacedCount: number;
        checksum: string;
      }>('/api/admin/allocations/run', { method: 'POST', body: { async: false } });
      if (correlationId) setLastCorrelationId(correlationId);
      setMsg(
        `Allocation run ${data.status}: placed=${data.placedCount}, unplaced=${data.unplacedCount}, checksum=${data.checksum.slice(0, 12)}…`,
      );
      await loadData();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Allocation failed');
    }
  };

  const regenerateCards = async () => {
    setMsg(null);
    try {
      const { data } = await apiFetch<{ queued: number }>('/api/admin/admit-cards/regenerate-all', {
        method: 'POST',
      });
      setMsg(`Queued ${data.queued} admit card PDF generation jobs.`);
      await loadData();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Regeneration failed');
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h1 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Sliders className="w-5 h-5 text-blue-700" />
              Deterministic Two-Pass Seat Allocation &amp; Admit Cards
            </h1>
            <p className="text-xs text-slate-600 mt-0.5">
              Pass 1 allocates Ground-Floor &amp; Scribe candidates first; Pass 2 allocates standard seats by timestamp. Identical reruns produce NO_OP_IDENTICAL.
            </p>
          </div>
          {user?.role === 'ADMIN' && (
            <div className="flex gap-2 shrink-0">
              <button
                type="button"
                onClick={() => void triggerBulkAllocation()}
                className="px-4 py-2 bg-blue-700 text-white text-xs font-semibold hover:bg-blue-800 cursor-pointer"
              >
                Run Two-Pass Allocation
              </button>
              <button
                type="button"
                onClick={() => void regenerateCards()}
                className="px-3.5 py-2 border border-slate-300 bg-white text-xs font-medium hover:bg-slate-50 cursor-pointer"
              >
                Regenerate Cards
              </button>
            </div>
          )}
        </div>

        {msg && <div className="p-3 bg-emerald-50 border border-emerald-200 text-xs text-emerald-900">{msg}</div>}
        {error && <div className="p-3 bg-red-50 border border-red-200 text-xs text-red-800">{error}</div>}

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-px bg-slate-200 border border-slate-200">
          <div className="bg-white p-4">
            <div className="text-xs text-slate-500">Eligible Candidates</div>
            <div className="font-mono font-bold text-base mt-1 tabular-nums">
              {String(runsData?.stats?.eligible_count ?? 0)}
            </div>
          </div>
          <div className="bg-white p-4">
            <div className="text-xs text-slate-500">Accessible Eligible</div>
            <div className="font-mono font-bold text-base mt-1 tabular-nums">
              {String(runsData?.stats?.accessible_eligible_count ?? 0)}
            </div>
          </div>
          <div className="bg-white p-4">
            <div className="text-xs text-slate-500">Cards Ready</div>
            <div className="font-mono font-bold text-base text-emerald-700 mt-1 tabular-nums">
              {String(cardSummary?.ready ?? 0)}
            </div>
          </div>
          <div className="bg-white p-4">
            <div className="text-xs text-slate-500">Cards Pending</div>
            <div className="font-mono font-bold text-base text-amber-700 mt-1 tabular-nums">
              {String(cardSummary?.pending ?? 0)}
            </div>
          </div>
          <div className="bg-white p-4">
            <div className="text-xs text-slate-500">Cards Revoked</div>
            <div className="font-mono font-bold text-base text-red-700 mt-1 tabular-nums">
              {String(cardSummary?.revoked ?? 0)}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white border border-slate-200 p-5">
        <h2 className="text-sm font-semibold text-slate-900 mb-3">Allocation Execution Runs</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-slate-600">
                <th className="py-2 px-3">Run Type</th>
                <th className="py-2 px-3">Status</th>
                <th className="py-2 px-3 text-right">Placed</th>
                <th className="py-2 px-3 text-right">Unplaced</th>
                <th className="py-2 px-3">Deterministic Checksum</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 font-mono">
              {(runsData?.runs ?? []).map((r) => (
                <tr key={String(r.id)}>
                  <td className="py-2 px-3">{String(r.run_type)}</td>
                  <td className="py-2 px-3">
                    <StatusText
                      status={String(r.status)}
                      tone={r.status === 'COMPLETED' ? 'ok' : r.status === 'NO_OP_IDENTICAL' ? 'info' : 'warn'}
                    />
                  </td>
                  <td className="py-2 px-3 text-right tabular-nums">{String(r.placed_count)}</td>
                  <td className="py-2 px-3 text-right tabular-nums">{String(r.unplaced_count)}</td>
                  <td className="py-2 px-3 text-slate-600">{String(r.result_checksum || '—')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export function AdminResultsPage() {
  const { setLastCorrelationId } = useAuth();
  const [statusData, setStatusData] = useState<Record<string, unknown> | null>(null);
  const [scheduledAt, setScheduledAt] = useState(() => new Date(Date.now() + 3600_000).toISOString());
  const [reasonCode, setReasonCode] = useState('NORMALISATION_CORRECTION');
  const [explanation, setExplanation] = useState('Final answer key & z-score shift normalisation revision');
  const [forceOverride, setForceOverride] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const loadStatus = async () => {
    const { data } = await apiFetch<Record<string, unknown>>('/api/results/status');
    setStatusData(data);
  };

  useEffect(() => {
    void loadStatus();
  }, []);

  const callAdminAction = async (path: string, body?: unknown, label?: string) => {
    setMsg(null);
    setError(null);
    try {
      const { data, correlationId } = await apiFetch<Record<string, unknown>>(path, {
        method: 'POST',
        body,
      });
      if (correlationId) setLastCorrelationId(correlationId);
      setMsg(`${label || path}: ${JSON.stringify(data)}`);
      await loadStatus();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Action failed');
    }
  };

  const pub = (statusData?.publication ?? {}) as Record<string, unknown>;
  const revisions = Array.isArray(statusData?.revisions)
    ? (statusData.revisions as Array<Record<string, unknown>>)
    : [];

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Award className="w-5 h-5 text-blue-700" />
              Completeness-Gated Result Publication &amp; Revisions
            </h1>
            <p className="text-xs text-slate-600 mt-0.5">
              Prepare merit snapshot, schedule SystemClock-enforced publication, publish numbered revisions, or rebuild derived tables from event_archive.
            </p>
          </div>
          <button
            type="button"
            onClick={() => void loadStatus()}
            className="px-3 py-1.5 border border-slate-300 text-xs font-medium hover:bg-slate-50 cursor-pointer"
          >
            Refresh
          </button>
        </div>

        {msg && <div className="p-3 bg-emerald-50 border border-emerald-200 text-xs font-mono text-emerald-900 break-all">{msg}</div>}
        {error && <div className="p-3 bg-red-50 border border-red-200 text-xs text-red-800">{error}</div>}

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-slate-200 border border-slate-200 text-xs">
          <div className="bg-white p-4">
            <div className="text-slate-500">Publication State</div>
            <div className="font-mono font-bold mt-1">{String(pub.status ?? 'DRAFT')}</div>
          </div>
          <div className="bg-white p-4">
            <div className="text-slate-500">Active Revision</div>
            <div className="font-mono font-bold mt-1">Rev {String(pub.active_revision ?? 0)}</div>
          </div>
          <div className="bg-white p-4">
            <div className="text-slate-500">SystemClock Now</div>
            <div className="font-mono mt-1">{statusData?.clockNow ? String(statusData.clockNow) : '—'}</div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          <div className="border border-slate-200 p-4 space-y-3">
            <div className="text-xs font-semibold text-slate-900">1. Prepare &amp; Schedule Release</div>
            <label className="flex items-center gap-2 text-xs">
              <input
                type="checkbox"
                checked={forceOverride}
                onChange={(e) => setForceOverride(e.target.checked)}
              />
              <span>Force override incomplete-pipeline gate (Scenario 11 exception)</span>
            </label>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() =>
                  void callAdminAction(
                    '/api/admin/results/prepare',
                    { reasonCode: 'INITIAL_PUBLICATION', explanation: 'Initial cycle merit release', forceOverrideIncomplete: forceOverride },
                    'Prepare Revision',
                  )
                }
                className="px-3 py-1.5 bg-blue-700 text-white text-xs font-semibold cursor-pointer"
              >
                Prepare Revision
              </button>
              <button
                type="button"
                onClick={() => void callAdminAction('/api/admin/results/publish-check', {}, 'Clock Publish Check')}
                className="px-3 py-1.5 bg-emerald-700 text-white text-xs font-semibold cursor-pointer"
              >
                Check Clock &amp; Publish Now
              </button>
            </div>
            <div className="flex gap-2">
              <input
                type="text"
                value={scheduledAt}
                onChange={(e) => setScheduledAt(e.target.value)}
                className="flex-1 border border-slate-300 px-2.5 py-1.5 text-xs font-mono"
              />
              <button
                type="button"
                onClick={() =>
                  void callAdminAction(
                    '/api/admin/results/schedule',
                    { scheduledPublishedAt: scheduledAt },
                    'Schedule Publication',
                  )
                }
                className="px-3 py-1.5 border border-slate-300 bg-white text-xs font-medium hover:bg-slate-50 cursor-pointer shrink-0"
              >
                Schedule Time
              </button>
            </div>
          </div>

          <div className="border border-slate-200 p-4 space-y-3">
            <div className="text-xs font-semibold text-slate-900">2. Corrected Revision &amp; Archive Rebuild</div>
            <input
              type="text"
              value={reasonCode}
              onChange={(e) => setReasonCode(e.target.value)}
              placeholder="Reason Code"
              className="w-full border border-slate-300 px-2.5 py-1.5 text-xs font-mono"
            />
            <input
              type="text"
              value={explanation}
              onChange={(e) => setExplanation(e.target.value)}
              placeholder="Public audit explanation"
              className="w-full border border-slate-300 px-2.5 py-1.5 text-xs"
            />
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() =>
                  void callAdminAction(
                    '/api/admin/results/revise',
                    { reasonCode, explanation, forceOverrideIncomplete: forceOverride },
                    'Publish Corrected Revision',
                  )
                }
                className="px-3 py-1.5 bg-slate-900 text-white text-xs font-semibold cursor-pointer"
              >
                Publish Corrected Revision
              </button>
              <button
                type="button"
                onClick={() =>
                  void callAdminAction('/api/admin/results/delete-and-rebuild', {}, 'Delete & Rebuild From Archive')
                }
                className="px-3 py-1.5 border border-red-300 bg-red-50 text-red-800 text-xs font-medium cursor-pointer"
              >
                Delete Merit &amp; Rebuild (Scenario 18)
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white border border-slate-200 p-5">
        <h2 className="text-sm font-semibold text-slate-900 mb-3">Published &amp; Draft Revisions</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-slate-600">
                <th className="py-2 px-3">Rev #</th>
                <th className="py-2 px-3">Reason</th>
                <th className="py-2 px-3">Explanation</th>
                <th className="py-2 px-3">Checksum</th>
                <th className="py-2 px-3">Published At</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 font-mono">
              {revisions.map((r) => (
                <tr key={String(r.revision_number)}>
                  <td className="py-2 px-3 font-semibold">Rev {String(r.revision_number)}</td>
                  <td className="py-2 px-3">{String(r.reason_code)}</td>
                  <td className="py-2 px-3 font-sans">{String(r.explanation)}</td>
                  <td className="py-2 px-3 text-slate-500">{String(r.merit_checksum || '—')}</td>
                  <td className="py-2 px-3">{r.published_at ? String(r.published_at) : 'DRAFT'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export function AdminClockFaultsPage() {
  const { user, lastCorrelationId } = useAuth();
  const [clockInfo, setClockInfo] = useState<{ now: string; state: Record<string, unknown> } | null>(null);
  const [faults, setFaults] = useState<Record<string, unknown> | null>(null);
  const [notifStats, setNotifStats] = useState<Record<string, unknown> | null>(null);
  const [traceId, setTraceId] = useState(lastCorrelationId || '');
  const [traceEvents, setTraceEvents] = useState<Array<Record<string, unknown>>>([]);
  const [msg, setMsg] = useState<string | null>(null);

  const loadAll = async () => {
    const [clk, flt, ntf] = await Promise.all([
      apiFetch<{ now: string; state: Record<string, unknown> }>('/api/admin/clock'),
      apiFetch<Record<string, unknown>>('/sim/admin/faults'),
      apiFetch<Record<string, unknown>>('/api/admin/notifications/stats'),
    ]);
    setClockInfo(clk.data);
    setFaults(flt.data);
    setNotifStats(ntf.data);
  };

  useEffect(() => {
    void loadAll();
  }, []);

  const updateClock = async (body: Record<string, unknown>) => {
    const { data } = await apiFetch<{ now: string; state: Record<string, unknown> }>('/api/admin/clock', {
      method: 'PUT',
      body,
    });
    setClockInfo(data);
    setMsg(`SystemClock updated to ${data.now}`);
  };

  const toggleFault = async (key: string, val: unknown) => {
    const { data } = await apiFetch<Record<string, unknown>>('/sim/admin/faults', {
      method: 'PUT',
      body: { [key]: val },
    });
    setFaults(data);
  };

  const searchTrace = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!traceId.trim()) return;
    const { data } = await apiFetch<{ events: Array<Record<string, unknown>> }>(
      `/api/admin/results/trace/${encodeURIComponent(traceId.trim())}`,
    );
    setTraceEvents(data.events);
  };

  return (
    <div className="space-y-6">
      {msg && <div className="p-3 bg-blue-50 border border-blue-200 text-xs text-blue-900 font-mono">{msg}</div>}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-slate-200 p-5 space-y-3">
          <h1 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <Clock className="w-4 h-4 text-blue-700" />
            Deterministic SystemClock Control
          </h1>
          <div className="font-mono text-xs bg-slate-50 border border-slate-200 p-3">
            Now: <span className="font-semibold">{clockInfo?.now ?? '—'}</span>
          </div>
          {user?.role === 'ADMIN' && (
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => void updateClock({ advanceMs: 3600_000 })}
                className="px-3 py-1.5 bg-blue-700 text-white text-xs font-medium cursor-pointer"
              >
                Advance +1 Hour
              </button>
              <button
                type="button"
                onClick={() => void updateClock({ advanceMs: 86_400_000 })}
                className="px-3 py-1.5 bg-slate-900 text-white text-xs font-medium cursor-pointer"
              >
                Advance +24 Hours
              </button>
              <button
                type="button"
                onClick={() => void updateClock({ mode: 'REAL' })}
                className="px-3 py-1.5 border border-slate-300 text-xs font-medium hover:bg-slate-50 cursor-pointer"
              >
                Reset to Real Time
              </button>
            </div>
          )}
        </div>

        <div className="bg-white border border-slate-200 p-5 space-y-3">
          <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-amber-700" />
            Simulator Fault Injection Switches
          </h2>
          {faults ? (
            <div className="grid grid-cols-2 gap-2 text-xs">
              {[
                { key: 'paymentTimeout', label: 'Payment Gateway Timeout' },
                { key: 'paymentDuplicateCallback', label: 'Duplicate Payment Callback' },
                { key: 'paymentStatusMismatch', label: 'Payment Status Mismatch' },
                { key: 'departmentEndpointDown', label: 'Dept Webhook Outage (503)' },
              ].map((item) => (
                <button
                  key={item.key}
                  type="button"
                  disabled={user?.role !== 'ADMIN'}
                  onClick={() => void toggleFault(item.key, !faults[item.key])}
                  className={`p-2.5 border text-left disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer ${
                    faults[item.key] ? 'border-red-400 bg-red-50 text-red-900' : 'border-slate-200 bg-white text-slate-700'
                  }`}
                >
                  <div className="font-medium">{item.label}</div>
                  <div className="font-mono text-[11px] mt-0.5">{faults[item.key] ? 'ENABLED' : 'OFF'}</div>
                </button>
              ))}
              <button
                type="button"
                disabled={user?.role !== 'ADMIN'}
                onClick={() =>
                  void toggleFault('smsSilentDropRate', Number(faults.smsSilentDropRate ?? 0) >= 0.5 ? 0.02 : 1.0)
                }
                className={`col-span-2 p-2.5 border text-left disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer ${
                  Number(faults.smsSilentDropRate ?? 0) >= 0.5
                    ? 'border-amber-400 bg-amber-50 text-amber-900'
                    : 'border-slate-200 bg-white text-slate-700'
                }`}
              >
                <div className="font-medium">SMS Silent-Drop Simulation Rate (WhatsApp Fallback Trigger)</div>
                <div className="font-mono text-[11px] mt-0.5">
                  Current: {(Number(faults.smsSilentDropRate ?? 0) * 100).toFixed(0)}%{' '}
                  {user?.role === 'ADMIN' ? '— click to toggle 2% / 100%' : '(read-only)'}
                </div>
              </button>
            </div>
          ) : (
            <div className="text-xs text-slate-500">Loading fault state...</div>
          )}
        </div>
      </div>

      {/* Notification Operations */}
      <div className="bg-white border border-slate-200 p-5 space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold text-slate-900">Notification Delivery &amp; Receipt Fallback Controls</h2>
          {user?.role === 'ADMIN' && (
            <div className="flex gap-2">
              <button
                type="button"
                onClick={async () => {
                  const { data } = await apiFetch<Record<string, unknown>>('/api/admin/notifications/reconcile-receipts', {
                    method: 'POST',
                  });
                  setMsg(`Reconciled receipts: ${JSON.stringify(data)}`);
                  await loadAll();
                }}
                className="px-3 py-1.5 bg-blue-700 text-white text-xs font-medium cursor-pointer"
              >
                Reconcile SMS Silent Drops → WA Fallback
              </button>
              <button
                type="button"
                onClick={async () => {
                  const { data } = await apiFetch<Record<string, unknown>>('/api/admin/notifications/retry-dept-webhooks', {
                    method: 'POST',
                  });
                  setMsg(`Dept webhook retries: ${JSON.stringify(data)}`);
                  await loadAll();
                }}
                className="px-3 py-1.5 border border-slate-300 text-xs font-medium hover:bg-slate-50 cursor-pointer"
              >
                Retry Dept Webhooks
              </button>
            </div>
          )}
        </div>
        <div className="font-mono text-xs text-slate-700">
          {notifStats ? JSON.stringify(notifStats.channelStats) : 'Loading stats...'}
        </div>
      </div>

      {/* Correlation Trace Explorer */}
      <div className="bg-white border border-slate-200 p-5 space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <Search className="w-4 h-4 text-blue-700" />
            Correlation ID Event Archive Explorer
          </h2>
          <button
            type="button"
            onClick={() => void loadAll()}
            className="inline-flex items-center gap-1 px-2.5 py-1 border border-slate-300 text-xs cursor-pointer"
          >
            <RefreshCw className="w-3 h-3" /> Refresh
          </button>
        </div>

        <form onSubmit={searchTrace} className="flex gap-2">
          <input
            type="text"
            value={traceId}
            onChange={(e) => setTraceId(e.target.value)}
            placeholder="Enter x-correlation-id..."
            className="flex-1 border border-slate-300 px-3 py-1.5 text-xs font-mono"
          />
          <button
            type="submit"
            className="px-4 py-1.5 bg-slate-900 text-white text-xs font-medium cursor-pointer"
          >
            Trace Events
          </button>
        </form>

        {traceEvents.length > 0 && (
          <div className="divide-y divide-slate-200 border border-slate-200 text-xs font-mono">
            {traceEvents.map((ev) => (
              <div key={String(ev.event_id)} className="p-3">
                <div className="font-semibold text-slate-900">
                  seq #{String(ev.stream_seq)} · {String(ev.event_type)} ({String(ev.aggregate_type)}:{String(ev.aggregate_id)})
                </div>
                <div className="text-[11px] text-slate-500 mt-1">{JSON.stringify(ev.payload_json)}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
