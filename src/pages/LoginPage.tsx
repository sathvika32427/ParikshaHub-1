import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { KeyRound, ShieldCheck, UserPlus } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import type { UserRole } from '../lib/api';

const ROLE_HOME: Record<UserRole, string> = {
  CANDIDATE: '/candidate/apply',
  ADMIN: '/admin/centres',
  SCANNER_OP: '/scanner',
  EXPERT: '/evaluator',
  FINANCE: '/finance',
  DEPARTMENT: '/department',
  HELPDESK: '/admin/clock-faults',
};

const DEMO_ROLES: Array<{ role: UserRole; email: string; title: string; subtitle: string }> = [
  { role: 'CANDIDATE', email: 'candidate@parikshahub.local', title: 'Candidate', subtitle: 'Apply, pay ₹500, download admit card, file objections, check result' },
  { role: 'ADMIN', email: 'admin@parikshahub.local', title: 'Exam Administrator', subtitle: 'Centres, two-pass allocation, result schedule, revisions, fault lab' },
  { role: 'SCANNER_OP', email: 'scanner@parikshahub.local', title: 'Scanning Hub Operator', subtitle: 'Chunked OMR ingest, attendance sync, manual review & DLQ' },
  { role: 'EXPERT', email: 'evaluator@parikshahub.local', title: 'Evaluator / Subject Expert', subtitle: 'Answer keys, multi-correct/dropped +1, objections, z-normalisation' },
  { role: 'FINANCE', email: 'finance@parikshahub.local', title: 'Finance Officer', subtitle: 'Fee collection ledger, waivers, timeout reconcile, ₹100 refunds' },
  { role: 'DEPARTMENT', email: 'department@parikshahub.local', title: 'Department Officer', subtitle: 'Post quotas, active & withdrawn selections, HMAC webhooks' },
  { role: 'HELPDESK', email: 'helpdesk@parikshahub.local', title: 'Helpdesk Analyst', subtitle: 'Read-only status inspection & correlation trace explorer' },
];

const DEPARTMENTS = ['DEPT_REVENUE', 'DEPT_HOME', 'DEPT_HEALTH', 'DEPT_FINANCE', 'DEPT_EDUCATION'];

export function LoginPage() {
  const { login, register, demoLogin } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const fromPath = (location.state as { from?: string } | null)?.from;

  const [tab, setTab] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [fullName, setFullName] = useState('');
  const [dob, setDob] = useState('1999-05-14');
  const [deptId, setDeptId] = useState('DEPT_REVENUE');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const goAfterAuth = (role: UserRole) => {
    if (fromPath && fromPath !== '/login') {
      navigate(fromPath, { replace: true });
      return;
    }
    navigate(ROLE_HOME[role] || '/', { replace: true });
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const u = await login(email, password);
      goAfterAuth(u.role);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Sign-in failed');
    } finally {
      setBusy(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const u = await register({ email, phone, fullName, dob, password });
      goAfterAuth(u.role);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Registration failed');
    } finally {
      setBusy(false);
    }
  };

  const handleDemo = async (role: UserRole) => {
    setBusy(true);
    setError(null);
    try {
      const u = await demoLogin(role, role === 'DEPARTMENT' ? deptId : undefined);
      goAfterAuth(u.role);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Demo sign-in failed (ensure API Gateway is running)');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-5 bg-white border border-slate-200 p-6">
        <div className="flex border-b border-slate-200 mb-5">
          <button
            type="button"
            onClick={() => {
              setTab('login');
              setError(null);
            }}
            className={`px-4 py-2 text-xs font-semibold border-b-2 -mb-px cursor-pointer ${
              tab === 'login' ? 'border-blue-700 text-blue-700' : 'border-transparent text-slate-500'
            }`}
          >
            <span className="inline-flex items-center gap-1.5">
              <KeyRound className="w-3.5 h-3.5" /> Sign In
            </span>
          </button>
          <button
            type="button"
            onClick={() => {
              setTab('register');
              setError(null);
            }}
            className={`px-4 py-2 text-xs font-semibold border-b-2 -mb-px cursor-pointer ${
              tab === 'register' ? 'border-blue-700 text-blue-700' : 'border-transparent text-slate-500'
            }`}
          >
            <span className="inline-flex items-center gap-1.5">
              <UserPlus className="w-3.5 h-3.5" /> Register Candidate
            </span>
          </button>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 text-xs text-red-800">{error}</div>
        )}

        {tab === 'login' ? (
          <form onSubmit={handleLogin} className="space-y-3.5">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Email Address</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full border border-slate-300 px-3 py-2 text-xs focus:outline-none focus:border-blue-700"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border border-slate-300 px-3 py-2 text-xs focus:outline-none focus:border-blue-700"
              />
            </div>
            <button
              type="submit"
              disabled={busy}
              className="w-full py-2 bg-blue-700 text-white text-xs font-semibold hover:bg-blue-800 disabled:opacity-50 cursor-pointer"
            >
              {busy ? 'Authenticating...' : 'Sign In'}
            </button>
          </form>
        ) : (
          <form onSubmit={handleRegister} className="space-y-3">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Full Name (As Per Records)</label>
              <input
                type="text"
                required
                minLength={2}
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full border border-slate-300 px-3 py-2 text-xs focus:outline-none focus:border-blue-700"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Phone</label>
                <input
                  type="text"
                  required
                  minLength={8}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="9848000001"
                  className="w-full border border-slate-300 px-3 py-2 text-xs font-mono focus:outline-none focus:border-blue-700"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Date of Birth</label>
                <input
                  type="date"
                  required
                  value={dob}
                  onChange={(e) => setDob(e.target.value)}
                  className="w-full border border-slate-300 px-3 py-2 text-xs font-mono focus:outline-none focus:border-blue-700"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-slate-300 px-3 py-2 text-xs focus:outline-none focus:border-blue-700"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Password (min 6 chars)</label>
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border border-slate-300 px-3 py-2 text-xs focus:outline-none focus:border-blue-700"
              />
            </div>
            <button
              type="submit"
              disabled={busy}
              className="w-full py-2 bg-blue-700 text-white text-xs font-semibold hover:bg-blue-800 disabled:opacity-50 cursor-pointer"
            >
              {busy ? 'Creating Candidate Account...' : 'Create Candidate Account'}
            </button>
          </form>
        )}
      </div>

      <div className="lg:col-span-7 bg-white border border-slate-200 p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <h2 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-blue-700" />
              Development Role Quick-Sign-In
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Provisions an isolated PostgreSQL account and signs an in-memory Bearer JWT for the selected role (development mode only).
            </p>
          </div>
          <select
            value={deptId}
            onChange={(e) => setDeptId(e.target.value)}
            className="border border-slate-300 px-2.5 py-1.5 text-xs font-mono bg-white"
            aria-label="Department for department demo login"
          >
            {DEPARTMENTS.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {DEMO_ROLES.map((item) => (
            <button
              key={item.role}
              type="button"
              disabled={busy}
              onClick={() => void handleDemo(item.role)}
              className="text-left p-3.5 border border-slate-200 hover:border-blue-700 hover:bg-slate-50 transition cursor-pointer disabled:opacity-50"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-900">{item.title}</span>
                <span className="font-mono text-[11px] text-blue-700">{item.role}</span>
              </div>
              <div className="font-mono text-[10px] text-slate-500 mt-0.5">{item.email}</div>
              <p className="text-[11px] text-slate-600 mt-1">{item.subtitle}</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
