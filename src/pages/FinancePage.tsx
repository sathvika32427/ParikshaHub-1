import { useEffect, useState } from 'react';
import { Landmark, RefreshCw } from 'lucide-react';
import { apiFetch, formatPaise } from '../lib/api';
import { StatusText } from '../components/AppShell';

export function FinancePage() {
  const [overview, setOverview] = useState<{
    summary: Record<string, unknown>;
    obligations: Array<Record<string, unknown>>;
    anomalies: Array<Record<string, unknown>>;
    refunds: Array<Record<string, unknown>>;
  } | null>(null);
  const [msg, setMsg] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const loadData = async () => {
    try {
      const { data } = await apiFetch<{
        summary: Record<string, unknown>;
        obligations: Array<Record<string, unknown>>;
        anomalies: Array<Record<string, unknown>>;
        refunds: Array<Record<string, unknown>>;
      }>('/api/payments/finance/overview');
      setOverview(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load finance ledger');
    }
  };

  useEffect(() => {
    void loadData();
  }, []);

  const reconcileAll = async () => {
    setMsg(null);
    const { data } = await apiFetch<{ reconciledCount: number }>('/api/payments/finance/reconcile-pending', {
      method: 'POST',
    });
    setMsg(`Reconciled ${data.reconciledCount} pending gateway attempts.`);
    await loadData();
  };

  const sum = overview?.summary ?? {};

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h1 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Landmark className="w-5 h-5 text-blue-700" />
              Finance Reconciliation, Waivers &amp; Refund Audit
            </h1>
            <p className="text-xs text-slate-600 mt-0.5">
              Isolated financial ledger from <span className="font-mono">app_payment_schema</span> enforcing zero double-capture and single objection refunds.
            </p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => void reconcileAll()}
              className="px-3.5 py-2 bg-blue-700 text-white text-xs font-semibold hover:bg-blue-800 cursor-pointer"
            >
              Reconcile Pending Timeouts
            </button>
            <button
              type="button"
              onClick={() => void loadData()}
              className="inline-flex items-center gap-1.5 px-3 py-2 border border-slate-300 text-xs font-medium hover:bg-slate-50 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Refresh
            </button>
          </div>
        </div>

        {msg && <div className="p-3 bg-emerald-50 border border-emerald-200 text-xs text-emerald-900">{msg}</div>}
        {error && <div className="p-3 bg-red-50 border border-red-200 text-xs text-red-800">{error}</div>}

        <div className="grid grid-cols-2 md:grid-cols-5 gap-px bg-slate-200 border border-slate-200">
          <div className="bg-white p-4">
            <div className="text-xs text-slate-500">Collected Fee Total</div>
            <div className="font-mono font-bold text-base text-emerald-700 mt-1 tabular-nums">
              {formatPaise(Number(sum.collected_paise ?? 0))}
            </div>
          </div>
          <div className="bg-white p-4">
            <div className="text-xs text-slate-500">Refunded Total</div>
            <div className="font-mono font-bold text-base text-slate-900 mt-1 tabular-nums">
              {formatPaise(Number(sum.refunded_paise ?? 0))}
            </div>
          </div>
          <div className="bg-white p-4">
            <div className="text-xs text-slate-500">Paid Obligations</div>
            <div className="font-mono font-bold text-base mt-1 tabular-nums">{String(sum.paid_count ?? 0)}</div>
          </div>
          <div className="bg-white p-4">
            <div className="text-xs text-slate-500">Waived Applications</div>
            <div className="font-mono font-bold text-base mt-1 tabular-nums">{String(sum.waived_count ?? 0)}</div>
          </div>
          <div className="bg-white p-4">
            <div className="text-xs text-slate-500">Pending Payment</div>
            <div className="font-mono font-bold text-base text-amber-700 mt-1 tabular-nums">
              {String(sum.pending_count ?? 0)}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-slate-200 p-5">
          <h2 className="text-sm font-semibold text-slate-900 mb-3">
            Gateway Timeouts &amp; Duplicate-Capture Anomalies
          </h2>
          <div className="divide-y divide-slate-200 text-xs font-mono">
            {(overview?.anomalies ?? []).map((a) => (
              <div key={String(a.id)} className="py-2 flex items-center justify-between">
                <span>
                  {String(a.gateway_order_id || a.id).slice(0, 14)} · {String(a.obligation_type)}
                </span>
                <StatusText
                  status={String(a.status)}
                  tone={a.status === 'LATE_CAPTURED_DUPLICATE' ? 'info' : 'warn'}
                />
              </div>
            ))}
            {(overview?.anomalies ?? []).length === 0 && (
              <div className="text-slate-500 py-4 font-sans">No anomalous payment attempts recorded.</div>
            )}
          </div>
        </div>

        <div className="bg-white border border-slate-200 p-5">
          <h2 className="text-sm font-semibold text-slate-900 mb-3">Refund Ledger (Idempotent)</h2>
          <div className="divide-y divide-slate-200 text-xs font-mono">
            {(overview?.refunds ?? []).map((r) => (
              <div key={String(r.id)} className="py-2 flex items-center justify-between">
                <span>
                  {String(r.gateway_refund_id || r.refund_idempotency_key)} · {formatPaise(Number(r.amount_paise))}
                </span>
                <StatusText status={String(r.status)} tone={r.status === 'COMPLETED' ? 'ok' : 'warn'} />
              </div>
            ))}
            {(overview?.refunds ?? []).length === 0 && (
              <div className="text-slate-500 py-4 font-sans">No refunds processed yet.</div>
            )}
          </div>
        </div>
      </div>

      <div className="bg-white border border-slate-200 p-5">
        <h2 className="text-sm font-semibold text-slate-900 mb-3">
          Fee Obligations Ledger ({overview?.obligations?.length ?? 0})
        </h2>
        {(overview?.obligations ?? []).length === 0 ? (
          <div className="text-xs text-slate-500">No fee obligations recorded yet.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-slate-600">
                  <th className="py-2 px-3">Applicant</th>
                  <th className="py-2 px-3">Type</th>
                  <th className="py-2 px-3">Reference</th>
                  <th className="py-2 px-3 text-right">Amount</th>
                  <th className="py-2 px-3">Settled Attempt</th>
                  <th className="py-2 px-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {(overview?.obligations ?? []).map((ob) => (
                  <tr key={String(ob.id)}>
                    <td className="py-2 px-3">
                      <div className="font-medium text-slate-900">{String(ob.full_name)}</div>
                      <div className="font-mono text-[11px] text-slate-500">{String(ob.email)}</div>
                    </td>
                    <td className="py-2 px-3 font-mono">{String(ob.obligation_type)}</td>
                    <td className="py-2 px-3 font-mono text-[11px]">{String(ob.reference_id)}</td>
                    <td className="py-2 px-3 font-mono text-right tabular-nums">
                      {formatPaise(Number(ob.amount_paise))}
                    </td>
                    <td className="py-2 px-3 font-mono text-[11px] text-slate-600">
                      {ob.settled_attempt_id ? `${String(ob.settled_attempt_id).slice(0, 10)}…` : '—'}
                    </td>
                    <td className="py-2 px-3">
                      <StatusText
                        status={String(ob.status)}
                        tone={
                          ob.status === 'PAID' || ob.status === 'WAIVED'
                            ? 'ok'
                            : ob.status === 'REFUNDED'
                              ? 'info'
                              : 'warn'
                        }
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
