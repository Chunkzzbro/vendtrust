# VendTrust — GitHub Workflow and Hosting Guide
## How real software teams manage code, reviews, and deployments

---

## 1. Why we host from day one

Yes, this is exactly what professional software teams do.
In 2026 enterprise-level projects, having only a local environment and a
live server is no longer sufficient. Even a minor error can lead to massive
business losses. Managing branches through an environment pipeline establishes
strict checkpoints. Each branch is typically deployed to a separate server
with unique URLs, allowing different stakeholders to test the system within
their specific roles.

For VendTrust, hosting from day one gives you:
- A real URL to share with anyone ("here is what I built today")
- Automatic preview deployments — every PR gets its own URL
- Catches environment bugs early (things that work locally but fail in deployment)
- Teaches you the full SDLC, not just coding
- Forces discipline — if CI fails, you cannot merge

---

## 2. The branching strategy — GitHub Flow

We use **GitHub Flow**, not Git Flow. GitHub Flow is perfect for modern teams
who need to move fast. The core principle is a single golden rule: anything in
the main branch must always be deployable. You create a branch from main, make
your changes, open a pull request, get it reviewed, merge it back to main, and
deploy immediately.

### Our branch structure

```
main          ← always deployable, always what is on staging
  │
  ├── dev     ← integration branch, auto-deployed to staging preview
  │
  ├── feat/auth-screens          ← feature branch for screens 1–4
  ├── feat/app-shell             ← feature branch for screens 5–6
  ├── feat/m09-users             ← feature branch for screens 7–9
  ├── feat/m01-vendor-list       ← feature branch for screen 10
  └── feat/m01-vendor-detail     ← feature branch for screens 14–15
```

### Branch naming rules

```
feat/      — new feature or screen        feat/m01-vendor-list
fix/       — bug fix                      fix/otp-input-backspace
design/    — design token changes         design/update-badge-colours
setup/     — infrastructure changes       setup/github-actions
docs/      — documentation only           docs/update-progress-tracker
refactor/  — code improvement, no new behaviour
```

### The golden rules

1. **Never commit directly to main.** Every change goes through a PR.
2. **Never commit directly to dev.** Feature branches merge to dev via PR.
3. **main is always deployable.** If CI fails on a PR, do not merge.
4. **Branches are short-lived.** One screen or one feature per branch.
   Delete the branch immediately after merging.
5. **Small commits, clear messages.** See commit message format below.

---

## 3. Commit message format

Every commit message follows this format:

```
type(scope): short description

[optional longer description if needed]
```

Types:
```
feat     — adds a new feature or screen
fix      — fixes a bug
style    — CSS or styling changes only (no logic change)
refactor — code restructure, no behaviour change
test     — adds or updates tests
docs     — documentation only
chore    — tooling, config, dependencies
```

Examples:
```
feat(auth): add login page with email and password form
feat(m09): implement invite user drawer with role selection
fix(otp-input): backspace now correctly moves to previous box
style(badge): update material-critical to correct danger colours
chore(deps): add reactflow and framer-motion packages
docs(progress): update progress tracker after screen 7 completion
```

---

## 4. The complete workflow for each screen

This is what you do for every single screen, every time. Follow it exactly.

### Step 1 — Create your branch

Open your terminal, make sure you are on main, pull the latest:
```bash
git checkout main
git pull origin main
git checkout -b feat/[screen-name]
```

Example:
```bash
git checkout -b feat/auth-screens
```

### Step 2 — Build the screen

Run Claude Code with the appropriate prompt from CLAUDE_CODE_LOOP_PROMPTS.md.
Make sure the screen works in your browser before committing.

### Step 3 — Commit your work

```bash
git add .
git commit -m "feat(auth): add login, MFA, password setup, and MFA setup screens"
```

For bigger features with multiple commits:
```bash
git commit -m "feat(auth): add login page with form validation"
git commit -m "feat(auth): add MFA verification with OTP input component"
git commit -m "feat(auth): add password setup with strength meter"
git commit -m "feat(auth): add MFA setup with QR code display"
```

### Step 4 — Push to GitHub

```bash
git push origin feat/auth-screens
```

### Step 5 — Open a Pull Request on GitHub

Go to github.com/[your-username]/vendtrust.
You will see a banner: "feat/auth-screens had recent pushes. Compare & pull request."
Click it.

Fill in the PR template (see Section 6 below).
Set base branch to `main`.
Click "Create pull request".

### Step 6 — Wait for CI to pass

GitHub Actions will automatically run:
- TypeScript type check (`pnpm typecheck`)
- ESLint (`pnpm lint`)
- Vitest tests (`pnpm test`)
- Build check (`pnpm build`)

Vercel will automatically create a preview deployment.
You will see a preview URL in the PR comments: "Visit Preview: https://vendtrust-abc123.vercel.app"

### Step 7 — Review and merge

If all checks pass:
- Click "Merge pull request"
- Click "Confirm merge"
- Click "Delete branch" (always delete after merging)

Merging to main triggers the production/staging deployment automatically.

