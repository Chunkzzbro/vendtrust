# VendTrust — Session Context Files
## Copy the relevant section into a new file before each session

---

## HOW SESSION CONTEXT FILES WORK

Each session gets its own context file named:
`SESSION_[N]_[TOOL]_[WHAT].md`

Examples:
  SESSION_01_DESIGN_system-reference.md
  SESSION_02_DESIGN_auth-screens.md
  SESSION_03_CODE_foundation.md
  SESSION_04_CODE_auth-screens.md

These files live in a `sessions/` folder at the repo root.
At the START of each session, Claude reads this file FIRST.
At the END of each session, Claude updates this file with what was done.

The session file has three states:
  PLANNED — before starting
  IN PROGRESS — during the session
  COMPLETE — after the session ends

---

## TEMPLATE — copy this for every new session

---

# Session [N] — [Tool]: [What]
**Status:** PLANNED → IN PROGRESS → COMPLETE
**Date:** [fill in]
**Tool:** Claude Design / Claude Code
**Branch:** [branch name to work on]
**Depends on:** Session [previous session] must be COMPLETE first

## Context snapshot
<!-- Claude reads this to instantly know where we are -->
- Last completed: [what the previous session finished]
- Staging URL: [current Vercel URL]
- Open issues: [any known bugs or blockers]
- Design system: [LOCKED after Session 1 / IN PROGRESS]

## Goal
<!-- One sentence — what success looks like -->

## Screens / work in scope
<!-- Exact list of what will be built or designed -->
- [ ] Screen X — Name
- [ ] Component Y — Name

## Screens explicitly NOT in scope
<!-- Avoid scope creep -->
- Screen Z — will be done in Session [N+1]

## Acceptance criteria
<!-- Verifiable conditions — not feelings -->
- [ ] [specific thing that must be true]
- [ ] [specific thing that must be true]
- [ ] pnpm typecheck passes with zero errors
- [ ] Screen matches Claude Design handoff visually
- [ ] Preview URL works after merging PR

## Starting instruction for Claude
<!-- Paste this verbatim when starting the session -->

```
Read the following files before doing anything:
1. sessions/SESSION_[N]_[TOOL]_[WHAT].md (this file)
2. PROGRESS.md
3. CLAUDE.md

Confirm you have read them by stating:
- Current phase from PROGRESS.md
- What this session's goal is
- The first action you will take

Do not start work until I confirm your understanding is correct.
```

## Session log (fill in during/after session)
**Started:** [time]
**Completed:** [time]

### What was completed
- [ ] [item]

### What was NOT completed (and why)
- [item — reason]

### Issues encountered
- [any bugs, type errors, or unexpected problems]

### Next session must start by
- [first thing to do — specific, not vague]

## Files created or modified
<!-- List every file touched so the next session knows what exists -->
- [file path] — [what it does]

---

## PRE-FILLED SESSION FILES

Below are the pre-filled versions for each planned session.
Copy each one to `sessions/SESSION_[N]_[TOOL]_[WHAT].md` when you start it.

---

### SESSION 01 — CODE: Repository foundation

