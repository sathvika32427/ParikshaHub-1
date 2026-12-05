import { useState, type ReactNode } from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import {
  Activity,
  Award,
  Building2,
  CheckCircle2,
  Clock,
  CreditCard,
  FileCheck2,
  FileText,
  Landmark,
  LogIn,
  LogOut,
  MapPin,
  Menu,
  MessageSquareWarning,
  QrCode,
  ScanLine,
  ShieldAlert,
  Sliders,
  X,
  AlertTriangle,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import type { UserRole } from '../lib/api';

interface NavItem {
  to: string;
  label: string;
  icon: typeof FileText;
  roles: UserRole[] | 'PUBLIC';
}

const NAV_ITEMS: NavItem[] = [
  { to: '/', label: 'Merit & Board Overview', icon: Award, roles: 'PUBLIC' },
  { to: '/verify-qr', label: 'Admit Card QR Verifier', icon: QrCode, roles: 'PUBLIC' },

  { to: '/candidate/apply', label: 'Application & Photo', icon: FileText, roles: ['CANDIDATE'] },
  { to: '/candidate/payments', label: 'Fee Payments & Ledger', icon: CreditCard, roles: ['CANDIDATE'] },
  { to: '/candidate/admit-card', label: 'Admit Card & Notices', icon: FileCheck2, roles: ['CANDIDATE'] },
  { to: '/candidate/objections', label: 'Answer Keys & Objections', icon: MessageSquareWarning, roles: ['CANDIDATE'] },
  { to: '/candidate/results', label: 'My Result & Score Lineage', icon: Award, roles: ['CANDIDATE'] },

  { to: '/admin/centres', label: 'Exam Centres & Shifts', icon: MapPin, roles: ['ADMIN', 'HELPDESK'] },
  { to: '/admin/allocations', label: 'Allocation & Admit Cards', icon: Sliders, roles: ['ADMIN', 'HELPDESK'] },
  { to: '/admin/results', label: 'Result Publication & Revisions', icon: Award, roles: ['ADMIN'] },
  { to: '/admin/clock-faults', label: 'Clock, Faults & Correlation Trace', icon: Clock, roles: ['ADMIN', 'HELPDESK'] },
  { to: '/admin/system-health', label: 'System Health & Boundaries', icon: Activity, roles: 'PUBLIC' },

  { to: '/scanner', label: 'Scan Hub, Attendance & DLQ', icon: ScanLine, roles: ['SCANNER_OP', 'ADMIN'] },
  { to: '/evaluator', label: 'Answer Keys & Normalisation', icon: FileCheck2, roles: ['EXPERT', 'ADMIN'] },
  { to: '/finance', label: 'Finance Reconciliation & Refunds', icon: Landmark, roles: ['FINANCE', 'ADMIN'] },
  { to: '/department', label: 'Department Selections & Webhooks', icon: Building2, roles: ['DEPARTMENT', 'ADMIN'] },
];

export function StatusText({
  status,
  tone = 'neutral',
}: {
  status: string;
  tone?: 'ok' | 'warn' | 'error' | 'info' | 'neutral';
}) {
  const styles = {
    ok: 'text-emerald-700',
    warn: 'text-amber-700',
    error: 'text-red-700',
    info: 'text-blue-700',
    neutral: 'text-slate-600',
  }[tone];

  const Icon =
    tone === 'ok'
      ? CheckCircle2
      : tone === 'error'
        ? ShieldAlert
        : tone === 'warn'
          ? AlertTriangle
          : Activity;

  return (
    <span className={`inline-flex items-center gap-1.5 font-mono text-xs font-medium ${styles}`}>
      <Icon className="w-3.5 h-3.5 shrink-0" />
      <span>{status}</span>
    </span>
  );
}

export function RequireRole({
  allowed,
  children,
}: {
  allowed: UserRole[];
  children: ReactNode;
}) {
  const { user } = useAuth();
  const location = useLocation();
  if (!user) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }
  if (!allowed.includes(user.role)) {
    return (
      <div className="bg-white border border-slate-200 p-6 max-w-xl">
        <div className="flex items-center gap-2 text-red-700 font-semibold text-sm">
          <ShieldAlert className="w-4 h-4" />
          Access Denied for Role ({user.role})
        </div>
        <p className="text-sm text-slate-600 mt-2">
          This workspace requires one of the following roles: <span className="font-mono">{allowed.join(', ')}</span>.
          Switch accounts on the Sign In page to inspect this role.
        </p>
        <Link
          to="/login"
          className="inline-flex items-center gap-1.5 mt-4 px-3 py-1.5 bg-blue-700 text-white text-xs font-medium hover:bg-blue-800"
        >
          Switch Account / Role
        </Link>
      </div>
    );
  }
  return <>{children}</>;
}

