# ParikshaHub — Final Submission Checklist

- [x] Source code, 5 services, 5 workers, Gateway, Simulators, React SPA, and `package-lock.json` complete and verified
- [x] `.env` excluded by `.gitignore`; `.env.example` contains blank secret templates only
- [x] `npm run lint`, `npm run build`, `npm run prisma:validate`, `npm run test:unit`, `npm run test:infra`, `npm run scenario`, `npm run load-test`, and Playwright 7-role/security automation all PASS
- [x] Production Compose stack (`docker-compose.prod.yml`) verified locally (16/16 healthy)
- [x] `docs/operations.md`, `docs/deployment.md`, `docs/submission-checklist.md`, and `docs/walkthrough-script.md` aligned
- [ ] **BLOCKED (External):** Deploy to public Linux VM with HTTPS TLS and insert live URL in `README.md`
- [ ] **BLOCKED (External):** Record ≤ 3-minute walkthrough video per `docs/walkthrough-script.md` and insert link in `README.md`
- [ ] **BLOCKED (External):** Initialize Git (`git init`), commit (verifying `.env` is excluded), and push to public GitHub repository, then insert repo URL in `README.md`
