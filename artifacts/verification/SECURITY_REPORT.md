# Security Automation Report

All 8 live API security probes against `http://localhost:8080` passed (`8/8`):

| Check | Expected Behavior | Status |
|---|---|---|
| Unauthorized API access (`GET /api/applications/me`, `GET /api/admin/centres` without JWT) | HTTP `401` | **PASS** |
| Client identity spoofing (forged `x-auth-user-id` & `x-auth-role: ADMIN` without JWT) | Gateway strips `x-auth-*` headers -> HTTP `401` | **PASS** |
| Invalid/tampered JWT (`Bearer invalid.tampered.token`) | HTTP `401` | **PASS** |
| Cross-role access (`CANDIDATE`->`/api/admin/centres`, `FINANCE`->`/api/expert/answer-keys`, `HELPDESK`->`PUT /sim/admin/faults`) | HTTP `403` | **PASS** |
| Cross-tenant isolation (`DEPARTMENT` `DEPT_REVENUE` requesting `/api/departments/DEPT_HOME/selections`) | HTTP `403` | **PASS** |
| PII-free scanner roster (`GET /api/allocations/roster` as `SCANNER_OP`) | HTTP `200`, omits `email`, `phone`, `dob`, `fullName` | **PASS** |
| Invalid QR token (`GET /api/admit-cards/verify?token=tampered.invalid.token`) | HTTP `404` with `valid: false` | **PASS** |
| Helpdesk read-only enforcement (`POST /api/admin/centres` as `HELPDESK`) | HTTP `403` | **PASS** |

Additionally verified in `NODE_ENV=production` smoke test:
- `POST /api/auth/demo-login` -> HTTP `403`
- `PUT /sim/admin/faults` (even with `ADMIN` JWT) -> HTTP `403`