export function AppShell({ children }: { children: ReactNode }) {
  const { user, logout, lastCorrelationId } = useAuth();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const visibleItems = NAV_ITEMS.filter((item) => {
    if (item.roles === 'PUBLIC') return true;
    if (!user) return false;
    return item.roles.includes(user.role);
  });

  const activeItem =
    visibleItems.find((i) => i.to === location.pathname) ??
    NAV_ITEMS.find((i) => i.to === location.pathname);

  const breadcrumb = activeItem ? activeItem.label : 'Portal';

  return (
    <div className="min-h-screen flex bg-slate-50 text-slate-900">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:shrink-0 bg-slate-900 text-slate-100 border-r border-slate-800">
        <div className="px-5 py-4 border-b border-slate-800">
          <Link to="/" className="block">
            <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
              Saptagiri Recruitment Board
            </div>
            <div className="text-lg font-bold tracking-tight text-white mt-0.5">ParikshaHub</div>
          </Link>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {visibleItems.map((item) => {
            const Icon = item.icon;
            const active = location.pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`flex items-center gap-2.5 px-3 py-2 text-xs font-medium transition ${
                  active
                    ? 'bg-blue-700 text-white'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="truncate">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-800 text-xs text-slate-400 space-y-1.5">
          {user ? (
            <>
              <div className="text-white font-medium truncate">{user.fullName}</div>
              <div className="font-mono text-[11px] text-slate-300">
                {user.role}
                {user.departmentId ? ` · ${user.departmentId}` : ''}
              </div>
              <div className="font-mono text-[11px] text-slate-500 truncate">{user.email}</div>
            </>
          ) : (
            <div>Public Browsing Mode</div>
          )}
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="w-64 bg-slate-900 text-slate-100 flex flex-col h-full">
            <div className="px-4 py-3 border-b border-slate-800 flex items-center justify-between">
              <span className="font-bold text-white">ParikshaHub</span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="p-1 text-slate-300 hover:text-white"
                aria-label="Close navigation"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
              {visibleItems.map((item) => {
                const Icon = item.icon;
                const active = location.pathname === item.to;
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center gap-2.5 px-3 py-2 text-xs font-medium ${
                      active ? 'bg-blue-700 text-white' : 'text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          </div>
          <button
            type="button"
            aria-label="Close backdrop"
            className="flex-1 bg-slate-950/50"
            onClick={() => setMobileOpen(false)}
          />
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-14 bg-white border-b border-slate-200 px-4 lg:px-6 flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-1.5 border border-slate-200 text-slate-700 hover:bg-slate-50"
              aria-label="Open navigation"
            >
              <Menu className="w-4 h-4" />
            </button>
            <div className="text-xs text-slate-500 flex items-center gap-1.5 truncate">
              <span>ParikshaHub</span>
              <span>/</span>
              <span className="font-semibold text-slate-900 truncate">{breadcrumb}</span>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {lastCorrelationId && (
              <span className="hidden xl:inline font-mono text-[11px] text-slate-500 tabular-nums">
                trace:{lastCorrelationId.slice(0, 12)}
              </span>
            )}
            {user ? (
              <div className="flex items-center gap-3">
                <span className="hidden sm:inline text-xs font-mono text-slate-700">
                  {user.role} · {user.fullName}
                </span>
                <button
                  type="button"
                  onClick={logout}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-slate-300 bg-white text-slate-800 text-xs font-medium hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  Sign Out
                </button>
              </div>
            ) : (
              <Link
                to="/login"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-700 text-white text-xs font-medium hover:bg-blue-800 whitespace-nowrap shrink-0"
              >
                <LogIn className="w-3.5 h-3.5" />
                Sign In / Switch Role
              </Link>
            )}
          </div>
        </header>

        <main className="flex-1 p-4 lg:p-6 max-w-7xl w-full mx-auto">{children}</main>
      </div>
    </div>
  );
}
