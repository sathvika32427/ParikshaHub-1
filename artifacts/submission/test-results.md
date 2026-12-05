# ParikshaHub — Consolidated Test Results

All automated suites executed against the current codebase and live 16-container Docker stack:

| Check | Command | Result |
|---|---|---|
| TypeScript check | `npm run lint` (`tsc --noEmit`) | **PASS** (0 errors) |
| Production frontend build | `npm run build` (`vite build`) | **PASS** (1.41s) |
| Prisma schema validation | `npm run prisma:validate` | **PASS** (5/5 schemas) |
| Domain unit, regression & fuzz tests | `npm run test:unit` | **PASS** (7/7 files, 30/30 tests) |
| Infrastructure & live-stack tests | `npm run test:infra` | **PASS** (4/4 files, 23/23 tests) |
| End-to-end scenario runner | `npm run scenario -- --seed=20260402` | **PASS** (5/5 scenario groups) |
| Peak merit load test (`scan-score` stopped) | `npm run load-test` | **PASS** (0.00% errors, 313.6–400.4 req/s across c=10..150) |
| Live worker `SIGKILL` crash & SQL audit | `docker compose kill -s SIGKILL alloc-admit-worker` | **PASS** (15 active seats = 15 ready cards, 0 duplicates/overruns) |
| Playwright headless Chrome walkthrough | `verify-all.mjs` | **PASS** (8/8 roles, 8/8 responsive, 0 page errors, 0 unexpected network failures, 14 screenshots) |
| Live API security probes | `verify-all.mjs` | **PASS** (8/8 probes) |
| Production Compose smoke test | `docker compose -f docker-compose.yml -f docker-compose.prod.yml up --build -d` | **PASS** (16/16 healthy, `/health/ready` `ok: true`, `403` on `demo-login` & `PUT /sim/admin/faults`) |
