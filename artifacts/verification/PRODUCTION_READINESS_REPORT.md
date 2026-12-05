# Production Readiness Report

- **Production Compose Stack (`docker-compose.yml` + `docker-compose.prod.yml`):** **PASS** (all 16 containers healthy, including 5 worker process healthchecks and `web` running `npm run build && vite preview`).
- **Gateway Readiness (`/health/ready`):** **PASS** (`ok: true` across all 6 upstreams).
- **Production Security Lockouts:** `POST /api/auth/demo-login` -> `403`; `PUT /sim/admin/faults` -> `403`.
- **Production Auth & Workflows:** `scripts/provision-user.mjs` provisioned `ADMIN`, `POST /api/auth/register` + `POST /api/applications` + `POST /api/payments/initiate` succeeded, and `app-payment-worker` processed jobs in `NODE_ENV=production`.
- **Public Deployment Status:** **BLOCKED on external hosting** — no cloud Linux VM, DNS domain, or TLS reverse-proxy credentials are available in this local environment.
- **Next Action:** Deploy to a Linux VM with Docker Compose v2 + Caddy/Nginx TLS following `docs/deployment.md`, populate production `.env`, and insert the live HTTPS URL into `README.md`.