```markdown
# Session 01 — Code: Repository foundation
**Status:** PLANNED
**Date:**
**Tool:** Claude Code
**Branch:** setup/monorepo
**Depends on:** Nothing — this is first

## Context snapshot
- Last completed: Nothing. This is the first session.
- Staging URL: Not yet live
- Open issues: None
- Design system: Not yet started

## Goal
Set up the complete monorepo structure so every subsequent session
has a working foundation to build on.

## Work in scope
- [ ] Root package.json and pnpm workspace config
- [ ] Turborepo config
- [ ] .gitignore
- [ ] packages/types with all validators and enums
- [ ] apps/web scaffold (Next.js 14 structure)
- [ ] apps/api scaffold (Fastify structure)
- [ ] design-tokens.css with all CSS custom properties
- [ ] globals.css with font imports
- [ ] Tailwind config extended with design tokens
- [ ] utils.ts (cn, formatDate, formatRelativeTime)
- [ ] GitHub Actions CI workflow

## NOT in scope
- Any actual screen components
- Any backend logic
- Any database setup

## Acceptance criteria
- [ ] pnpm install runs without errors
- [ ] pnpm dev starts the Next.js app (even if it shows a blank page)
- [ ] /design-system route exists (even if empty)
- [ ] GitHub Actions workflow file exists and is valid YAML
- [ ] All CSS custom properties defined in design-tokens.css

## Starting instruction for Claude
Read sessions/SESSION_01_CODE_foundation.md, PROGRESS.md, and CLAUDE.md.

Use the First-Time Setup prompt from CLAUDE_CODE_LOOP_PROMPTS.md.
After setup, commit all files and push to branch setup/monorepo.
Then update this session file to COMPLETE status.

## Session log
**Started:**
**Completed:**
### What was completed
### What was NOT completed
### Issues encountered
### Next session must start by

## Files to be created
- package.json
- pnpm-workspace.yaml
- turbo.json
- .gitignore
- .github/workflows/ci.yml
- .github/PULL_REQUEST_TEMPLATE.md
- packages/types/package.json
- packages/types/src/validators.ts
- packages/types/src/enums.ts
- packages/types/src/index.ts
- apps/web/package.json
- apps/web/next.config.ts
- apps/web/tailwind.config.ts
- apps/web/tsconfig.json
- apps/web/src/styles/design-tokens.css
- apps/web/src/styles/globals.css
- apps/web/src/lib/utils.ts
- apps/api/package.json
- apps/api/tsconfig.json
- apps/api/src/index.ts
```

---

### SESSION 02 — CODE + HOSTING: GitHub setup and Vercel deploy

```markdown
# Session 02 — Code + Hosting: GitHub and Vercel setup
**Status:** PLANNED
**Date:**
**Tool:** Claude Code + browser (GitHub + Vercel + Railway)
**Branch:** setup/hosting
**Depends on:** Session 01 COMPLETE

## Context snapshot
- Last completed: Monorepo foundation built
- Staging URL: Not yet live
- Design system: Not yet started (design happens in Sessions 3–4)

## Goal
Create the GitHub repository, set up branch protection, connect Vercel
for automatic preview deployments, and set up Railway for the API.
After this session: every PR will have a live preview URL automatically.

## Work in scope
- [ ] Create GitHub repository (private)
- [ ] Push initial code from Session 01
- [ ] Set up main branch protection rules
- [ ] Connect Vercel to GitHub repo
- [ ] Configure Vercel build settings for monorepo
- [ ] Create Railway project with PostgreSQL + Redis
- [ ] Create Railway API service
- [ ] Set all environment variables
- [ ] Verify staging URL is live at Vercel URL
- [ ] Verify /health endpoint works on Railway API
- [ ] Create a test PR to verify preview deployments work
- [ ] Update PROGRESS.md with all URLs

## NOT in scope
- Any screen code
- Database schema (that comes when backend work starts)

## Acceptance criteria
- [ ] vendtrust.vercel.app loads without error
- [ ] A test PR shows a unique Vercel preview URL
- [ ] Railway API /health returns { status: 'ok' }
- [ ] GitHub Actions passes on the test PR
- [ ] Branch protection prevents direct push to main

## Starting instruction for Claude
Read sessions/SESSION_02_CODE_hosting.md, PROGRESS.md, and CLAUDE.md.

Follow GITHUB_WORKFLOW.md Section 5 for repository setup.
Follow GITHUB_WORKFLOW.md Section 8 for Vercel setup.
Follow GITHUB_WORKFLOW.md Section 9 for Railway setup.
Guide me through each step — some steps require me to act in the browser.
After completing, update PROGRESS.md with all URLs and mark Session 02 COMPLETE.
```

---

### SESSION 03 — DESIGN: Design system reference (Screen 0)

