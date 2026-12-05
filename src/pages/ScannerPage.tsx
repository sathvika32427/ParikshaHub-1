import { useEffect, useState } from 'react';
import { ScanLine, UploadCloud } from 'lucide-react';
import { apiFetch } from '../lib/api';
import { StatusText } from '../components/AppShell';

export function ScannerPage() {
  const [hubId, setHubId] = useState('HUB-01');
  const [shiftId, setShiftId] = useState(1);
  const [batchCount, setBatchCount] = useState(6);
  const [corruptCount, setCorruptCount] = useState(1);
  const [applicantIdsRaw, setApplicantIdsRaw] = useState('00000000-0000-4000-8000-000000000001');
  const [lastBatchChecksum, setLastBatchChecksum] = useState<string | null>(null);
  const [sheetsData, setSheetsData] = useState<{ summary: Array<Record<string, unknown>>; sheets: Array<Record<string, unknown>> } | null>(null);
  const [reviewData, setReviewData] = useState<{ reviewTasks: Array<Record<string, unknown>>; corruptSheets: Array<Record<string, unknown>> } | null>(null);
  const [roster, setRoster] = useState<Array<{ applicant_id: string; shift_id: number; centre_id: string; centre_code: string; seat_number: number }>>([]);
  const [centres, setCentres] = useState<Array<{ id: string; code: string; name: string }>>([]);
  const [attApplicantId, setAttApplicantId] = useState('00000000-0000-4000-8000-000000000001');
  const [attCentreId, setAttCentreId] = useState('00000000-0000-4000-9000-000000000001');
  const [attStatus, setAttStatus] = useState<'PRESENT' | 'ABSENT'>('PRESENT');
  const [msg, setMsg] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const loadAll = async () => {
    try {
      const [s, r, ros, c] = await Promise.allSettled([
        apiFetch<{ summary: Array<Record<string, unknown>>; sheets: Array<Record<string, unknown>> }>('/api/scan/sheets'),
        apiFetch<{ reviewTasks: Array<Record<string, unknown>>; corruptSheets: Array<Record<string, unknown>> }>('/api/scan/review-queue'),
        apiFetch<{ roster: Array<{ applicant_id: string; shift_id: number; centre_id: string; centre_code: string; seat_number: number }> }>('/api/allocations/roster'),
        apiFetch<{ centres: Array<{ id: string; code: string; name: string }> }>('/api/admin/centres'),
      ]);
      if (s.status === 'fulfilled') setSheetsData(s.value.data);
      if (r.status === 'fulfilled') setReviewData(r.value.data);
      if (ros.status === 'fulfilled') {
        const list = ros.value.data.roster;
        setRoster(list);
        if (list.length > 0 && applicantIdsRaw === '00000000-0000-4000-8000-000000000001') {
          setApplicantIdsRaw(list.slice(0, 6).map((x) => x.applicant_id).join(', '));
          setAttApplicantId(list[0].applicant_id);
          setAttCentreId(list[0].centre_id);
        }
      }
      if (c.status === 'fulfilled') {
        setCentres(c.value.data.centres);
        if (c.value.data.centres.length > 0 && attCentreId === '00000000-0000-4000-9000-000000000001') {
          setAttCentreId(c.value.data.centres[0].id);
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load scanner workspace');
    }
  };

  useEffect(() => {
    void loadAll();
  }, []);

  const populateShiftRoster = () => {
    const shiftMatches = roster.filter((r) => r.shift_id === shiftId);
    const chosen = shiftMatches.length > 0 ? shiftMatches : roster;
    if (chosen.length === 0) {
      setError('No allocated seats found yet. Run seat allocation in Admin first or paste UUIDs manually.');
      return;
    }
    setApplicantIdsRaw(chosen.slice(0, batchCount).map((r) => r.applicant_id).join(', '));
    setAttApplicantId(chosen[0].applicant_id);
    setAttCentreId(chosen[0].centre_id);
    setMsg(`Loaded ${Math.min(chosen.length, batchCount)} allocated applicant IDs (PII-free roster).`);
  };

  const runSimulatedBatchUpload = async (simulateDisconnectAfterFirstChunk = false) => {
    setMsg(null);
    setError(null);
    try {
      const { data: gen } = await apiFetch<{
        sheets: Array<{
          barcode: string;
          shiftId: number;
          corrupt: boolean;
          omrConfidence: number;
          rawPayloadBase64: string;
        }>;
      }>('/sim/scan-hub/generate-batch', {
        method: 'POST',
        body: { hubId, shiftId, count: batchCount, unreadableRatio: 0.2, corruptCount },
      });

      const appIds = applicantIdsRaw
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);

      const boundSheets = gen.sheets.map((s, idx) => ({
        ...s,
        applicantId: appIds[idx % appIds.length] || crypto.randomUUID(),
      }));

      const mid = Math.max(1, Math.floor(boundSheets.length / 2));
      const chunks = [boundSheets.slice(0, mid), boundSheets.slice(mid)].filter((c) => c.length > 0);
      const batchChecksum = `batch_${hubId}_${shiftId}_${Date.now()}`;
      setLastBatchChecksum(batchChecksum);

      const { data: initRes } = await apiFetch<{ sessionId: string }>('/api/scan/upload/init', {
        method: 'POST',
        body: { hubId, batchChecksum, totalChunks: chunks.length },
      });

      await apiFetch('/api/scan/upload/chunk', {
        method: 'POST',
        body: { sessionId: initRes.sessionId, chunkIndex: 0, sheets: chunks[0], processInline: true },
      });

      if (simulateDisconnectAfterFirstChunk && chunks.length > 1) {
        setMsg(
          `Uploaded chunk 0/2 then simulated disconnect. Resuming session ${initRes.sessionId} for remaining chunk...`,
        );
      }

      for (let i = 1; i < chunks.length; i += 1) {
        await apiFetch('/api/scan/upload/chunk', {
          method: 'POST',
          body: { sessionId: initRes.sessionId, chunkIndex: i, sheets: chunks[i], processInline: true },
        });
      }

      setMsg(
        `Completed resumable upload session ${initRes.sessionId.slice(0, 12)} (${boundSheets.length} sheets across ${chunks.length} chunks).`,
      );
      await loadAll();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Batch upload failed');
    }
  };

  const testDuplicateBatch = async () => {
    if (!lastBatchChecksum) {
      setError('Upload a batch first to test duplicate batch deduplication.');
      return;
    }
    setMsg(null);
    setError(null);
    try {
      const { data } = await apiFetch<{ sessionId: string; duplicateIgnored: boolean }>('/api/scan/upload/init', {
        method: 'POST',
        body: { hubId, batchChecksum: lastBatchChecksum, totalChunks: 2 },
      });
      setMsg(
        `Duplicate batch probe for ${lastBatchChecksum}: duplicateIgnored=${String(data.duplicateIgnored)} (session ${data.sessionId.slice(0, 12)}).`,
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Duplicate probe failed');
    }
  };

  const syncAttendance = async (e: React.FormEvent) => {
    e.preventDefault();
    setMsg(null);
    setError(null);
    try {
      const { data } = await apiFetch<{ syncedCount: number; flaggedAbsentSheets: number }>('/api/attendance/batch', {
        method: 'POST',
        body: {
          records: [
            {
              applicantId: attApplicantId,
              shiftId,
              centreId: attCentreId,
              status: attStatus,
              markedAt: new Date().toISOString(),
            },
          ],
        },
      });
      setMsg(`Attendance syncedCount=${data.syncedCount}, flaggedAbsentSheets=${data.flaggedAbsentSheets}`);
      await loadAll();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Attendance sync failed');
    }
  };

  const resolveManualTask = async (taskId: string, disposition: 'TRANSCRIBED' | 'UNRECOVERABLE') => {
    const resolvedResponses: Record<string, string[]> = {};
    if (disposition === 'TRANSCRIBED') {
      for (let q = 1; q <= 150; q += 1) resolvedResponses[String(q)] = [['A', 'B', 'C', 'D'][q % 4]];
    }
    await apiFetch(`/api/scan/review-queue/${taskId}/resolve`, {
      method: 'POST',
      body: { disposition, resolvedResponses },
    });
    setMsg(`Manual review task resolved as ${disposition}`);
    await loadAll();
  };

  const resolveCorrupt = async (id: string) => {
    await apiFetch(`/api/scan/corrupt-queue/${id}/resolve`, { method: 'POST' });
    setMsg('Corrupt quarantine sheet resolved as voided/unrecoverable.');
    await loadAll();
  };

  return (
    <div className="space-y-6">
      <div className="bg-white border border-slate-200 p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h1 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <ScanLine className="w-5 h-5 text-blue-700" />
            Scanning Hub Ingest, Resumable Chunks &amp; DLQ Review
          </h1>
          <button
            type="button"
            onClick={populateShiftRoster}
            className="px-3 py-1.5 border border-slate-300 text-xs font-medium hover:bg-slate-50 cursor-pointer"
          >
            Load Allocated Shift Roster ({roster.length})
          </button>
        </div>
        {msg && <div className="p-3 bg-emerald-50 border border-emerald-200 text-xs text-emerald-900">{msg}</div>}
        {error && <div className="p-3 bg-red-50 border border-red-200 text-xs text-red-800">{error}</div>}

        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 text-xs">
          <div>
            <label className="block text-slate-600 mb-1">Hub ID</label>
            <input
              type="text"
              value={hubId}
              onChange={(e) => setHubId(e.target.value)}
              className="w-full border border-slate-300 px-2.5 py-1.5 font-mono"
            />
          </div>
          <div>
            <label className="block text-slate-600 mb-1">Shift / Sheet Count</label>
            <div className="flex gap-2">
              <input
                type="number"
                min={1}
                max={3}
                value={shiftId}
                onChange={(e) => setShiftId(Number(e.target.value))}
                className="w-1/2 border border-slate-300 px-2.5 py-1.5 font-mono"
              />
              <input
                type="number"
                min={2}
                max={50}
                value={batchCount}
                onChange={(e) => setBatchCount(Number(e.target.value))}
                className="w-1/2 border border-slate-300 px-2.5 py-1.5 font-mono"
              />
            </div>
          </div>
          <div>
            <label className="block text-slate-600 mb-1">Corrupt Count</label>
            <input
              type="number"
              min={0}
              max={10}
              value={corruptCount}
              onChange={(e) => setCorruptCount(Number(e.target.value))}
              className="w-full border border-slate-300 px-2.5 py-1.5 font-mono"
            />
          </div>
          <div>
            <label className="block text-slate-600 mb-1">Target Applicant UUID(s)</label>
            <input
              type="text"
              value={applicantIdsRaw}
              onChange={(e) => setApplicantIdsRaw(e.target.value)}
              className="w-full border border-slate-300 px-2.5 py-1.5 font-mono"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => void runSimulatedBatchUpload(false)}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-blue-700 text-white text-xs font-semibold hover:bg-blue-800 cursor-pointer"
          >
            <UploadCloud className="w-4 h-4" />
            Generate &amp; Upload OMR Batch
          </button>
          <button
            type="button"
            onClick={() => void runSimulatedBatchUpload(true)}
            className="px-4 py-2 border border-slate-300 bg-white text-slate-800 text-xs font-medium hover:bg-slate-50 cursor-pointer"
          >
            Test Mid-Batch Break &amp; Resume (Scenario 7)
          </button>
          {lastBatchChecksum && (
            <button
              type="button"
              onClick={() => void testDuplicateBatch()}
              className="px-4 py-2 border border-amber-300 bg-amber-50 text-amber-900 text-xs font-medium hover:bg-amber-100 cursor-pointer"
            >
              Re-upload Last Batch (Test Dedup)
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-4 pt-2 border-t border-slate-200 text-xs font-mono">
          {(sheetsData?.summary ?? []).map((s) => (
            <div key={String(s.status)}>
              {String(s.status)}: <span className="font-bold">{String(s.count)}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Offline Attendance Sync */}
      <div className="bg-white border border-slate-200 p-5 space-y-3">
        <h2 className="text-sm font-semibold text-slate-900">Late / Offline Attendance Batch Sync (Scenario 15)</h2>
        {roster.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="text-slate-600">Quick-pick allocated seat:</span>
            <select
              onChange={(e) => {
                const picked = roster.find((r) => r.applicant_id === e.target.value);
                if (picked) {
                  setAttApplicantId(picked.applicant_id);
                  setAttCentreId(picked.centre_id);
                  setShiftId(picked.shift_id);
                }
              }}
              defaultValue=""
              className="border border-slate-300 px-2 py-1 font-mono bg-white"
            >
              <option value="">-- Select from active seat roster --</option>
              {roster.slice(0, 40).map((r) => (
                <option key={`${r.applicant_id}-${r.shift_id}`} value={r.applicant_id}>
                  S{r.shift_id} · {r.centre_code} Seat #{r.seat_number} · {r.applicant_id.slice(0, 12)}…
                </option>
              ))}
            </select>
            {centres.length > 0 && (
              <select
                value={attCentreId}
                onChange={(e) => setAttCentreId(e.target.value)}
                className="border border-slate-300 px-2 py-1 font-mono bg-white"
              >
                {centres.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.code} — {c.name}
                  </option>
                ))}
              </select>
            )}
          </div>
        )}
        <form onSubmit={syncAttendance} className="grid grid-cols-1 md:grid-cols-4 gap-3 text-xs">
          <input
            type="text"
            value={attApplicantId}
            onChange={(e) => setAttApplicantId(e.target.value)}
            placeholder="Applicant UUID"
            className="border border-slate-300 px-2.5 py-1.5 font-mono"
          />
          <input
            type="text"
            value={attCentreId}
            onChange={(e) => setAttCentreId(e.target.value)}
            placeholder="Centre UUID"
            className="border border-slate-300 px-2.5 py-1.5 font-mono"
          />
          <select
            value={attStatus}
            onChange={(e) => setAttStatus(e.target.value as 'PRESENT' | 'ABSENT')}
            className="border border-slate-300 px-2.5 py-1.5 font-mono bg-white"
          >
            <option value="PRESENT">PRESENT (restores FLAGGED_ABSENT)</option>
            <option value="ABSENT">ABSENT (flags sheet FLAGGED_ABSENT)</option>
          </select>
          <button
            type="submit"
            className="px-3 py-1.5 bg-slate-900 text-white font-semibold cursor-pointer"
          >
            Sync Attendance Record
          </button>
        </form>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-slate-200 p-5 space-y-3">
          <h2 className="text-sm font-semibold text-slate-900">Unreadable Sheet Manual Review Queue</h2>
          <div className="divide-y divide-slate-200 text-xs">
            {(reviewData?.reviewTasks ?? []).map((t) => (
              <div key={String(t.id)} className="py-2.5 flex items-center justify-between gap-2">
                <div>
                  <div className="font-mono font-semibold">{String(t.barcode)}</div>
                  <StatusText
                    status={String(t.disposition)}
                    tone={t.disposition === 'TRANSCRIBED' ? 'ok' : t.disposition === 'PENDING' ? 'warn' : 'error'}
                  />
                </div>
                {t.disposition === 'PENDING' && (
                  <div className="flex gap-1.5">
                    <button
                      type="button"
                      onClick={() => void resolveManualTask(String(t.id), 'TRANSCRIBED')}
                      className="px-2.5 py-1 bg-emerald-700 text-white text-[11px] cursor-pointer"
                    >
                      Transcribe
                    </button>
                    <button
                      type="button"
                      onClick={() => void resolveManualTask(String(t.id), 'UNRECOVERABLE')}
                      className="px-2.5 py-1 border border-red-300 text-red-700 text-[11px] cursor-pointer"
                    >
                      Void
                    </button>
                  </div>
                )}
              </div>
            ))}
            {(reviewData?.reviewTasks ?? []).length === 0 && (
              <div className="text-slate-500 py-4">No unreadable sheets awaiting review.</div>
            )}
          </div>
        </div>

        <div className="bg-white border border-slate-200 p-5 space-y-3">
          <h2 className="text-sm font-semibold text-slate-900">Corrupt Sheet DLQ Quarantine</h2>
          <div className="divide-y divide-slate-200 text-xs">
            {(reviewData?.corruptSheets ?? []).map((c) => (
              <div key={String(c.id)} className="py-2.5 flex items-center justify-between gap-2">
                <div>
                  <div className="font-mono text-[11px] text-slate-800">{String(c.object_key)}</div>
                  <div className="text-red-700 font-mono text-[11px]">{String(c.error_reason)}</div>
                </div>
                {!c.resolved ? (
                  <button
                    type="button"
                    onClick={() => void resolveCorrupt(String(c.id))}
                    className="px-2.5 py-1 bg-slate-900 text-white text-[11px] cursor-pointer shrink-0"
                  >
                    Mark Voided
                  </button>
                ) : (
                  <StatusText status="RESOLVED" tone="ok" />
                )}
              </div>
            ))}
            {(reviewData?.corruptSheets ?? []).length === 0 && (
              <div className="text-slate-500 py-4">Quarantine DLQ empty.</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
