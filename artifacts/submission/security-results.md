# ParikshaHub — Security Verification Results

| # | Security Control / Probe | Verification | Result |
|---|---|---|---|
| 1 | Unauthenticated API access (`/api/applications/me`, `/api/admin/centres`) | Live Gateway HTTP `401` | **PASS** |
| 2 | Client identity spoofing (`x-auth-user-id` / `x-auth-role: ADMIN` without JWT) | Gateway strips inbound `x-auth-*` -> HTTP `401` | **PASS** |
| 3 | Tampered/invalid Bearer JWT | Live Gateway HTTP `401` | **PASS** |
| 4 | Cross-role RBAC enforcement (`CANDIDATE`->Admin, `FINANCE`->Expert, `HELPDESK`->Faults `PUT`) | Live Gateway HTTP `403` | **PASS** |
| 5 | Cross-tenant isolation (`DEPARTMENT` `DEPT_REVENUE` -> `DEPT_HOME` selections) | Live Gateway HTTP `403` | **PASS** |
| 6 | PII-free scanner roster (`/api/allocations/roster` as `SCANNER_OP`) | Omits `email`, `phone`, `dob`, `fullName` | **PASS** |
| 7 | Invalid/tampered QR token (`/api/admit-cards/verify?token=tampered.invalid.token`) | HTTP `404` + `valid: false` | **PASS** |
| 8 | Helpdesk read-only enforcement (`POST /api/admin/centres`) | HTTP `403` | **PASS** |
| 9 | Production `demo-login` & `PUT /sim/admin/faults` lockout (`NODE_ENV=production`) | Live `docker-compose.prod.yml` smoke test -> HTTP `403` | **PASS** |
| 10 | PostgreSQL schema & role isolation (`svc_*` cross-schema query denied) | `tests/infra/live-stack.test.ts` | **PASS** |
