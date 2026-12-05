import { useEffect, useState } from 'react';
import { Building2, RefreshCw } from 'lucide-react';
import { apiFetch } from '../lib/api';
import { StatusText } from '../components/AppShell';
import { useAuth } from '../context/AuthContext';

const DEPARTMENTS = ['DEPT_REVENUE', 'DEPT_HOME', 'DEPT_HEALTH', 'DEPT_FINANCE', 'DEPT_EDUCATION'];

export function DepartmentPage() {
  const { user } = useAuth();
  const [selectedDept, setSelectedDept] = useState(user?.departmentId || 'DEPT_REVENUE');
  const [selectionData, setSelectionData] = useState<{
    department: Record<string, unknown> | null;
    activeRevision: number;
    selections: Array<Record<string, unknown>>;
  } | null>(null);
  const [deliveries, setDeliveries] = useState<Array<Record<string, unknown>>>([]);
  const [error, setError] = useState<string | null>(null);

  const loadData = async (deptId: string) => {
    setError(null);
    try {
      const [sel, del] = await Promise.all([
        apiFetch<{
          department: Record<string, unknown> | null;
          activeRevision: number;
          selections: Array<Record<string, unknown>>;
        }>(`/api/departments/${deptId}/selections`),
        apiFetch<{ deliveries: Array<Record<string, unknown>> }>(`/sim/department/${deptId}/deliveries`),
      ]);
      setSelectionData(sel.data);
      setDeliveries(del.data.deliveries);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load department selections');
    }
  };

  useEffect(() => {
    const target = user?.role === 'DEPARTMENT' && user.departmentId ? user.departmentId : selectedDept;
    setSelectedDept(target);
    void loadData(target);
  }, [selectedDept, user?.departmentId, user?.role]);

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h1 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Building2 className="w-5 h-5 text-blue-700" />
              Department Selected Candidates &amp; HMAC Webhook Deliveries
            </h1>
            <p className="text-xs text-slate-600 mt-0.5">
              Displays current active selected candidates, <span className="font-mono">WITHDRAWN_REVISION</span> diffs, and signed webhook deliveries.
            </p>
          </div>
          <div className="flex items-center gap-2">
            {user?.role === 'ADMIN' && (
              <select
                value={selectedDept}
                onChange={(e) => setSelectedDept(e.target.value)}
                className="border border-slate-300 px-3 py-1.5 text-xs font-mono bg-white"
              >
                {DEPARTMENTS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            )}
            <button
              type="button"
              onClick={() => void loadData(selectedDept)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-slate-300 text-xs font-medium hover:bg-slate-50 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Refresh
            </button>
          </div>
        </div>

        {error && <div className="p-3 bg-red-50 border border-red-200 text-xs text-red-800">{error}</div>}

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-slate-200 border border-slate-200 text-xs">
          <div className="bg-white p-4">
            <div className="text-slate-500">Department</div>
            <div className="font-semibold text-slate-900 mt-1">
              {String(selectionData?.department?.department_name ?? selectedDept)}
            </div>
          </div>
          <div className="bg-white p-4">
            <div className="text-slate-500">Post Quota / Published Rev</div>
            <div className="font-mono font-semibold mt-1 tabular-nums">
              {String(selectionData?.department?.quota_count ?? 10)} Posts · Rev{' '}
              {selectionData?.activeRevision ?? 0}
            </div>
          </div>
          <div className="bg-white p-4">
            <div className="text-slate-500">Signed Webhooks Received</div>
            <div className="font-mono font-bold text-emerald-700 mt-1 tabular-nums">{deliveries.length}</div>
          </div>
        </div>
      </div>

      <div className="bg-white border border-slate-200 p-5">
        <h2 className="text-sm font-semibold text-slate-900 mb-3">Selected &amp; Withdrawn Candidates</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-slate-600">
                <th className="py-2 px-3">Rank</th>
                <th className="py-2 px-3">Candidate Name</th>
                <th className="py-2 px-3">Applicant ID</th>
                <th className="py-2 px-3 text-right">Normalised Score</th>
                <th className="py-2 px-3">Selection Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {(selectionData?.selections ?? []).map((s) => (
                <tr key={`${String(s.applicant_id)}-${String(s.status)}`}>
                  <td className="py-2 px-3 font-mono font-semibold">#{String(s.rank)}</td>
                  <td className="py-2 px-3">{String(s.full_name || 'Candidate')}</td>
                  <td className="py-2 px-3 font-mono text-slate-500">{String(s.applicant_id)}</td>
                  <td className="py-2 px-3 text-right font-mono tabular-nums">
                    {s.normalised_score !== null ? Number(s.normalised_score).toFixed(2) : '—'}
                  </td>
                  <td className="py-2 px-3">
                    <StatusText
                      status={String(s.status)}
                      tone={s.status === 'SELECTED' ? 'ok' : 'error'}
                    />
                  </td>
                </tr>
              ))}
              {(selectionData?.selections ?? []).length === 0 && (
                <tr>
                  <td colSpan={5} className="py-6 text-center text-slate-500">
                    No published selections yet for {selectedDept}.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-white border border-slate-200 p-5">
        <h2 className="text-sm font-semibold text-slate-900 mb-3">
          Receiver Simulator: Verified HMAC Webhook Payloads
        </h2>
        <div className="divide-y divide-slate-200 text-xs font-mono">
          {deliveries.map((d, idx) => (
            <div key={idx} className="py-2.5 space-y-1">
              <div className="flex items-center justify-between">
                <span>Received {new Date(String(d.receivedAt)).toLocaleString()}</span>
                <StatusText
                  status={d.signatureValid ? 'HMAC_SIGNATURE_VALID' : 'SIGNATURE_INVALID'}
                  tone={d.signatureValid ? 'ok' : 'error'}
                />
              </div>
              <div className="text-[11px] text-slate-600 break-all">{JSON.stringify(d.body)}</div>
            </div>
          ))}
          {deliveries.length === 0 && (
            <div className="text-slate-500 py-4 font-sans">No webhook deliveries recorded for {selectedDept} yet.</div>
          )}
        </div>
      </div>
    </div>
  );
}