```markdown
# Session 03 — Design: Design system reference
**Status:** PLANNED
**Date:**
**Tool:** Claude Design
**Branch:** design/design-system (for the tokens CSS that comes from this)
**Depends on:** Session 01 COMPLETE (tokens CSS already exists to compare against)

## Context snapshot
- Last completed: Monorepo and hosting set up
- Staging URL: [fill in from Session 02]
- Design system status: NOT STARTED

## Goal
Approve the design system reference page in Claude Design.
This locks all visual decisions for every subsequent screen.

## Work in scope
- [ ] Screen 0 — Design system reference page
  - Colour palette display
  - Typography scale
  - All button variants
  - All badge variants
  - Form input states
  - Data table
  - Card
  - Sidebar example
  - Metric card
  - Incident banner (both states)

## NOT in scope
- Any real app screens
- Any coding work

## Acceptance criteria
- [ ] Sidebar background is #18181B (dark, warm — not black or cool-grey)
- [ ] Accent colour is #635BFF (indigo-purple, not generic blue)
- [ ] Page background is #FAFAF8 (warm off-white, not pure white)
- [ ] All 5 badge states visible and distinctly different
- [ ] Material-Critical badge uses danger colours (red tones)
- [ ] JetBrains Mono visible in the monospace section
- [ ] Incident banner shows two clearly different states (amber vs red)
- [ ] I have typed APPROVED in Claude Design
- [ ] I have exported the design tokens as tokens.css

## Post-approval action
After APPROVED:
1. Export tokens.css from Claude Design
2. Compare with apps/web/src/styles/design-tokens.css
3. Update design-tokens.css if Claude Design produced any refinements
4. Commit on branch design/design-system
5. Open PR → merge to main

## Starting instruction for Claude Design
Upload CLAUDE_DESIGN_LOOP_INSTRUCTIONS.md to the Claude Design project.
Tell Claude Design:
"Read the uploaded document fully.
Confirm you understand it by listing:
1. The page background hex value
2. The sidebar background hex value
3. The accent colour hex value
4. How many screens will be designed in total
5. What you will say after each screen is complete
Do not start designing until I confirm your answers."
```

---

### SESSION 04 — DESIGN: Auth screens (Screens 1–4)

```markdown
# Session 04 — Design: Auth screens
**Status:** PLANNED
**Date:**
**Tool:** Claude Design
**Branch:** N/A (design only — code branch is feat/auth-screens)
**Depends on:** Session 03 COMPLETE (design system APPROVED)

## Context snapshot
- Last completed: Design system reference approved and tokens exported
- Staging URL: [from Session 02]
- Design system: LOCKED

## Goal
Design and approve all 4 authentication screens in Claude Design.
Get the handoff bundle URL for each screen.

## Work in scope
- [ ] Screen 1 — Login page (APPROVED)
- [ ] Screen 2 — MFA verification (APPROVED)
- [ ] Screen 3 — Password setup (APPROVED)
- [ ] Screen 4 — MFA setup (APPROVED)
- [ ] Export handoff bundles for all 4 screens
- [ ] Note bundle URLs for Claude Code session

## NOT in scope
- Any coding
- App shell or navigation

## Acceptance criteria
- [ ] All 4 screens visually approved
- [ ] Login: warm off-white background, centred card, VendTrust logo visible
- [ ] MFA: 6 individual OTP boxes in JetBrains Mono
- [ ] Password setup: strength meter shows 4 segments, requirements checklist
- [ ] MFA setup: QR code placeholder, secret key in monospace, step indicator
- [ ] All 4 handoff bundle URLs saved in this file

## Bundle URLs (fill in after export)
Screen 1 login: [URL]
Screen 2 MFA verify: [URL]
Screen 3 password setup: [URL]
Screen 4 MFA setup: [URL]
```

---

### SESSION 05 — CODE: Auth screens (Screens 1–4)

