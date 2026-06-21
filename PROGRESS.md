# VendTrust — Master Progress Tracker
## This file is updated after EVERY session. It is the single source of truth.

**Last updated:** [UPDATE THIS AFTER EVERY SESSION]
**Current phase:** [UPDATE THIS]
**Next action:** [UPDATE THIS — one sentence]

---

## HOW TO USE THIS FILE

This file lives at the root of your repo as `PROGRESS.md`.
Every Claude Code or Claude Design session starts by reading this file.
Every session ends by updating it.

When starting a new session, give Claude this instruction:
> "Read PROGRESS.md, CLAUDE.md, and docs/TECHNICAL_SPEC.md.
> Tell me where we left off and what we are doing today."

When ending a session, give Claude this instruction:
> "Update PROGRESS.md to reflect exactly what was completed today,
> what was not completed, and what the next session must do first."

---

## PROJECT OVERVIEW

**Product:** VendTrust — NBFC compliance management platform
**Modules in scope:** M09 (User Management) + M01 (Vendor Registry)
**Stack:** Next.js 14 + Fastify + PostgreSQL + Redis + AWS
**Repo:** [YOUR GITHUB REPO URL]

**Environments:**
| Environment | URL | Purpose |
|---|---|---|
| Local | http://localhost:3000 | Development |
| Preview | [Vercel preview URL per PR] | Review each PR before merge |
| Staging | [UPDATE when set up] | Stable, mirrors production |
| Production | [UPDATE when live] | Real users |

---

## PHASE STATUS

| Phase | Status | Started | Completed |
|---|---|---|---|
| Phase 0 — Repository and tooling setup | ⬜ Not started | — | — |
| Phase 0B — GitHub and hosting setup | ⬜ Not started | — | — |
| Phase 1A — Design system (Claude Design) | ⬜ Not started | — | — |
| Phase 1B — App shell + auth design | ⬜ Not started | — | — |
| Phase 2A — M09 design | ⬜ Not started | — | — |
| Phase 2B — M01 design | ⬜ Not started | — | — |
| Phase 3A — Foundation code (monorepo + tokens) | ⬜ Not started | — | — |
| Phase 3B — Auth screens code | ⬜ Not started | — | — |
| Phase 3C — Shell and navigation code | ⬜ Not started | — | — |
| Phase 4A — M09 code | ⬜ Not started | — | — |
| Phase 4B — M01 code | ⬜ Not started | — | — |
| Phase 5 — Backend + database | ⬜ Not started | — | — |
| Phase 6 — Deploy to staging | ⬜ Not started | — | — |
| Phase 7 — Final verification | ⬜ Not started | — | — |

Status key: ⬜ Not started · 🔄 In progress · ✅ Complete · ❌ Blocked

---

## SCREEN-BY-SCREEN TRACKER

### Claude Design screens

| Screen | Name | Design | Code | PR | Deployed | Notes |
|---|---|---|---|---|---|---|
| 0 | Design system reference | ⬜ | ⬜ | ⬜ | ⬜ | |
| 1 | Login page | ⬜ | ⬜ | ⬜ | ⬜ | |
| 2 | MFA verification | ⬜ | ⬜ | ⬜ | ⬜ | |
| 3 | Password setup | ⬜ | ⬜ | ⬜ | ⬜ | |
| 4 | MFA setup | ⬜ | ⬜ | ⬜ | ⬜ | |
| 5 | App shell — normal | ⬜ | ⬜ | ⬜ | ⬜ | |
| 6 | App shell — incident banner | ⬜ | ⬜ | ⬜ | ⬜ | |
| 7 | User management list | ⬜ | ⬜ | ⬜ | ⬜ | |
| 8 | Invite user drawer | ⬜ | ⬜ | ⬜ | ⬜ | |
| 9 | Edit roles drawer | ⬜ | ⬜ | ⬜ | ⬜ | |
| 10 | Vendor list page | ⬜ | ⬜ | ⬜ | ⬜ | |
| 11 | Register vendor step 1 | ⬜ | ⬜ | ⬜ | ⬜ | |
| 12 | Register vendor step 2 | ⬜ | ⬜ | ⬜ | ⬜ | |
| 13 | Register vendor step 3 | ⬜ | ⬜ | ⬜ | ⬜ | |
| 14 | Vendor detail — overview | ⬜ | ⬜ | ⬜ | ⬜ | |
| 15 | Vendor detail — audit trail | ⬜ | ⬜ | ⬜ | ⬜ | |
| 16 | Subcontractor graph | ⬜ | ⬜ | ⬜ | ⬜ | |

