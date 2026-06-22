# VendTrust — Master Progress Tracker
## This file is updated after EVERY session. It is the single source of truth.

**Last updated:** 2026-06-23
**Current phase:** Phase 3B — Auth screens code (in progress)
**Next action:** Build Screen 2 — MFA verification page at `src/app/(auth)/mfa/page.tsx`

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
**Repo:** [YOUR GITHUB REPO URL — add when created]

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
| Phase 0 — Repository and tooling setup | ✅ Complete | 2026-06-23 | 2026-06-23 |
| Phase 0B — GitHub and hosting setup | ⬜ Not started | — | — |
| Phase 1A — Design system (Claude Design) | ✅ Complete | 2026-06-23 | 2026-06-23 |
| Phase 1B — App shell + auth design | ✅ Complete | 2026-06-23 | 2026-06-23 |
| Phase 2A — M09 design | ✅ Complete | 2026-06-23 | 2026-06-23 |
| Phase 2B — M01 design | ✅ Complete | 2026-06-23 | 2026-06-23 |
| Phase 3A — Foundation code (monorepo + tokens) | ✅ Complete | 2026-06-23 | 2026-06-23 |
| Phase 3B — Auth screens code | 🔄 In progress | 2026-06-23 | — |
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

| Screen | Name | Design | Code | Notes |
|---|---|---|---|---|
| 0 | Design system reference | ✅ | N/A | Claude Design only, no code equivalent |
| 1 | Login page | ✅ | ✅ | `/login` — verified HTTP 200, all elements rendered |
| 2 | MFA verification | ✅ | ⬜ | Next to build — `/mfa` |
| 3 | Password setup | ✅ | ⬜ | `/password-setup` |
| 4 | MFA setup | ✅ | ⬜ | `/mfa-setup` — wider 480px card |
| 5 | App shell — normal | ✅ | ⬜ | Needs sidebar + topbar components first |
| 6 | App shell — incident banner | ✅ | ⬜ | Extends Screen 5 |
| 7 | User management list | ✅ | ⬜ | M09 |
| 8 | Invite user drawer | ✅ | ⬜ | M09 |
| 9 | Edit roles drawer | ✅ | ⬜ | M09 |
| 10 | Password setup (step indicator) | ✅ | ⬜ | Same as Screen 3 + step indicator |
| 11 | Vendor list page | ✅ | ⬜ | M01 |
| 12 | Register vendor — step 1 | ✅ | ⬜ | M01 |
| 13 | Register vendor — step 2 | ✅ | ⬜ | M01 |
| 14 | Register vendor — step 3 | ✅ | ⬜ | M01 |
| 15 | Vendor detail — overview | ✅ | ⬜ | M01 |
| 16 | Vendor detail — audit trail | ✅ | ⬜ | M01 |
| 17 | Subcontractor graph | ✅ | ⬜ | M01 — needs ReactFlow |

---

## COMPONENT TRACKER

Track every reusable component. Built once, used everywhere.

| Component | File path | Built | Notes |
|---|---|---|---|
| Button | `components/ui/button.tsx` | ⬜ | Primary variant used inline in login page — needs extraction |
| Input | `components/ui/input.tsx` | ⬜ | Email/password inputs used inline — needs extraction |
| Logo | `components/ui/logo.tsx` | ⬜ | Logo mark used inline in login page — needs extraction |
| Badge | `components/ui/badge.tsx` | ⬜ | |
| Avatar | `components/ui/avatar.tsx` | ⬜ | |
| Card | `components/ui/card.tsx` | ⬜ | |
| DataTable | `components/ui/data-table.tsx` | ⬜ | |
| Drawer | `components/ui/drawer.tsx` | ⬜ | |
| OtpInput | `components/ui/otp-input.tsx` | ⬜ | Needed for Screen 2 + 4 |
| PasswordStrength | `components/ui/password-strength.tsx` | ⬜ | Needed for Screen 3 |
| StepIndicator | `components/ui/step-indicator.tsx` | ⬜ | Needed for Screens 4, 12–14 |
| MetricCard | `components/ui/metric-card.tsx` | ⬜ | Needed for Screen 11 |
| Tabs | `components/ui/tabs.tsx` | ⬜ | |
| AuthCard | `components/ui/auth-card.tsx` | ⬜ | Wrapper used in Screens 1–4 |
| ProgressBar | `components/ui/progress-bar.tsx` | ⬜ | |
| Sidebar | `components/layout/sidebar.tsx` | ⬜ | Needed for Screen 5 |
| TopBar | `components/layout/top-bar.tsx` | ⬜ | Needed for Screen 5 |
| Shell | `components/layout/shell.tsx` | ⬜ | Needed for Screen 5 |
| IncidentBanner | `components/layout/incident-banner.tsx` | ⬜ | Needed for Screen 6 |
| InviteUserDrawer | `components/modules/users/invite-user-drawer.tsx` | ⬜ | |
| EditRolesDrawer | `components/modules/users/edit-roles-drawer.tsx` | ⬜ | |
| AuditEntry | `components/modules/audit/audit-entry.tsx` | ⬜ | |
| GraphNode | `components/modules/vendors/graph-node.tsx` | ⬜ | |
| GraphSidePanel | `components/modules/vendors/graph-side-panel.tsx` | ⬜ | |

---

## FILES CREATED — COMPLETE LOG

### Auth Session 1 (2026-06-23) — Foundation + Login Page