```markdown
# Session 05 — Code: Auth screens
**Status:** PLANNED
**Date:**
**Tool:** Claude Code
**Branch:** feat/auth-screens
**Depends on:** Session 04 COMPLETE (all 4 auth handoff bundles available)

## Context snapshot
- Last completed: Auth screens designed and approved in Claude Design
- Staging URL: [from Session 02]
- Design system: CSS tokens in apps/web/src/styles/design-tokens.css
- Handoff bundles: [paste URLs from Session 04]

## Goal
Build all 4 authentication screens in Next.js with mock behaviour.
After this session: typing /auth/login in the browser shows the real designed screen.

## Work in scope
- [ ] AuthCard component (reusable card layout)
- [ ] Logo component (VendTrust wordmark)
- [ ] OtpInput component (6-box, auto-advance, backspace, paste)
- [ ] PasswordStrength component (4-segment bar + requirements checklist)
- [ ] StepIndicator component (1-2-3 progress)
- [ ] /auth/login page
- [ ] /auth/mfa page
- [ ] /auth/setup/password page
- [ ] /auth/setup/mfa page
- [ ] Auth layout (centred full-screen)
- [ ] Flow: login → mfa → dashboard (mock)
- [ ] Flow: password setup → mfa setup → dashboard (mock)

## NOT in scope
- Real API calls (mock behaviour only for now)
- App shell / dashboard (not yet built)

## Acceptance criteria
- [ ] pnpm typecheck passes with zero errors
- [ ] /auth/login loads and matches design
- [ ] Submitting any credentials redirects to /auth/mfa
- [ ] OTP boxes: typing auto-advances, backspace goes back, paste fills all
- [ ] Password strength updates in real time as user types
- [ ] Step indicator shows correct step as active
- [ ] Mobile tab through all form fields works
- [ ] PR opened on feat/auth-screens with CI passing
- [ ] Preview URL shows correct screens

## Bundle URLs
[paste from Session 04]

## Session log
**Started:**
**Completed:**
### What was completed
### What was NOT completed
### Issues encountered
### Next session must start by

## Files to be created
- apps/web/src/app/(auth)/layout.tsx
- apps/web/src/app/(auth)/login/page.tsx
- apps/web/src/app/(auth)/mfa/page.tsx
- apps/web/src/app/(auth)/setup/password/page.tsx
- apps/web/src/app/(auth)/setup/mfa/page.tsx
- apps/web/src/components/ui/auth-card.tsx
- apps/web/src/components/ui/logo.tsx
- apps/web/src/components/ui/otp-input.tsx
- apps/web/src/components/ui/password-strength.tsx
- apps/web/src/components/ui/step-indicator.tsx
```

---

### SESSION 06 — DESIGN: App shell (Screens 5–6)

```markdown
# Session 06 — Design: App shell
**Status:** PLANNED
**Date:**
**Tool:** Claude Design
**Branch:** N/A
**Depends on:** Session 03 COMPLETE (design system LOCKED)

## Work in scope
- [ ] Screen 5 — App shell normal state (APPROVED)
- [ ] Screen 6 — App shell with incident banner — all 3 states (APPROVED)
- [ ] Bundle URLs saved

## Acceptance criteria
- [ ] Sidebar is 240px, dark (#18181B), shows all navigation groups
- [ ] Active item has left border 2px #635BFF + lighter bg
- [ ] Section labels are uppercase 10px muted
- [ ] Top bar is 56px with breadcrumb left, icons right
- [ ] Incident banner: 3 visually distinct states (normal/warning/critical)
- [ ] Critical state has visible pulse indicator

## Bundle URLs
Screen 5: [URL]
Screen 6: [URL]
```

---

### SESSION 07 — CODE: App shell and navigation (Screens 5–6)

```markdown
# Session 07 — Code: App shell
**Status:** PLANNED
**Date:**
**Tool:** Claude Code
**Branch:** feat/app-shell
**Depends on:** Session 05 COMPLETE (auth screens built), Session 06 COMPLETE

## Work in scope
- [ ] Sidebar component with navigation config
- [ ] TopBar component with dynamic breadcrumbs
- [ ] IncidentBanner with 3 states + CSS pulse animation
- [ ] Shell component combining all three
- [ ] Dashboard layout wrapper
- [ ] Placeholder pages: /dashboard/vendors, /dashboard/users, /dashboard
- [ ] Navigation: clicking sidebar items changes active state correctly

## Acceptance criteria
- [ ] pnpm typecheck passes
- [ ] /dashboard/vendors shows sidebar with Vendor Registry active
- [ ] /dashboard/users shows sidebar with Users & Roles active
- [ ] Breadcrumbs update based on current route
- [ ] IncidentBanner: amber state visible, critical state shows pulse
- [ ] PR merged, Vercel preview URL shows working shell
```

---

### SESSION 08 — DESIGN: M09 screens (Screens 7–9)