---

## COMPONENT TRACKER

Track every reusable component. Built once, used everywhere.

| Component | File path | Built | Tested | Notes |
|---|---|---|---|---|
| Button | components/ui/button.tsx | ⬜ | ⬜ | |
| Badge | components/ui/badge.tsx | ⬜ | ⬜ | |
| Input | components/ui/input.tsx | ⬜ | ⬜ | |
| Avatar | components/ui/avatar.tsx | ⬜ | ⬜ | |
| Card | components/ui/card.tsx | ⬜ | ⬜ | |
| DataTable | components/ui/data-table.tsx | ⬜ | ⬜ | |
| Drawer | components/ui/drawer.tsx | ⬜ | ⬜ | |
| OtpInput | components/ui/otp-input.tsx | ⬜ | ⬜ | |
| PasswordStrength | components/ui/password-strength.tsx | ⬜ | ⬜ | |
| StepIndicator | components/ui/step-indicator.tsx | ⬜ | ⬜ | |
| MetricCard | components/ui/metric-card.tsx | ⬜ | ⬜ | |
| Tabs | components/ui/tabs.tsx | ⬜ | ⬜ | |
| AuthCard | components/ui/auth-card.tsx | ⬜ | ⬜ | |
| Logo | components/ui/logo.tsx | ⬜ | ⬜ | |
| ProgressBar | components/ui/progress-bar.tsx | ⬜ | ⬜ | |
| Sidebar | components/layout/sidebar.tsx | ⬜ | ⬜ | |
| TopBar | components/layout/top-bar.tsx | ⬜ | ⬜ | |
| Shell | components/layout/shell.tsx | ⬜ | ⬜ | |
| IncidentBanner | components/layout/incident-banner.tsx | ⬜ | ⬜ | |
| InviteUserDrawer | components/modules/users/invite-user-drawer.tsx | ⬜ | ⬜ | |
| EditRolesDrawer | components/modules/users/edit-roles-drawer.tsx | ⬜ | ⬜ | |
| AuditEntry | components/modules/audit/audit-entry.tsx | ⬜ | ⬜ | |
| GraphNode | components/modules/vendors/graph-node.tsx | ⬜ | ⬜ | |
| GraphSidePanel | components/modules/vendors/graph-side-panel.tsx | ⬜ | ⬜ | |

---

## GITHUB BRANCH TRACKER

Every piece of work lives on its own branch before merging.

| Branch | Purpose | PR # | Status | Merged |
|---|---|---|---|---|
| main | Production — always deployable | — | Protected | — |
| dev | Staging — merged features waiting for release | — | Protected | — |
| setup/monorepo | Phase 0 repo setup | — | ⬜ | ⬜ |
| setup/github-actions | CI/CD pipeline | — | ⬜ | ⬜ |
| setup/hosting | Vercel + Railway config | — | ⬜ | ⬜ |
| design/design-system | Design tokens CSS | — | ⬜ | ⬜ |
| feat/auth-screens | Screens 1–4 | — | ⬜ | ⬜ |
| feat/app-shell | Screens 5–6 | — | ⬜ | ⬜ |
| feat/m09-users | Screens 7–9 | — | ⬜ | ⬜ |
| feat/m01-vendor-list | Screen 10 | — | ⬜ | ⬜ |
| feat/m01-vendor-form | Screens 11–13 | — | ⬜ | ⬜ |
| feat/m01-vendor-detail | Screens 14–15 | — | ⬜ | ⬜ |
| feat/m01-vendor-graph | Screen 16 | — | ⬜ | ⬜ |
| feat/backend-auth | Auth API endpoints | — | ⬜ | ⬜ |
| feat/backend-m09 | Users API endpoints | — | ⬜ | ⬜ |
| feat/backend-m01 | Vendors API endpoints | — | ⬜ | ⬜ |

---

## KNOWN ISSUES AND BLOCKERS

List anything that is not working or needs attention.

| # | Issue | Severity | Status | Notes |
|---|---|---|---|---|
| — | No issues yet | — | — | — |

---

## DECISIONS LOG

Record every decision made so future sessions do not re-debate them.

| Date | Decision | Why | Who decided |
|---|---|---|---|
| — | — | — | — |

---

## SESSION LOG

A brief record of every session. Update at the END of each session.

| Session # | Date | Tool | What was done | What was NOT done | Next session starts with |
|---|---|---|---|---|---|
| — | — | — | — | — | — |
