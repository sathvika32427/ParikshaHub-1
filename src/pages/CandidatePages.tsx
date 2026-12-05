import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Award,
  CheckCircle2,
  Copy,
  CreditCard,
  Download,
  FileCheck2,
  FileText,
  MessageSquareWarning,
  RefreshCw,
  Upload,
} from 'lucide-react';
import { apiFetch, apiFetchBlob, formatPaise } from '../lib/api';
import { StatusText } from '../components/AppShell';
import { useAuth } from '../context/AuthContext';

const DEPARTMENTS = [
  'DEPT_REVENUE',
  'DEPT_HOME',
  'DEPT_HEALTH',
  'DEPT_FINANCE',
  'DEPT_EDUCATION',
];

// Minimal 1x1 PNG base64 valid image helper for fast testing without local file dependency
const SAMPLE_PHOTO_BASE64 =
  'iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAFElEQVR42mNk+M9Qz0AEYBxVSF+FAP5FDvcfRYWgAAAAAElFTkSuQmCC';

export function CandidateApplyPage() {
  const { setLastCorrelationId } = useAuth();
  const [districts, setDistricts] = useState<string[]>([]);
  const [application, setApplication] = useState<Record<string, unknown> | null>(null);
  const [obligations, setObligations] = useState<Array<Record<string, unknown>>>([]);
  const [pref1, setPref1] = useState('D01-ANANTAPUR');
  const [pref2, setPref2] = useState('D02-CHITTOOR');
  const [pref3, setPref3] = useState('D03-GUNTUR');
  const [needsGroundFloor, setNeedsGroundFloor] = useState(false);
  const [needsScribe, setNeedsScribe] = useState(false);
  const [feeWaiverEligible, setFeeWaiverEligible] = useState(false);
  const [deptPrefs, setDeptPrefs] = useState<string[]>([...DEPARTMENTS]);
  const [photoBase64, setPhotoBase64] = useState<string>(SAMPLE_PHOTO_BASE64);
  const [photoType, setPhotoType] = useState('image/png');
  const [storedPhotoUrl, setStoredPhotoUrl] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const loadData = async () => {
    try {
      const [dRes, aRes] = await Promise.all([
        apiFetch<{ districts: string[] }>('/api/applications/districts'),
        apiFetch<{ application: Record<string, unknown> | null; obligations: Array<Record<string, unknown>> }>(
          '/api/applications/me',
        ),
      ]);
      setDistricts(dRes.data.districts);
      setApplication(aRes.data.application);
      setObligations(aRes.data.obligations);
      if (aRes.data.application) {
        setPref1(String(aRes.data.application.pref_district_1));
        setPref2(String(aRes.data.application.pref_district_2));
        setPref3(String(aRes.data.application.pref_district_3));
        setNeedsGroundFloor(Boolean(aRes.data.application.needs_ground_floor));
        setNeedsScribe(Boolean(aRes.data.application.needs_scribe));
        setFeeWaiverEligible(Boolean(aRes.data.application.fee_waiver_eligible));
        if (aRes.data.application.photo_object_key) {
          try {
            const { blob } = await apiFetchBlob('/api/applications/me/photo');
            const nextUrl = URL.createObjectURL(blob);
            setStoredPhotoUrl((prev) => {
              if (prev) URL.revokeObjectURL(prev);
              return nextUrl;
            });
          } catch {
            // Photo preview optional if MinIO object was pruned
          }
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load application data');
    }
  };

  useEffect(() => {
    void loadData();
    return () => {
      setStoredPhotoUrl((prev) => {
        if (prev) URL.revokeObjectURL(prev);
        return null;
      });
    };
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPhotoType(file.type || 'image/jpeg');
    const reader = new FileReader();
    reader.onload = () => {
      const raw = String(reader.result || '');
      const idx = raw.indexOf(',');
      setPhotoBase64(idx >= 0 ? raw.slice(idx + 1) : raw);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setMessage(null);
    setError(null);
    try {
      const { data, correlationId } = await apiFetch<{ application: Record<string, unknown> }>(
        '/api/applications',
        {
          method: 'POST',
          body: {
            prefDistrict1: pref1,
            prefDistrict2: pref2,
            prefDistrict3: pref3,
            needsGroundFloor,
            needsScribe,
            feeWaiverEligible,
            deptPreferences: deptPrefs,
            photoBase64,
            photoContentType: photoType,
          },
        },
      );
      if (correlationId) setLastCorrelationId(correlationId);
      setApplication(data.application);
      setMessage(
        feeWaiverEligible
          ? 'Application submitted with Full Fee Waiver. Candidate is immediately eligible for centre allocation.'
          : 'Application submitted. Complete the ₹500 examination fee on the Payments page to become allocation-eligible.',
      );
      await loadData();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Submission failed');
    } finally {
      setBusy(false);
    }
  };

  const handlePhotoUpdate = async () => {
    setBusy(true);
    setMessage(null);
    setError(null);
    try {
      const { correlationId } = await apiFetch('/api/applications/me/photo', {
        method: 'PUT',
        body: { photoBase64, photoContentType: photoType },
      });
      if (correlationId) setLastCorrelationId(correlationId);
      setMessage('Photo updated in MinIO and Priority-1 admit card regeneration event emitted.');
      await loadData();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Photo update failed');
    } finally {
      setBusy(false);
    }
  };

  const eligibilityLabel = application
    ? String(application.eligibility_status || (application.fee_waiver_eligible ? 'ELIGIBLE' : 'PAYMENT_PENDING'))
    : null;

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h1 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <FileText className="w-5 h-5 text-blue-700" />
              SSRB-2026 Examination Application
            </h1>
            <p className="text-xs text-slate-600 mt-0.5">
              Select 3 distinct district preferences, accessibility accommodations, department ranking, and candidate photograph.
            </p>
          </div>
          {eligibilityLabel && (
            <div className="flex items-center gap-3">
              <StatusText
                status={eligibilityLabel}
                tone={eligibilityLabel === 'ELIGIBLE' ? 'ok' : 'warn'}
              />
              {application?.fee_status ? (
                <span className="font-mono text-xs text-slate-500">
                  Fee: {String(application.fee_status)}
                </span>
              ) : null}
            </div>
          )}
        </div>

        {message && (
          <div className="mt-4 p-3 bg-emerald-50 border border-emerald-200 text-xs text-emerald-900">
            {message}
          </div>
        )}
        {error && (
          <div className="mt-4 p-3 bg-red-50 border border-red-200 text-xs text-red-800">{error}</div>
        )}

        <form onSubmit={handleSubmit} className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">District Preference 1</label>
            <select
              value={pref1}
              onChange={(e) => setPref1(e.target.value)}
              className="w-full border border-slate-300 px-3 py-2 text-xs font-mono bg-white"
            >
              {districts.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">District Preference 2</label>
            <select
              value={pref2}
              onChange={(e) => setPref2(e.target.value)}
              className="w-full border border-slate-300 px-3 py-2 text-xs font-mono bg-white"
            >
              {districts.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">District Preference 3</label>
            <select
              value={pref3}
              onChange={(e) => setPref3(e.target.value)}
              className="w-full border border-slate-300 px-3 py-2 text-xs font-mono bg-white"
            >
              {districts.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-3 grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
            <label className="flex items-center gap-2 border border-slate-200 p-3 text-xs cursor-pointer hover:bg-slate-50">
              <input
                type="checkbox"
                checked={needsGroundFloor}
                onChange={(e) => setNeedsGroundFloor(e.target.checked)}
              />
              <span>Require Ground Floor Room (Pass 1)</span>
            </label>
            <label className="flex items-center gap-2 border border-slate-200 p-3 text-xs cursor-pointer hover:bg-slate-50">
              <input
                type="checkbox"
                checked={needsScribe}
                onChange={(e) => setNeedsScribe(e.target.checked)}
              />
              <span>Require Exam Scribe Accommodation</span>
            </label>
            <label className="flex items-center gap-2 border border-slate-200 p-3 text-xs cursor-pointer hover:bg-slate-50">
              <input
                type="checkbox"
                checked={feeWaiverEligible}
                onChange={(e) => setFeeWaiverEligible(e.target.checked)}
              />
              <span>Eligible for Full ₹500 Fee Waiver</span>
            </label>
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-medium text-slate-700 mb-1">
              Department Allocation Preference Order
            </label>
            <input
              type="text"
              value={deptPrefs.join(', ')}
              onChange={(e) =>
                setDeptPrefs(
                  e.target.value
                    .split(',')
                    .map((s) => s.trim())
                    .filter(Boolean),
                )
              }
              className="w-full border border-slate-300 px-3 py-2 text-xs font-mono"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              Candidate Photograph (PNG/JPEG → MinIO)
            </label>
            <div className="flex items-center gap-3">
              <input
                type="file"
                accept="image/png,image/jpeg"
                onChange={handleFileChange}
                className="w-full border border-slate-300 px-2.5 py-1.5 text-xs bg-white"
              />
              {storedPhotoUrl && (
                <img
                  src={storedPhotoUrl}
                  alt="Stored candidate photograph"
                  className="w-10 h-10 object-cover border border-slate-300 shrink-0 bg-slate-100"
                />
              )}
            </div>
            {application?.photo_object_key ? (
              <div className="mt-1 font-mono text-[10px] text-slate-500 truncate">
                MinIO key: {String(application.photo_object_key)}
              </div>
            ) : null}
          </div>

          <div className="md:col-span-3 flex flex-wrap items-center gap-3 pt-2">
            <button
              type="submit"
              disabled={busy}
              className="px-4 py-2 bg-blue-700 text-white text-xs font-semibold hover:bg-blue-800 disabled:opacity-50 cursor-pointer"
            >
              {busy ? 'Saving...' : application ? 'Update / Resubmit Application' : 'Submit Application'}
            </button>
            {application && (
              <button
                type="button"
                disabled={busy}
                onClick={() => void handlePhotoUpdate()}
                className="inline-flex items-center gap-1.5 px-4 py-2 border border-slate-300 bg-white text-slate-800 text-xs font-medium hover:bg-slate-50 cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5" />
                Update Photo Only (Priority-1 Reissue)
              </button>
            )}
            <Link
              to="/candidate/payments"
              className="px-4 py-2 border border-slate-300 bg-white text-blue-700 text-xs font-medium hover:bg-slate-50"
            >
              Go to Fee Payments →
            </Link>
          </div>
        </form>
      </div>

      {obligations.length > 0 && (
        <div className="bg-white border border-slate-200 p-5">
          <h2 className="text-sm font-semibold text-slate-900 mb-3">Application Fee Obligations</h2>
          <div className="divide-y divide-slate-200 text-xs">
            {obligations.map((ob) => (
              <div key={String(ob.id)} className="py-2.5 flex items-center justify-between">
                <div className="font-mono">
                  {String(ob.obligation_type)} · {formatPaise(Number(ob.amount_paise))}
                </div>
                <StatusText
                  status={String(ob.status)}
                  tone={ob.status === 'PAID' || ob.status === 'WAIVED' ? 'ok' : 'warn'}
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export function CandidatePaymentsPage() {
  const { setLastCorrelationId } = useAuth();
  const [obligations, setObligations] = useState<Array<Record<string, unknown>>>([]);
  const [idemKey, setIdemKey] = useState(() => `pay_${Date.now()}`);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const loadObligations = async () => {
    try {
      const { data } = await apiFetch<{ obligations: Array<Record<string, unknown>> }>(
        '/api/payments/obligations',
      );
      setObligations(data.obligations);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load obligations');
    }
  };

  useEffect(() => {
    void loadObligations();
  }, []);

  const initiateAndSettle = async (
    obligationId: string,
    options: { simulateTimeout?: boolean; simulateDuplicate?: boolean; reuseKey?: boolean } = {},
  ) => {
    setBusy(true);
    setStatusMsg(null);
    setError(null);
    const keyToUse = options.reuseKey ? idemKey : `pay_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
    if (!options.reuseKey) setIdemKey(keyToUse);

    try {
      const { data: initData, correlationId } = await apiFetch<{
        deduplicated: boolean;
        attempt: { id: string; gateway_order_id: string | null; status?: string };
      }>('/api/payments/initiate', {
        method: 'POST',
        body: { obligationId, idempotencyKey: keyToUse },
      });
      if (correlationId) setLastCorrelationId(correlationId);

      if (initData.deduplicated) {
        setStatusMsg(
          `Idempotency key "${keyToUse}" deduplicated — reused existing attempt ${initData.attempt.id.slice(0, 10)}… (${initData.attempt.status ?? 'INITIATED'}) with zero duplicate charge.`,
        );
        await loadObligations();
        return;
      }

      if (!initData.attempt.gateway_order_id) {
        setStatusMsg(
          `Attempt ${initData.attempt.id.slice(0, 10)}… created, but gateway order was unavailable. Click Reconcile or Retry Same Key.`,
        );
        await loadObligations();
        return;
      }

      // Call simulated Payment Gateway complete endpoint through API Gateway
      try {
        await apiFetch(`/sim/payment/orders/${initData.attempt.gateway_order_id}/complete`, {
          method: 'POST',
          body: {
            outcome: 'CAPTURED',
            simulateTimeout: Boolean(options.simulateTimeout),
            simulateDuplicate: Boolean(options.simulateDuplicate),
          },
        });
        setStatusMsg(
          `Order ${initData.attempt.gateway_order_id} completed${
            options.simulateDuplicate ? ' with duplicate callback test' : ''
          }. Ledger updated.`,
        );
      } catch (simErr) {
        setStatusMsg(
          `Gateway returned ${simErr instanceof Error ? simErr.message : 'timeout'}. Click Reconcile Attempt to recover status via gateway poll.`,
        );
      }
      await loadObligations();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Payment initiation error');
    } finally {
      setBusy(false);
    }
  };

  const reconcileAttempt = async (attemptId: string) => {
    setBusy(true);
    setError(null);
    try {
      const { data } = await apiFetch<{ status: string; reconciled: boolean }>(
        `/api/payments/reconcile/${attemptId}`,
        { method: 'POST' },
      );
      setStatusMsg(`Reconcile result: status=${data.status}, recovered=${String(data.reconciled)}`);
      await loadObligations();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Reconciliation failed');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 p-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h1 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-blue-700" />
              Candidate Fee Payments &amp; Idempotency Console
            </h1>
            <p className="text-xs text-slate-600 mt-0.5">
              Demonstrates Invariant 1 (double-charge/double-refund safety), fee waivers, gateway timeouts, and duplicate callbacks.
            </p>
          </div>
          <button
            type="button"
            onClick={() => void loadObligations()}
            className="px-3 py-1.5 border border-slate-300 text-xs font-medium hover:bg-slate-50 cursor-pointer"
          >
            Refresh Ledger
          </button>
        </div>

        <div className="mt-4 flex items-center gap-2 text-xs">
          <span className="text-slate-500">Current Idempotency Key:</span>
          <input
            type="text"
            value={idemKey}
            onChange={(e) => setIdemKey(e.target.value)}
            className="border border-slate-300 px-2.5 py-1 font-mono text-xs w-64"
          />
        </div>

        {statusMsg && (
          <div className="mt-4 p-3 bg-blue-50 border border-blue-200 text-xs text-blue-900">{statusMsg}</div>
        )}
        {error && (
          <div className="mt-4 p-3 bg-red-50 border border-red-200 text-xs text-red-800">{error}</div>
        )}
      </div>

      {obligations.length === 0 ? (
        <div className="bg-white border border-slate-200 p-8 text-center text-xs text-slate-500">
          No fee obligations found. Submit an application first.
        </div>
      ) : (
        <div className="space-y-4">
          {obligations.map((ob) => {
            const attempts = Array.isArray(ob.attempts) ? (ob.attempts as Array<Record<string, unknown>>) : [];
            const refund = ob.refund as Record<string, unknown> | null;
            return (
              <div key={String(ob.id)} className="bg-white border border-slate-200 p-5 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                  <div>
                    <div className="text-sm font-semibold text-slate-900">
                      {String(ob.obligation_type)} —{' '}
                      <span className="font-mono tabular-nums">{formatPaise(Number(ob.amount_paise))}</span>
                    </div>
                    <div className="font-mono text-[11px] text-slate-500">
                      Obligation {String(ob.id)} · Ref {String(ob.reference_id)}
                    </div>
                  </div>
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
                </div>

                {ob.status === 'PENDING' && (
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => void initiateAndSettle(String(ob.id))}
                      className="px-3.5 py-1.5 bg-blue-700 text-white text-xs font-semibold hover:bg-blue-800 disabled:opacity-50 cursor-pointer"
                    >
                      Pay Now (Normal Gateway)
                    </button>
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => void initiateAndSettle(String(ob.id), { reuseKey: true })}
                      className="px-3.5 py-1.5 border border-blue-300 bg-blue-50 text-blue-900 text-xs font-medium hover:bg-blue-100 cursor-pointer"
                    >
                      Retry Same Idempotency Key
                    </button>
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() =>
                        void initiateAndSettle(String(ob.id), { simulateTimeout: true, simulateDuplicate: false })
                      }
                      className="px-3.5 py-1.5 border border-amber-400 bg-amber-50 text-amber-900 text-xs font-medium hover:bg-amber-100 cursor-pointer"
                    >
                      Simulate Gateway Timeout (504)
                    </button>
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() =>
                        void initiateAndSettle(String(ob.id), { simulateTimeout: false, simulateDuplicate: true })
                      }
                      className="px-3.5 py-1.5 border border-slate-300 bg-white text-slate-800 text-xs font-medium hover:bg-slate-50 cursor-pointer"
                    >
                      Test Duplicate Callback Storm
                    </button>
                  </div>
                )}

                {attempts.length > 0 && (
                  <div className="overflow-x-auto border border-slate-200">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="bg-slate-50 border-b border-slate-200 text-slate-600">
                          <th className="py-2 px-3">Attempt ID</th>
                          <th className="py-2 px-3">Order</th>
                          <th className="py-2 px-3">Idempotency Key</th>
                          <th className="py-2 px-3">Status</th>
                          <th className="py-2 px-3 text-right">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200 font-mono">
                        {attempts.map((a) => (
                          <tr key={String(a.id)}>
                            <td className="py-2 px-3">{String(a.id).slice(0, 10)}…</td>
                            <td className="py-2 px-3">{String(a.gateway_order_id || '—')}</td>
                            <td className="py-2 px-3">{String(a.idempotency_key)}</td>
                            <td className="py-2 px-3">{String(a.status)}</td>
                            <td className="py-2 px-3 text-right">
                              {['INITIATED', 'PENDING_RECONCILE'].includes(String(a.status)) && (
                                <button
                                  type="button"
                                  onClick={() => void reconcileAttempt(String(a.id))}
                                  className="px-2 py-1 bg-slate-900 text-white text-[11px] cursor-pointer"
                                >
                                  Reconcile
                                </button>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {refund && (
                  <div className="p-3 bg-emerald-50 border border-emerald-200 text-xs font-mono text-emerald-900">
                    Refund {String(refund.status)} · {formatPaise(Number(refund.amount_paise))} · Gateway Ref{' '}
                    {String(refund.gateway_refund_id || '—')}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function CandidateAdmitCardPage() {
  const [allocData, setAllocData] = useState<{ seatAssignment: Record<string, unknown> | null } | null>(null);
  const [cardData, setCardData] = useState<{
    status: string;
    admitCard: Record<string, unknown> | null;
    qrToken: string | null;
  } | null>(null);
  const [notifications, setNotifications] = useState<Array<Record<string, unknown>>>([]);
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadAll = async () => {
    setError(null);
    try {
      const [al, cd, nt] = await Promise.all([
        apiFetch<{ seatAssignment: Record<string, unknown> | null }>('/api/allocations/me'),
        apiFetch<{ status: string; admitCard: Record<string, unknown> | null; qrToken: string | null }>(
          '/api/admit-cards/me',
        ),
        apiFetch<{ notifications: Array<Record<string, unknown>> }>('/api/notifications/me'),
      ]);
      setAllocData(al.data);
      setCardData(cd.data);
      setNotifications(nt.data.notifications);
      try {
        const { blob } = await apiFetchBlob('/api/applications/me/photo');
        const nextUrl = URL.createObjectURL(blob);
        setPhotoUrl((prev) => {
          if (prev) URL.revokeObjectURL(prev);
          return nextUrl;
        });
      } catch {
        // Optional if no photo uploaded yet
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load admit card & notifications');
    }
  };

  useEffect(() => {
    void loadAll();
    return () => {
      setPhotoUrl((prev) => {
        if (prev) URL.revokeObjectURL(prev);
        return null;
      });
    };
  }, []);

  const downloadPdf = async () => {
    try {
      const { blob } = await apiFetchBlob('/api/admit-cards/me/pdf');
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `parikshahub-admit-card.pdf`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'PDF download failed');
    }
  };

  const copyQr = async () => {
    if (!cardData?.qrToken) return;
    await navigator.clipboard.writeText(cardData.qrToken);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h1 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <FileCheck2 className="w-5 h-5 text-blue-700" />
              Examination Centre Allocation &amp; Admit Card
            </h1>
            <p className="text-xs text-slate-600 mt-0.5">
              Generated asynchronously into private MinIO storage with versioned HMAC QR tokens.
            </p>
          </div>
          <button
            type="button"
            onClick={() => void loadAll()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-slate-300 text-xs font-medium hover:bg-slate-50 cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Refresh Status
          </button>
        </div>

        {error && <div className="p-3 bg-red-50 border border-red-200 text-xs text-red-800">{error}</div>}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          <div className="border border-slate-200 p-4 flex items-start justify-between gap-4">
            <div className="space-y-2">
              <div className="text-xs font-semibold text-slate-500 uppercase">Active Seat Assignment</div>
              {allocData?.seatAssignment ? (
                <div className="space-y-1.5 text-xs">
                  <div className="text-sm font-bold text-slate-900">
                    {String(allocData.seatAssignment.centre_code)} — {String(allocData.seatAssignment.centre_name)}
                  </div>
                  <div className="font-mono text-slate-700">
                    District: {String(allocData.seatAssignment.district_code)} · Shift{' '}
                    {String(allocData.seatAssignment.shift_id)}
                  </div>
                  <div className="font-mono font-semibold text-blue-700">
                    Seat #{String(allocData.seatAssignment.seat_number)} ·{' '}
                    {allocData.seatAssignment.is_ground_floor ? 'Ground Floor' : 'Standard Floor'}
                    {allocData.seatAssignment.has_scribe ? ' + Scribe Assigned' : ''}
                  </div>
                </div>
              ) : (
                <div className="text-xs text-slate-500">Not placed in an active seat yet.</div>
              )}
            </div>
            {photoUrl && (
              <img
                src={photoUrl}
                alt="Candidate photo"
                className="w-16 h-16 object-cover border border-slate-300 shrink-0 bg-slate-100"
              />
            )}
          </div>

          <div className="border border-slate-200 p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-500 uppercase">Admit Card Artifact</span>
              <StatusText
                status={cardData?.status ?? 'LOADING'}
                tone={cardData?.status === 'READY' ? 'ok' : cardData?.status === 'REVOKED' ? 'error' : 'warn'}
              />
            </div>

            {cardData?.status === 'READY' && (
              <div className="space-y-2">
                <div className="text-xs font-mono text-slate-600">
                  Active Version: v{String(cardData.admitCard?.active_version ?? 1)}
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => void downloadPdf()}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-blue-700 text-white text-xs font-semibold hover:bg-blue-800 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Download Admit Card PDF
                  </button>
                  {cardData.qrToken && (
                    <button
                      type="button"
                      onClick={() => void copyQr()}
                      className="inline-flex items-center gap-1.5 px-3 py-2 border border-slate-300 text-xs font-medium hover:bg-slate-50 cursor-pointer"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      {copied ? 'Copied Token' : 'Copy QR Token'}
                    </button>
                  )}
                </div>
                {cardData.qrToken && (
                  <div className="p-2 bg-slate-50 border border-slate-200 font-mono text-[11px] break-all text-slate-700">
                    {cardData.qrToken}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Candidate Notification Inbox */}
      <div className="bg-white border border-slate-200 p-6">
        <h2 className="text-sm font-semibold text-slate-900 mb-3">
          Candidate Notification Dispatch Log (SMS + WhatsApp Fallback)
        </h2>
        {notifications.length === 0 ? (
          <div className="text-xs text-slate-500">No notifications dispatched for this candidate yet.</div>
        ) : (
          <div className="divide-y divide-slate-200 text-xs">
            {notifications.map((n) => {
              const dispatches = Array.isArray(n.dispatches) ? (n.dispatches as Array<Record<string, unknown>>) : [];
              const payload = (n.payload_json && typeof n.payload_json === 'object' ? n.payload_json : {}) as Record<string, unknown>;
              const notifTitle = String(n.notification_type ?? n.event_type ?? 'NOTIFICATION');
              const summaryParts: string[] = [];
              if (payload.centreCode) summaryParts.push(`Centre ${String(payload.centreCode)}`);
              if (payload.shiftId) summaryParts.push(`Shift ${String(payload.shiftId)}`);
              if (payload.seatNumber) summaryParts.push(`Seat #${String(payload.seatNumber)}`);
              if (payload.versionNo) summaryParts.push(`Admit Card v${String(payload.versionNo)}`);
              if (payload.revisionNumber) summaryParts.push(`Merit Rev ${String(payload.revisionNumber)}`);
              if (payload.rank) summaryParts.push(`Rank #${String(payload.rank)}`);
              if (payload.normalisedScore !== undefined) summaryParts.push(`Score ${Number(payload.normalisedScore).toFixed(2)}`);
              const summaryText =
                n.message_text
                  ? String(n.message_text)
                  : summaryParts.length > 0
                    ? summaryParts.join(' · ')
                    : JSON.stringify(payload);
              return (
                <div key={String(n.id)} className="py-3 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-mono font-semibold text-slate-900">{notifTitle}</span>
                    <StatusText
                      status={String(n.status)}
                      tone={
                        n.status === 'DELIVERED_AT_LEAST_ONCE' || n.status === 'DELIVERED'
                          ? 'ok'
                          : n.status === 'EXHAUSTED' || n.status === 'FAILED'
                            ? 'error'
                            : 'info'
                      }
                    />
                  </div>
                  <div className="text-slate-600">{summaryText}</div>
                  {dispatches.length > 0 && (
                    <div className="font-mono text-[11px] text-slate-500">
                      Channels:{' '}
                      {dispatches
                        .map((d) => `${String(d.channel)}:${String(d.status)}`)
                        .join(' | ')}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export function CandidateObjectionsPage() {
  const [answerKeys, setAnswerKeys] = useState<Array<Record<string, unknown>>>([]);
  const [objections, setObjections] = useState<Array<Record<string, unknown>>>([]);
  const [keyVersionId, setKeyVersionId] = useState('');
  const [shiftId, setShiftId] = useState(1);
  const [questionNo, setQuestionNo] = useState(5);
  const [rationale, setRationale] = useState('');
  const [payImmediately, setPayImmediately] = useState(true);
  const [msg, setMsg] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const loadData = async () => {
    try {
      const [ak, ob] = await Promise.all([
        apiFetch<{ answerKeys: Array<Record<string, unknown>> }>('/api/expert/answer-keys'),
        apiFetch<{ objections: Array<Record<string, unknown>> }>('/api/objections'),
      ]);
      setAnswerKeys(ak.data.answerKeys);
      setObjections(ob.data.objections);
      if (ak.data.answerKeys.length > 0 && !keyVersionId) {
        setKeyVersionId(String(ak.data.answerKeys[0].id));
        setShiftId(Number(ak.data.answerKeys[0].shift_id));
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load answer keys/objections');
    }
  };

  useEffect(() => {
    void loadData();
  }, []);

  const submitObjection = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!keyVersionId) {
      setError('No answer key version available to challenge yet.');
      return;
    }
    setBusy(true);
    setMsg(null);
    setError(null);
    try {
      const { data: obRes } = await apiFetch<{ objection: { id: string } }>('/api/objections', {
        method: 'POST',
        body: {
          shiftId,
          questionNo,
          keyVersionId,
          rationale,
          paymentStatus: payImmediately ? 'PAID' : 'PENDING_PAY',
        },
      });
      const { data: oblRes } = await apiFetch<{ obligation: { id: string } }>('/api/payments/objection-fee', {
        method: 'POST',
        body: { referenceId: obRes.objection.id },
      });
      if (payImmediately) {
        const { data: initRes } = await apiFetch<{ attempt: { gateway_order_id: string } }>(
          '/api/payments/initiate',
          {
            method: 'POST',
            body: { obligationId: oblRes.obligation.id, idempotencyKey: `objpay_${obRes.objection.id}` },
          },
        );
        await apiFetch(`/sim/payment/orders/${initRes.attempt.gateway_order_id}/complete`, {
          method: 'POST',
          body: { outcome: 'CAPTURED' },
        });
      }
      setMsg(
        `Objection ${obRes.objection.id.slice(0, 10)} filed${
          payImmediately ? ' & ₹100 objection fee captured (auto-refunded once if UPHELD)' : ''
        }.`,
      );
      setRationale('');
      await loadData();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to submit objection');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 p-6">
        <h1 className="text-lg font-bold text-slate-900 flex items-center gap-2">
          <MessageSquareWarning className="w-5 h-5 text-blue-700" />
          Answer Key Challenge &amp; ₹100 Objection Fee
        </h1>
        <p className="text-xs text-slate-600 mt-0.5">
          Challenge a published provisional/revised answer key question. Upheld objections emit an idempotent refund in app-payment.
        </p>

        {msg && <div className="mt-4 p-3 bg-emerald-50 border border-emerald-200 text-xs text-emerald-900">{msg}</div>}
        {error && <div className="mt-4 p-3 bg-red-50 border border-red-200 text-xs text-red-800">{error}</div>}

        <form onSubmit={submitObjection} className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">Answer Key Version</label>
            <select
              value={keyVersionId}
              onChange={(e) => {
                setKeyVersionId(e.target.value);
                const found = answerKeys.find((k) => String(k.id) === e.target.value);
                if (found) setShiftId(Number(found.shift_id));
              }}
              className="w-full border border-slate-300 px-3 py-2 text-xs font-mono bg-white"
            >
              {answerKeys.length === 0 && <option value="">No answer keys published yet</option>}
              {answerKeys.map((k) => (
                <option key={String(k.id)} value={String(k.id)}>
                  Shift {String(k.shift_id)} · v{String(k.version_no)} ({String(k.stage)})
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">Question # (1..150)</label>
            <input
              type="number"
              min={1}
              max={150}
              value={questionNo}
              onChange={(e) => setQuestionNo(Number(e.target.value))}
              className="w-full border border-slate-300 px-3 py-2 text-xs font-mono"
            />
          </div>
          <div className="flex items-end">
            <label className="flex items-center gap-2 text-xs border border-slate-200 px-3 py-2 w-full">
              <input
                type="checkbox"
                checked={payImmediately}
                onChange={(e) => setPayImmediately(e.target.checked)}
              />
              <span>Pay ₹100 fee immediately via Gateway</span>
            </label>
          </div>
          <div className="md:col-span-3">
            <label className="block text-xs font-medium text-slate-700 mb-1">Technical Rationale &amp; Textbook Citation</label>
            <input
              type="text"
              required
              minLength={5}
              value={rationale}
              onChange={(e) => setRationale(e.target.value)}
              placeholder="Explain why answer key needs revision or dropping..."
              className="w-full border border-slate-300 px-3 py-2 text-xs"
            />
          </div>
          <div>
            <button
              type="submit"
              disabled={busy || !keyVersionId}
              className="px-4 py-2 bg-blue-700 text-white text-xs font-semibold hover:bg-blue-800 disabled:opacity-50 cursor-pointer"
            >
              {busy ? 'Submitting...' : 'Submit Objection'}
            </button>
          </div>
        </form>
      </div>

      <div className="bg-white border border-slate-200 p-5">
        <h2 className="text-sm font-semibold text-slate-900 mb-3">My Objections</h2>
        {objections.length === 0 ? (
          <div className="text-xs text-slate-500">No objections submitted.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-slate-600">
                  <th className="py-2 px-3">Shift / Q#</th>
                  <th className="py-2 px-3">Rationale</th>
                  <th className="py-2 px-3">Fee Status</th>
                  <th className="py-2 px-3">Resolution</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {objections.map((o) => (
                  <tr key={String(o.id)}>
                    <td className="py-2 px-3 font-mono">
                      S{String(o.shift_id)} Q{String(o.question_no)}
                    </td>
                    <td className="py-2 px-3">{String(o.rationale)}</td>
                    <td className="py-2 px-3">
                      <StatusText
                        status={String(o.payment_status || 'PENDING_PAY')}
                        tone={o.payment_status === 'PAID' ? 'ok' : 'warn'}
                      />
                    </td>
                    <td className="py-2 px-3">
                      <StatusText
                        status={String(o.resolution)}
                        tone={o.resolution === 'UPHELD' ? 'ok' : o.resolution === 'REJECTED' ? 'error' : 'warn'}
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

export function CandidateResultsPage() {
  const [resultData, setResultData] = useState<{
    activeRevision: number;
    publishedAt: string | null;
    currentResult: Record<string, unknown> | null;
    revisionHistory: Array<Record<string, unknown>>;
  } | null>(null);
  const [lineage, setLineage] = useState<Array<Record<string, unknown>>>([]);
  const [markChangeDiff, setMarkChangeDiff] = useState<
    Array<{
      qNo: number;
      previousStatus: string;
      currentStatus: string;
      previousDelta: number;
      currentDelta: number;
      netDelta: number;
    }>
  >([]);
  const [blockedMsg, setBlockedMsg] = useState<string | null>(null);

  const loadData = async () => {
    setBlockedMsg(null);
    const [linRes] = await Promise.allSettled([
      apiFetch<{
        evaluations: Array<Record<string, unknown>>;
        markChangeDiff?: Array<{
          qNo: number;
          previousStatus: string;
          currentStatus: string;
          previousDelta: number;
          currentDelta: number;
          netDelta: number;
        }>;
      }>('/api/scoring/lineage/me'),
    ]);
    if (linRes.status === 'fulfilled') {
      setLineage(linRes.value.data.evaluations);
      setMarkChangeDiff(linRes.value.data.markChangeDiff ?? []);
    }

    try {
      const rRes = await apiFetch<{
        activeRevision: number;
        publishedAt: string | null;
        currentResult: Record<string, unknown> | null;
        revisionHistory: Array<Record<string, unknown>>;
      }>('/api/results/me');
      setResultData(rRes.data);
    } catch (err) {
      setBlockedMsg(err instanceof Error ? err.message : 'Results unavailable');
    }
  };

  useEffect(() => {
    void loadData();
  }, []);

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Award className="w-5 h-5 text-blue-700" />
              My Result, Merit Rank &amp; Score Lineage
            </h1>
            <p className="text-xs text-slate-600 mt-0.5">
              Clock-gated published rank alongside multi-shift z-score normalisation parameters &amp; revision audit trail.
            </p>
          </div>
          <button
            type="button"
            onClick={() => void loadData()}
            className="px-3 py-1.5 border border-slate-300 text-xs font-medium hover:bg-slate-50 cursor-pointer"
          >
            Refresh
          </button>
        </div>

        {blockedMsg ? (
          <div className="mt-4 p-4 bg-amber-50 border border-amber-200 text-xs text-amber-900">
            {blockedMsg}
          </div>
        ) : resultData?.currentResult ? (
          <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-px bg-slate-200 border border-slate-200">
            <div className="bg-white p-4">
              <div className="text-xs text-slate-500">Active Revision</div>
              <div className="font-mono font-bold text-base mt-1">Rev {resultData.activeRevision}</div>
            </div>
            <div className="bg-white p-4">
              <div className="text-xs text-slate-500">Merit Rank</div>
              <div className="font-mono font-bold text-base text-blue-700 mt-1 tabular-nums">
                #{String(resultData.currentResult.rank)}
              </div>
            </div>
            <div className="bg-white p-4">
              <div className="text-xs text-slate-500">Normalised Score</div>
              <div className="font-mono font-bold text-base text-slate-900 mt-1 tabular-nums">
                {Number(resultData.currentResult.normalised_score).toFixed(2)}
              </div>
            </div>
            <div className="bg-white p-4">
              <div className="text-xs text-slate-500">Department Selection</div>
              <div className="font-mono font-semibold text-sm text-emerald-700 mt-1">
                {String(resultData.currentResult.selected_dept_id || 'NOT_SELECTED')}
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-4 text-xs text-slate-500">No merit entry recorded for this account.</div>
        )}
      </div>

      {/* Question-Level Mark Change Diff (Scenario 10: Why did my marks change?) */}
      {markChangeDiff.length > 0 && (
        <div className="bg-white border border-slate-200 p-5">
          <h2 className="text-sm font-semibold text-slate-900 mb-2">
            Why My Marks Changed (Key Revision Breakdown)
          </h2>
          <p className="text-xs text-slate-600 mb-3">
            Question-by-question delta between your previous key evaluation and the latest answer key.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs font-mono tabular-nums">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-slate-600">
                  <th className="py-2 px-3">Question</th>
                  <th className="py-2 px-3">Previous Status</th>
                  <th className="py-2 px-3">Current Status</th>
                  <th className="py-2 px-3 text-right">Prev Delta</th>
                  <th className="py-2 px-3 text-right">New Delta</th>
                  <th className="py-2 px-3 text-right">Net Impact</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {markChangeDiff.map((d) => (
                  <tr key={d.qNo}>
                    <td className="py-2 px-3 font-semibold">Q{d.qNo}</td>
                    <td className="py-2 px-3 text-slate-600">{d.previousStatus}</td>
                    <td className="py-2 px-3 text-slate-900">{d.currentStatus}</td>
                    <td className="py-2 px-3 text-right">{d.previousDelta.toFixed(2)}</td>
                    <td className="py-2 px-3 text-right">{d.currentDelta.toFixed(2)}</td>
                    <td
                      className={`py-2 px-3 text-right font-semibold ${
                        d.netDelta > 0 ? 'text-emerald-700' : d.netDelta < 0 ? 'text-red-700' : 'text-slate-600'
                      }`}
                    >
                      {d.netDelta > 0 ? `+${d.netDelta.toFixed(2)}` : d.netDelta.toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Evaluation & Answer Key Lineage Table */}
      <div className="bg-white border border-slate-200 p-5">
        <h2 className="text-sm font-semibold text-slate-900 mb-3">
          Answer-Key Scoring &amp; Normalisation Lineage (Audit Trail)
        </h2>
        {lineage.length === 0 ? (
          <div className="text-xs text-slate-500">No scored OMR evaluations recorded yet.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-slate-600">
                  <th className="py-2 px-3">Key Ver</th>
                  <th className="py-2 px-3">Shift / Barcode</th>
                  <th className="py-2 px-3 text-right">+Correct / -Wrong</th>
                  <th className="py-2 px-3 text-right">Dropped +1</th>
                  <th className="py-2 px-3 text-right">Raw Score</th>
                  <th className="py-2 px-3 text-right">Normalised</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 font-mono tabular-nums">
                {lineage.map((ev) => (
                  <tr key={String(ev.id)}>
                    <td className="py-2 px-3">
                      v{String(ev.key_version_no)} ({String(ev.key_stage)})
                    </td>
                    <td className="py-2 px-3">
                      S{String(ev.shift_id)} · {String(ev.barcode)}
                    </td>
                    <td className="py-2 px-3 text-right">
                      {String(ev.correct_count)} / {String(ev.wrong_count)}
                    </td>
                    <td className="py-2 px-3 text-right">{String(ev.dropped_count ?? 0)}</td>
                    <td className="py-2 px-3 text-right">{Number(ev.raw_score).toFixed(2)}</td>
                    <td className="py-2 px-3 text-right font-semibold text-slate-900">
                      {ev.normalised_score !== null ? Number(ev.normalised_score).toFixed(2) : 'PENDING'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {resultData && resultData.revisionHistory.length > 0 && (
        <div className="bg-white border border-slate-200 p-5">
          <h2 className="text-sm font-semibold text-slate-900 mb-3 flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-700" />
            Merit Revision History
          </h2>
          <div className="divide-y divide-slate-200 text-xs">
            {resultData.revisionHistory.map((rev) => (
              <div key={String(rev.revision_number)} className="py-2.5 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="font-mono font-semibold">Rev {String(rev.revision_number)}</span> ·{' '}
                  <span className="font-mono text-slate-600">{String(rev.reason_code)}</span> —{' '}
                  <span>{String(rev.explanation)}</span>
                </div>
                <div className="font-mono tabular-nums">
                  Rank #{String(rev.rank)} · Score {Number(rev.normalised_score).toFixed(2)}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
