import { useState } from 'react';
import { CheckCircle2, QrCode, ShieldAlert } from 'lucide-react';
import { apiFetch, ApiError } from '../lib/api';

interface VerifyResult {
  valid: boolean;
  reason: string;
  applicantId?: string;
  versionNo?: number;
  activeVersion?: number;
  cardStatus?: string;
  seatAssignment?: {
    centreCode: string;
    centreName: string;
    districtCode: string;
    shiftId: number;
    seatNumber: number;
    isGroundFloor: boolean;
    hasScribe: boolean;
  };
}

export function VerifyQrPage() {
  const [token, setToken] = useState('');
  const [result, setResult] = useState<VerifyResult | null>(null);
  const [loading, setLoading] = useState(false);

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token.trim()) return;
    setLoading(true);
    try {
      const { data } = await apiFetch<VerifyResult>(
        `/api/admit-cards/verify?token=${encodeURIComponent(token.trim())}`,
      );
      setResult(data);
    } catch (err) {
      if (err instanceof ApiError && err.data && typeof err.data === 'object') {
        setResult(err.data as VerifyResult);
      } else {
        setResult({
          valid: false,
          reason: err instanceof Error ? err.message : 'Verification request failed',
        });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl space-y-6">
      <div className="bg-white border border-slate-200 p-6">
        <h1 className="text-lg font-bold text-slate-900 flex items-center gap-2">
          <QrCode className="w-5 h-5 text-blue-700" />
          Admit Card QR Verification Terminal
        </h1>
        <p className="text-xs text-slate-600 mt-1">
          Public gate-check verifier enforcing Invariant 8: only the current active non-revoked admit card version
          in an OPEN centre passes cryptographic HMAC + DB state validation.
        </p>

        <form onSubmit={handleVerify} className="mt-4 space-y-3">
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              Signed QR Token Payload
            </label>
            <textarea
              value={token}
              onChange={(e) => setToken(e.target.value)}
              rows={3}
              placeholder="Paste token copied from Candidate Admit Card..."
              className="w-full border border-slate-300 p-2.5 text-xs font-mono focus:outline-none focus:border-blue-700"
            />
          </div>
          <button
            type="submit"
            disabled={loading || !token.trim()}
            className="px-4 py-2 bg-blue-700 text-white text-xs font-medium hover:bg-blue-800 disabled:opacity-50 cursor-pointer"
          >
            {loading ? 'Verifying Signature & DB Version...' : 'Verify QR Token'}
          </button>
        </form>
      </div>

      {result && (
        <div
          className={`border p-5 ${
            result.valid ? 'bg-emerald-50 border-emerald-300' : 'bg-red-50 border-red-300'
          }`}
        >
          <div
            className={`flex items-center gap-2 font-semibold text-sm ${
              result.valid ? 'text-emerald-900' : 'text-red-900'
            }`}
          >
            {result.valid ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-700" />
            ) : (
              <ShieldAlert className="w-5 h-5 text-red-700" />
            )}
            <span>{result.valid ? 'VALID ACTIVE ADMIT CARD' : `INVALID / REJECTED (${result.reason})`}</span>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-3 text-xs font-mono">
            <div>
              <span className="text-slate-500 block">Status Reason</span>
              <span className="font-semibold text-slate-900">{result.reason}</span>
            </div>
            {result.versionNo !== undefined && (
              <div>
                <span className="text-slate-500 block">Token Version / Active</span>
                <span className="font-semibold text-slate-900">
                  v{result.versionNo} / v{result.activeVersion ?? '?'}
                </span>
              </div>
            )}
            {result.applicantId && (
              <div className="col-span-2">
                <span className="text-slate-500 block">Applicant ID</span>
                <span className="text-slate-900">{result.applicantId}</span>
              </div>
            )}
          </div>

          {result.seatAssignment && (
            <div className="mt-4 pt-3 border-t border-emerald-200 grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
              <div>
                <span className="text-slate-500 block">Centre</span>
                <span className="font-semibold text-slate-900">
                  {result.seatAssignment.centreCode} — {result.seatAssignment.centreName}
                </span>
              </div>
              <div>
                <span className="text-slate-500 block">District</span>
                <span className="font-mono text-slate-900">{result.seatAssignment.districtCode}</span>
              </div>
              <div>
                <span className="text-slate-500 block">Shift &amp; Seat #</span>
                <span className="font-mono font-bold text-slate-900">
                  Shift {result.seatAssignment.shiftId} · Seat {result.seatAssignment.seatNumber}
                </span>
              </div>
              <div>
                <span className="text-slate-500 block">Accommodations</span>
                <span className="font-mono text-slate-900">
                  {result.seatAssignment.isGroundFloor ? 'Ground Floor' : 'Standard'}
                  {result.seatAssignment.hasScribe ? ' + Scribe' : ''}
                </span>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