### Step 8 — Update PROGRESS.md

Update the screen tracker row, the branch tracker, and the session log.
Commit directly to main (this is the one exception — docs updates):
```bash
git checkout main
git pull origin main
# edit PROGRESS.md
git add PROGRESS.md
git commit -m "docs(progress): mark screen 1-4 as complete and deployed"
git push origin main
```

---

## 5. Setting up the repository

Do this ONCE before any other work.

### Create the GitHub repository

1. Go to github.com and click "New repository"
2. Name: `vendtrust`
3. Description: "NBFC compliance management platform — M01 and M09 MVP"
4. Visibility: **Private** (compliance product — keep it private)
5. Do NOT initialise with README (we will push our own)
6. Click "Create repository"

### Push your initial code

```bash
cd vendtrust   # your project folder
git init
git add .
git commit -m "chore: initial repository setup"
git branch -M main
git remote add origin https://github.com/[your-username]/vendtrust.git
git push -u origin main
```

### Protect the main branch

Go to: Settings → Branches → Add branch protection rule

Branch name pattern: `main`
Check these boxes:
- ✅ Require a pull request before merging
- ✅ Require status checks to pass before merging
  - Add: `typecheck`, `lint`, `test` (these will appear after first CI run)
- ✅ Require branches to be up to date before merging
- ✅ Do not allow bypassing the above settings

Click "Save changes".

Now nobody (not even you) can push directly to main. Everything goes through PRs.

---

## 6. PR template

Create this file in your repo at `.github/PULL_REQUEST_TEMPLATE.md`:

```markdown
## What this PR does
<!-- One sentence describing the change -->

## Screens completed
<!-- List the screen numbers and names from PROGRESS.md -->
- [ ] Screen X — Name
- [ ] Screen Y — Name

## How to test
<!-- Exact steps to verify the change works -->
1. Run `pnpm dev`
2. Navigate to [URL]
3. Do [action]
4. Expected: [result]

## Design checklist
- [ ] Matches Claude Design handoff (visually verified)
- [ ] All colours use CSS custom properties (no hardcoded hex)
- [ ] JetBrains Mono used for all regulatory identifiers
- [ ] Keyboard navigation works (tabbed through all interactive elements)
- [ ] No hardcoded colours or spacing values

## Code checklist
- [ ] `pnpm typecheck` passes with zero errors
- [ ] `pnpm lint` passes with zero warnings
- [ ] No `any` types added
- [ ] No secrets or credentials in code
- [ ] All inputs validated (if applicable)
- [ ] PROGRESS.md updated

## Preview URL
<!-- Paste the Vercel preview URL here after CI runs -->

## Screenshots
<!-- Optional but helpful — especially for visual changes -->
```

---

## 7. GitHub Actions CI pipeline

Create `.github/workflows/ci.yml`:

```yaml
name: CI

on:
  push:
    branches: [main, dev]
  pull_request:
    branches: [main, dev]

jobs:
  typecheck:
    name: TypeScript
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v3
        with:
          version: 9
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'pnpm'
      - run: pnpm install --frozen-lockfile
      - run: pnpm typecheck
        working-directory: .

  lint:
    name: ESLint
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v3
        with:
          version: 9
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'pnpm'
      - run: pnpm install --frozen-lockfile
      - run: pnpm lint

  test:
    name: Tests
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v3
        with:
          version: 9
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'pnpm'
      - run: pnpm install --frozen-lockfile
      - run: pnpm test

  build:
    name: Build check
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v3
        with:
          version: 9
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'pnpm'
      - run: pnpm install --frozen-lockfile
      - run: pnpm build
        working-directory: apps/web
        env:
          NEXT_PUBLIC_API_URL: http://localhost:3001
```

---

## 8. Hosting setup — Vercel (frontend)

### Connect to Vercel

1. Go to vercel.com and sign in with your GitHub account
2. Click "Add New Project"
3. Import your `vendtrust` repository
4. Configure:
   - **Framework Preset:** Next.js
   - **Root Directory:** `apps/web`
   - **Build Command:** `cd ../.. && pnpm build --filter @vendtrust/web`
   - **Output Directory:** `.next`
   - **Install Command:** `cd ../.. && pnpm install`
5. Environment variables:
   ```
   NEXT_PUBLIC_API_URL = https://[your-railway-api-url]
   ```
6. Click "Deploy"

### What Vercel does automatically

Every push to `main` → deploys to your production/staging URL.
Every pull request → creates a unique preview URL.
Preview URLs look like: `https://vendtrust-git-feat-auth-screens.vercel.app`

You will see the preview URL appear as a comment on your GitHub PR within 2–3 minutes of pushing.

### The URL strategy

| Branch | URL | When to share |
|---|---|---|
| main (every merge) | `vendtrust.vercel.app` or custom domain | Your stable, shareable URL |
| PR preview | `vendtrust-git-feat-xxx.vercel.app` | Share for review before merging |

---

## 9. Hosting setup — Railway (backend + database)

### Why Railway for development

