# ParikshaHub — Deployment Readiness Report

- **Local Production Smoke Test (`docker-compose.yml` + `docker-compose.prod.yml`):** **PASS**
  - All 16 runtime containers (PostgreSQL 16, Redis 7 AOF/`noeviction`, MinIO `pgsty/minio`, Gateway, Web `vite build && vite preview`, Simulators, 5 APIs, 5 Workers) reached `(healthy)`.
  - `GET http://localhost:8080/health/ready` returned `ok: true` across all 6 upstreams.
  - `scripts/provision-user.mjs`, `POST /api/auth/login`, `POST /api/auth/register`, `POST /api/applications`, `POST /api/payments/initiate`, and `app-payment-worker` processing verified in `NODE_ENV=production`.
- **Public Deployment Status:** **BLOCKED** — No external Linux VM, DNS domain, or TLS reverse-proxy credentials are present in this local environment.
- **Target Hosting Architecture:** Single Linux VM (Ubuntu 24.04 LTS, 4 vCPU / 8 GB RAM, Docker Engine + Compose v2) with Caddy/Nginx TLS terminating HTTPS for `APP_URL` (`:5173`) and `VITE_GATEWAY_URL` (`:8080`). See `docs/deployment.md`.
