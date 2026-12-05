import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppShell, RequireRole } from './components/AppShell';
import { AuthProvider } from './context/AuthContext';
import { setGatewayBaseUrl } from './lib/api';
import {
  AdminAllocationsPage,
  AdminCentresPage,
  AdminClockFaultsPage,
  AdminResultsPage,
} from './pages/AdminPages';
import {
  CandidateAdmitCardPage,
  CandidateApplyPage,
  CandidateObjectionsPage,
  CandidatePaymentsPage,
  CandidateResultsPage,
} from './pages/CandidatePages';
import { DepartmentPage } from './pages/DepartmentPage';
import { EvaluatorPage } from './pages/EvaluatorPage';
import { FinancePage } from './pages/FinancePage';
import { LoginPage } from './pages/LoginPage';
import { PublicHomePage } from './pages/PublicHomePage';
import { ScannerPage } from './pages/ScannerPage';
import { SystemHealthPage } from './pages/SystemHealthPage';
import { VerifyQrPage } from './pages/VerifyQrPage';

const GATEWAY_URL = import.meta.env.VITE_GATEWAY_URL || 'http://localhost:8080';
setGatewayBaseUrl(GATEWAY_URL);

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppShell>
          <Routes>
            <Route path="/" element={<PublicHomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/verify-qr" element={<VerifyQrPage />} />
            <Route path="/admin/system-health" element={<SystemHealthPage />} />

            {/* Candidate Routes */}
            <Route
              path="/candidate/apply"
              element={
                <RequireRole allowed={['CANDIDATE']}>
                  <CandidateApplyPage />
                </RequireRole>
              }
            />
            <Route
              path="/candidate/payments"
              element={
                <RequireRole allowed={['CANDIDATE']}>
                  <CandidatePaymentsPage />
                </RequireRole>
              }
            />
            <Route
              path="/candidate/admit-card"
              element={
                <RequireRole allowed={['CANDIDATE']}>
                  <CandidateAdmitCardPage />
                </RequireRole>
              }
            />
            <Route
              path="/candidate/objections"
              element={
                <RequireRole allowed={['CANDIDATE']}>
                  <CandidateObjectionsPage />
                </RequireRole>
              }
            />
            <Route
              path="/candidate/results"
              element={
                <RequireRole allowed={['CANDIDATE']}>
                  <CandidateResultsPage />
                </RequireRole>
              }
            />

            {/* Admin & Helpdesk Routes */}
            <Route
              path="/admin/centres"
              element={
                <RequireRole allowed={['ADMIN', 'HELPDESK']}>
                  <AdminCentresPage />
                </RequireRole>
              }
            />
            <Route
              path="/admin/allocations"
              element={
                <RequireRole allowed={['ADMIN', 'HELPDESK']}>
                  <AdminAllocationsPage />
                </RequireRole>
              }
            />
            <Route
              path="/admin/results"
              element={
                <RequireRole allowed={['ADMIN']}>
                  <AdminResultsPage />
                </RequireRole>
              }
            />
            <Route
              path="/admin/clock-faults"
              element={
                <RequireRole allowed={['ADMIN', 'HELPDESK']}>
                  <AdminClockFaultsPage />
                </RequireRole>
              }
            />

            {/* Operations / Staff Role Routes */}
            <Route
              path="/scanner"
              element={
                <RequireRole allowed={['SCANNER_OP', 'ADMIN']}>
                  <ScannerPage />
                </RequireRole>
              }
            />
            <Route
              path="/evaluator"
              element={
                <RequireRole allowed={['EXPERT', 'ADMIN']}>
                  <EvaluatorPage />
                </RequireRole>
              }
            />
            <Route
              path="/finance"
              element={
                <RequireRole allowed={['FINANCE', 'ADMIN']}>
                  <FinancePage />
                </RequireRole>
              }
            />
            <Route
              path="/department"
              element={
                <RequireRole allowed={['DEPARTMENT', 'ADMIN']}>
                  <DepartmentPage />
                </RequireRole>
              }
            />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AppShell>
      </AuthProvider>
    </BrowserRouter>
  );
}
