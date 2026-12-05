# Role-Wise Browser Verification & Responsive Report

**Browser:** Headless Google Chrome via Playwright (`1440x900` desktop & `390x844` mobile)  
**Screenshots Directory:** `artifacts/verification/screenshots/`

## 7-Role + Public Verification Table

| Role | Account | Login | Routes Verified | Unauthorized Route Blocking | Status |
|---|---|---|---|---|---|
| **PUBLIC** | Unauthenticated | N/A | `/`, `/verify-qr`, `/admin/system-health` | `/candidate/apply`, `/admin/centres`, `/finance` blocked | **PASS** |
| **CANDIDATE** | `candidate@parikshahub.local` | **PASS** | `/candidate/apply`, `/candidate/payments`, `/candidate/admit-card`, `/candidate/objections`, `/candidate/results` | `/admin/centres`, `/finance`, `/evaluator` blocked | **PASS** |
| **ADMIN** | `admin@parikshahub.local` | **PASS** | `/admin/centres`, `/admin/allocations`, `/admin/results`, `/admin/clock-faults`, `/admin/system-health` | `/candidate/apply` blocked | **PASS** |
| **SCANNER_OP** | `scanner@parikshahub.local` | **PASS** | `/scanner` | `/admin/results`, `/finance`, `/evaluator` blocked | **PASS** |
| **EXPERT** | `evaluator@parikshahub.local` | **PASS** | `/evaluator` | `/finance`, `/admin/results`, `/scanner` blocked | **PASS** |
| **FINANCE** | `finance@parikshahub.local` | **PASS** | `/finance` | `/evaluator`, `/admin/results`, `/scanner` blocked | **PASS** |
| **DEPARTMENT** | `department@parikshahub.local` | **PASS** | `/department` | `/finance`, `/scanner`, `/admin/results` blocked | **PASS** |
| **HELPDESK** | `helpdesk@parikshahub.local` | **PASS** | `/admin/clock-faults`, `/admin/centres`, `/admin/allocations` | `/admin/results`, `/finance`, `/evaluator` blocked | **PASS** |

## Interactive UI E2E Workflow
- **UI Candidate Registration + Apply + Payment Initiation:** **PASS** — Registered `pw.ui.1796489266121@parikshahub.local` via `/login` (`Register Candidate` tab), submitted application on `/candidate/apply`, navigated to `/candidate/payments`, and clicked fee payment initiation.

## Responsive Layout Checks (Desktop `1440x900` & Mobile `390x844`)
- Public Home (`/`): Desktop **PASS** (0px overflow), Mobile **PASS** (0px overflow)
- Login Page (`/login`): Desktop **PASS** (0px overflow), Mobile **PASS** (0px overflow)
- Candidate Apply (`/candidate/apply`): Desktop **PASS** (0px overflow), Mobile **PASS** (0px overflow)
- Admin Centres (`/admin/centres`): Desktop **PASS** (0px overflow), Mobile **PASS** (0px overflow)

## Browser Console & Network Error Summary
- **Uncaught Page Errors (`pageerror`):** `0`
- **Unexpected Network Failures (`5xx` or unexpected `4xx`):** `0`
- **Console Errors:** `1` (`Failed to load resource: the server responded with a status of 404 (Not Found)` — expected pre-publish/missing-resource 404).

## Captured Screenshots
`01-public-home.png` through `14-helpdesk-readonly.png` in `artifacts/verification/screenshots/`.