Railway is the fastest way to get a real PostgreSQL database and a Node.js API running in the cloud without managing servers. It is free for small usage, takes 5 minutes to set up, and gives you a real hosted URL immediately.

### Setup steps

1. Go to railway.app and sign in with GitHub
2. Click "New Project" → "Empty Project"
3. Add services:

**PostgreSQL:**
- Click "+ New" → "Database" → "PostgreSQL"
- Railway auto-provisions a Postgres 16 instance
- Click on the service → "Variables" tab
- Copy the `DATABASE_URL` value — you will need this

**Redis:**
- Click "+ New" → "Database" → "Redis"
- Copy the `REDIS_URL` value

**Node.js API:**
- Click "+ New" → "GitHub Repo"
- Select your `vendtrust` repo
- Root directory: `apps/api`
- Start command: `node dist/index.js`
- Build command: `pnpm install && pnpm build`

**Environment variables for the API service:**
```
DATABASE_URL         = [from PostgreSQL service]
REDIS_URL            = [from Redis service]
NODE_ENV             = development
PORT                 = 3001
CORS_ORIGIN          = https://vendtrust.vercel.app
JWT_ACCESS_SECRET    = [generate a random 64-char string]
JWT_REFRESH_SECRET   = [generate a different random 64-char string]
```

To generate random secrets (run in your terminal):
```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

4. Deploy — Railway auto-deploys every time you push to main
5. Copy your Railway API URL (looks like `https://vendtrust-api.up.railway.app`)
6. Add it to Vercel as `NEXT_PUBLIC_API_URL`

### What the deployment chain looks like

```
You push code → GitHub receives it
         ↓
GitHub Actions runs CI (typecheck + lint + test + build)
         ↓ (if all pass)
Vercel auto-deploys frontend to preview URL
Railway auto-deploys backend
         ↓ (when PR is merged to main)
Vercel updates the main production URL
Railway updates the main API
```

---

## 10. The environment variable flow

Never hardcode values. Here is where each value lives:

| Variable | Where set | Used by |
|---|---|---|
| `NEXT_PUBLIC_API_URL` | Vercel dashboard | Next.js frontend |
| `DATABASE_URL` | Railway dashboard | Fastify backend |
| `REDIS_URL` | Railway dashboard | Fastify backend |
| `JWT_ACCESS_SECRET` | Railway dashboard | Fastify backend |
| `JWT_REFRESH_SECRET` | Railway dashboard | Fastify backend |
| `NODE_ENV` | Railway dashboard | Both |

Local development: copy these to `apps/api/.env.local` and `apps/web/.env.local`.
Both files are in `.gitignore` — they never get committed.

---

## 11. Checking your deployment

After every merge to main, verify deployment:

**Frontend (Vercel):**
```
https://vendtrust.vercel.app/design-system
```
This page requires no auth and shows the design system.
If it loads, your frontend deployment worked.

**Backend (Railway):**
```
https://[your-railway-url]/health
```
Create a `/health` route in Fastify that returns `{ status: 'ok', timestamp: Date.now() }`.
If it returns OK, your backend deployment worked.

---

## 12. What to do when CI fails

If GitHub Actions shows a red X on your PR:

1. Click on the failing check to see the error log
2. Common errors and fixes:

**TypeScript error:**
```
Error: Property 'X' does not exist on type 'Y'
Fix: Go to the file and line indicated, fix the type
Then: git add . && git commit -m "fix(types): resolve type error on X" && git push
```

**ESLint error:**
```
Error: 'X' is defined but never used
Fix: Remove the unused variable, or use it
```

**Build error:**
```
Error: Module not found: Can't resolve './X'
Fix: Check the import path — probably a typo or missing file
```

After fixing, push again. CI reruns automatically on the same PR.
You do not need to close and reopen the PR.

---

## 13. How to roll back if something breaks

If you merge a PR and the site breaks:

**Option 1 — Revert the merge (preferred):**
```bash
git checkout main
git pull origin main
git revert -m 1 HEAD  # creates a new commit that undoes the merge
git push origin main
```
This creates a revert commit — the broken code is undone but history is preserved.

**Option 2 — In Vercel (instant):**
Go to vercel.com → your project → Deployments tab.
Find the last working deployment. Click the three dots → "Promote to Production".
The site reverts instantly without touching code.

---

## 14. Daily workflow rhythm

This is the pattern you will develop:

**Morning:**
1. `git checkout main && git pull origin main` — start fresh
2. Read PROGRESS.md — know where you are
3. `git checkout -b feat/[todays-screen]` — create branch
4. Open Claude Design (if designing) OR VS Code with Claude Code (if coding)

**During the session:**
- Build the screen
- Test it locally
- Commit frequently (at least after each major piece works)

**End of session:**
1. Push your branch: `git push origin feat/[todays-screen]`
2. Open a PR on GitHub
3. Wait for CI to pass
4. Check the Vercel preview URL
5. Merge if everything looks good
6. Update PROGRESS.md

**Never:**
- End a session without committing (lost work is demoralising)
- Merge a PR with failing CI
- Commit directly to main
- Leave branches open longer than one session