```markdown
# Session 08 — Design: M09 User Management
**Status:** PLANNED
**Date:**
**Tool:** Claude Design
**Depends on:** Session 03 (design system), Session 06 (shell approved for reference)

## Work in scope
- [ ] Screen 7 — User management list (APPROVED)
- [ ] Screen 8 — Invite user drawer (APPROVED)
- [ ] Screen 9 — Edit roles drawer (APPROVED)

## Acceptance criteria
- [ ] MFA warning banner visible and uses danger colours
- [ ] Tab navigation shows correct active state
- [ ] Role badges use the correct colour per role (SysAdmin purple, CRO accent, etc.)
- [ ] MFA shield-check (success green) vs shield-x (danger red) clearly different
- [ ] Suspended user row visually de-emphasised (muted avatar + muted text)
- [ ] Drawer slides from right, overlay behind it
- [ ] Role cards: checkbox, badge, name, description in each card

## Bundle URLs
Screen 7: [URL]
Screen 8: [URL]
Screen 9: [URL]
```

---

### SESSION 09 — CODE: M09 User Management (Screens 7–9)

```markdown
# Session 09 — Code: M09 User Management
**Status:** PLANNED
**Date:**
**Tool:** Claude Code
**Branch:** feat/m09-users
**Depends on:** Session 07 COMPLETE (shell built), Session 08 COMPLETE

## Work in scope
- [ ] mock-data/users.ts (15 users, all roles, MFA states, suspension)
- [ ] Drawer component (Radix Dialog, slides from right, overlay)
- [ ] Avatar component (initials, size variants)
- [ ] Tabs component (Radix Tabs)
- [ ] User management page (/dashboard/users)
- [ ] MFA warning banner
- [ ] Client-side search filter
- [ ] InviteUserDrawer with form validation
- [ ] EditRolesDrawer pre-populated from selected user
- [ ] Success toasts on submit

## Acceptance criteria
- [ ] pnpm typecheck passes
- [ ] /dashboard/users renders with 12 users in Active tab
- [ ] MFA banner shows (2 users without MFA in mock data)
- [ ] Search "priya" → 1 result
- [ ] Invite drawer: empty submit shows all validation errors
- [ ] Invite drawer: valid submit shows toast, closes drawer
- [ ] Edit drawer: pre-populates roles from selected user
- [ ] PR merged, preview URL accessible
```

---

### SESSIONS 10–16 — M01 Vendor Registry

```markdown
# Session 10 — Design: M01 Vendor List and Form (Screens 10–13)
Depends on: Session 03 (design system)
Screens: 10 (vendor list), 11 (step 1), 12 (step 2), 13 (step 3 review)

# Session 11 — Code: M01 Vendor List (Screen 10)
Branch: feat/m01-vendor-list
Depends on: Session 07 (shell), Session 10 (design)

# Session 12 — Code: M01 Vendor Registration Form (Screens 11–13)
Branch: feat/m01-vendor-form
Depends on: Session 11 COMPLETE

# Session 13 — Design: M01 Vendor Detail and Graph (Screens 14–16)
Depends on: Session 03 (design system)

# Session 14 — Code: M01 Vendor Detail Page (Screens 14–15)
Branch: feat/m01-vendor-detail
Depends on: Session 12 COMPLETE, Session 13 COMPLETE

# Session 15 — Code: M01 Subcontractor Graph (Screen 16)
Branch: feat/m01-vendor-graph
Depends on: Session 14 COMPLETE, Session 13 COMPLETE

# Session 16 — Final verification
Branch: N/A (testing and bug fixes on any branch needed)
Depends on: Sessions 11–15 all COMPLETE
Goal: Run all flows, fix all issues, confirm staging URL shows complete M01+M09
```

---

## THE END-OF-SESSION UPDATE PROMPT

At the end of EVERY session, give Claude this prompt:

```
Update the session file for this session to COMPLETE status.
Fill in:
- What was completed (check off the checkboxes)
- What was NOT completed and why
- Any issues encountered
- What the next session must start with (be specific)
- List of all files created or modified

Then update PROGRESS.md:
- Update the phase status for what we completed today
- Update the screen tracker rows for any screens designed or built
- Update the component tracker for any components built
- Update the branch tracker with the PR number
- Add a row to the session log

Then commit these two files:
git add sessions/SESSION_[N]_[TOOL]_[WHAT].md PROGRESS.md
git commit -m "docs(progress): session [N] complete — [one-line summary]"
git push origin [current branch]
```