| # | File | Purpose |
|---|---|---|
| 1 | `package.json` (root) | Monorepo manifest, workspace scripts |
| 2 | `pnpm-workspace.yaml` | Declares apps/* and packages/* as workspace packages |
| 3 | `turbo.json` | Task graph: build ordering, caching, dev server config |
| 4 | `apps/web/package.json` | Web app dependencies and scripts |
| 5 | `apps/web/tsconfig.json` | TypeScript strict mode, @/* path alias, JSX preserve |
| 6 | `apps/web/next.config.js` | Next.js framework configuration |
| 7 | `apps/web/postcss.config.js` | PostCSS pipeline: Tailwind + Autoprefixer |
| 8 | `apps/web/tailwind.config.ts` | Design tokens: colours, fonts, shadows, radii, sizes |
| 9 | `apps/web/src/styles/globals.css` | Google Fonts, Tailwind layers, CSS custom properties |
| 10 | `apps/web/src/lib/utils.ts` | `cn()` helper (clsx + tailwind-merge) |
| 11 | `apps/web/src/app/layout.tsx` | Root HTML layout, imports globals.css |
| 12 | `apps/web/src/app/(auth)/layout.tsx` | Full-screen centred layout for auth pages |
| 13 | `apps/web/src/app/page.tsx` | Root redirect → /login (307) |
| 14 | `apps/web/src/app/(auth)/login/page.tsx` | **Login page — Screen 1** |

### Other files created

| File | Purpose |
|---|---|
| `CLAUDE.md` | Claude Code session instructions and project conventions |
| `PROGRESS.md` | This file |
| `.gitignore` | Ignores node_modules, .next, .turbo, .env files, docs/ |
| `docs/learning/README.md` | Learning docs index |
| `docs/learning/00-introduction.md` | Project overview, stack, data flow |
| `docs/learning/01-monorepo-and-tooling.md` | pnpm, Turbo config deep-dive |
| `docs/learning/02-nextjs-app-config.md` | Next.js + TypeScript + PostCSS config deep-dive |
| `docs/learning/03-styling-system.md` | Tailwind config + globals.css deep-dive |
| `docs/learning/04-nextjs-app-router.md` | App Router, layouts, route groups |
| `docs/learning/05-login-page-component.md` | Login page line-by-line explanation |
| `docs/learning/06-file-creation-order.md` | All 14 files in creation order + dependency map |

Note: `docs/` is gitignored — these files live locally only.

---

## GITHUB BRANCH TRACKER

| Branch | Purpose | PR # | Status | Merged |
|---|---|---|---|---|
| main | Production — always deployable | — | Protected | — |
| dev | Staging — merged features waiting for release | — | Protected | — |
| feat/auth-screens | Screens 1–4 (login, MFA, password, MFA setup) | — | 🔄 Active | ⬜ |
| feat/app-shell | Screens 5–6 | — | ⬜ | ⬜ |
| feat/m09-users | Screens 7–9 | — | ⬜ | ⬜ |
| feat/m01-vendor-list | Screen 11 | — | ⬜ | ⬜ |
| feat/m01-vendor-form | Screens 12–14 | — | ⬜ | ⬜ |
| feat/m01-vendor-detail | Screens 15–16 | — | ⬜ | ⬜ |
| feat/m01-vendor-graph | Screen 17 | — | ⬜ | ⬜ |
| feat/backend-auth | Auth API endpoints | — | ⬜ | ⬜ |
| feat/backend-m09 | Users API endpoints | — | ⬜ | ⬜ |
| feat/backend-m01 | Vendors API endpoints | — | ⬜ | ⬜ |

---

## KNOWN ISSUES AND BLOCKERS

| # | Issue | Severity | Status | Notes |
|---|---|---|---|---|
| 1 | `lucide-react` not installed | Low | Open | Using inline SVGs for now. Install when starting Screen 2: `pnpm add lucide-react` from `apps/web/` |
| 2 | Login page inputs not in a `<form>` tag | Low | Open | No form submission handler yet — wire up in Auth Session 2 when connecting to API |
| 3 | No packages/types source files | Medium | Open | Directory exists + node_modules installed but no `validators.ts`, `enums.ts`, `index.ts` created yet |
| 4 | No apps/api source files | Medium | Open | Directory exists but no `server.ts`, routes, or Prisma schema yet |

---

## DECISIONS LOG

| Date | Decision | Why | Who decided |
|---|---|---|---|
| 2026-06-23 | Use `src/` directory layout in `apps/web` | Separates source files from config files at the root. Cleaner as codebase grows. | Session 1 |
| 2026-06-23 | Use inline SVGs for icons instead of lucide-react | lucide-react not yet installed; inline SVGs are identical visually and avoids an install step | Session 1 |
| 2026-06-23 | Use inline styles on login page instead of Tailwind classes for colours | Design-token values are non-standard Tailwind — more readable to be explicit in the first screen | Session 1 |
| 2026-06-23 | Gitignore the entire `docs/` folder | Design specs and learning materials are local context only — not part of the deployable codebase | Session 1 |
| 2026-06-23 | Track focus state with `useState` instead of CSS `:focus` | Inputs use inline styles which cannot use CSS pseudo-classes. State-driven approach is equivalent. | Session 1 |
| 2026-06-23 | Pin `next` to exact version `14.2.3` | App Router patterns are version-sensitive; exact pin ensures reproducible builds | Session 1 |

---

## SESSION LOG

| Session # | Date | Tool | What was done | What was NOT done | Next session starts with |
|---|---|---|---|---|---|
| 1 | 2026-06-23 | Claude Code | Created all 14 foundation + login page files. Verified dev server starts, /login returns 200. Created 7 learning docs in docs/learning/. Updated CLAUDE.md, PROGRESS.md, .gitignore. | No reusable components extracted. No form submission handler. No lucide-react installed. MFA screen not started. | Install lucide-react. Build Screen 2 (MFA) at `src/app/(auth)/mfa/page.tsx`. Consider extracting AuthCard and Input as reusable components first. |
