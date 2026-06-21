# VendTrust — Focused build plan: M01 and M09
## Design → Code → Host

**Version:** 2.0 — Focused MVP (M01 + M09 only)
**Date:** 2026-06-12
**Purpose:** Learn the full stack end-to-end on two modules before scaling
to the remaining eight. Everything here is self-contained and deployable.

---

## 1. Design references and what we are learning from them

Before writing a single prompt, it helps to understand what the best products
in this category do and why it works. Here is the competitive analysis.

### Stripe dashboard
**What it does right:** Opens with one number — total volume. No competing
widgets. The left column shows gross volume, net volume, successful payments.
Everything else is one click away, never in your face. The colour system is
minimal: green for successful, red only for failed payments. Status is
communicated through colour, never decoration.
**What we take from it:** The vendor list page opens with four metric cards
at the top answering one question — "how many vendors do I have and are they
compliant?" Everything else is in the table below.

### Mercury (fintech banking)
**What it does right:** Clean, high-contrast layout. Left sidebar always
visible, never collapsed. Data is dense but never cluttered. The typography
does the heavy lifting — no decorative elements. Trust is communicated through
restraint, not through visual complexity.
**What we take from it:** Our sidebar follows the same pattern — always open,
never icon-only, labels always visible. Compliance professionals are not
learning icon meanings under deadline pressure.

### Linear (project management)
**What it does right:** Dark sidebar, light content area. Works with opacities
of black and white rather than colour ramps — this creates visual hierarchy
without needing many colours. Sidebar items are compact but readable. The
active state is a subtle accent, not a filled pill that screams for attention.
**What we take from it:** Our sidebar is the Linear sidebar. Dark background,
accent-coloured left border on the active item, 14px labels, compact rows.

### Vanta (compliance automation — our closest competitor)
**What it does right:** Clean UI, well-organised control monitoring, progress
indicators that show compliance percentage. Good use of status colours.
**What it does wrong:** Can feel overwhelming on first open — "a lot of
surface area." Alert fatigue from over-flagging. Policy templates feel
generic. The UI is functional but not always intuitive.
**What we take from it and improve:** We use the same structural pattern
(control list + status badges + posture score) but apply Stripe's restraint
principle — show the most important number first, let the user drill down.
No alert fatigue — only flag things that actually need attention.

### Drata (compliance automation — our second closest competitor)
**What it does right:** Polished UI, real-time control status, strong visual
hierarchy. Known for good design in this category.
**What it does wrong:** Steep learning curve, complex for non-technical users,
some users report needing to constantly triage the dashboard.
**What we take from it:** The depth of real-time control monitoring. But we
simplify the dashboard — the CO sees their tasks first, not a wall of controls.

### The design formula we are applying
From Stripe: restraint in colour — only meaningful colour.
From Mercury: trust through typography and layout, not decoration.
From Linear: the dark sidebar + light content split.
From Vanta: the structural pattern for compliance monitoring.
Against Drata: simplicity over depth for the primary view.

Result: a compliance dashboard that feels like it was designed for the person
using it, not for a product screenshot.

---

## 2. The focused scope — M09 and M01 only

### Why this order
M09 (User Management and RBAC) must be built first because:
- Authentication gates every other screen
- Role definitions determine what any user can see
- Without a login, nothing else is accessible

M01 (Vendor Registry) is built second because:
- It is the foundational data module — everything else references a vendor
- It is also the most representative module — it has a list, a form, a detail
  page, and a graph. These four patterns repeat across the entire product.
- Get M01 right and every other module is a variation of what you already know.

### Screens for M09
1. Login page
2. MFA entry screen
3. Password setup (first login)
4. User management list (SysAdmin view)
5. Invite user drawer
6. Edit user roles drawer

### Screens for M01
7. Vendor list page
8. Register vendor form (3-step)
9. Vendor detail page — Overview tab
10. Vendor detail page — Audit trail tab
11. Subcontractor graph view (inside Overview tab)

---

## 3. Libraries — complete list

### Frontend (apps/web)
Every library listed here has a specific reason. None are optional.

```json
{
  "dependencies": {
    "next": "14.2.x",
    "react": "18.3.x",
    "react-dom": "18.3.x",
    "typescript": "5.4.x",

    "tailwindcss": "3.4.x",
    "@tailwindcss/forms": "0.5.x",
    "@tailwindcss/typography": "0.5.x",

    "class-variance-authority": "0.7.x",
    "clsx": "2.1.x",
    "tailwind-merge": "2.3.x",

    "lucide-react": "0.378.x",

    "@radix-ui/react-dialog": "1.0.x",
    "@radix-ui/react-dropdown-menu": "2.0.x",
    "@radix-ui/react-select": "2.0.x",
    "@radix-ui/react-tabs": "1.0.x",
    "@radix-ui/react-tooltip": "1.0.x",
    "@radix-ui/react-avatar": "1.0.x",
    "@radix-ui/react-checkbox": "1.1.x",
    "@radix-ui/react-label": "2.0.x",
    "@radix-ui/react-popover": "1.0.x",
    "@radix-ui/react-separator": "1.0.x",
    "@radix-ui/react-slot": "1.0.x",
    "@radix-ui/react-switch": "1.0.x",
    "@radix-ui/react-toast": "1.2.x",

    "@tanstack/react-query": "5.28.x",
    "@tanstack/react-table": "8.15.x",

    "react-hook-form": "7.51.x",
    "@hookform/resolvers": "3.3.x",
    "zod": "3.22.x",

    "zustand": "4.5.x",

    "framer-motion": "11.0.x",

    "reactflow": "11.11.x",

    "date-fns": "3.6.x",

    "axios": "1.6.x",

    "next-auth": "5.0.0-beta.x",
    "otplib": "12.0.x",
    "qrcode": "1.5.x"
  },
  "devDependencies": {
    "@types/node": "20.x",
    "@types/react": "18.x",
    "@types/react-dom": "18.x",
    "@types/qrcode": "1.5.x",
    "eslint": "8.x",
    "eslint-config-next": "14.x",
    "prettier": "3.x",
    "prettier-plugin-tailwindcss": "0.5.x",
    "vitest": "1.x",
    "@vitejs/plugin-react": "4.x",
    "@testing-library/react": "15.x",
    "@testing-library/user-event": "14.x",
    "playwright": "1.43.x"
  }
}
```

**Why each library:**
- `@tanstack/react-table` — powers the vendor data table with sort, filter,
  pagination, and row selection. Much cleaner than building a table from scratch.
- `reactflow` — renders the subcontractor dependency graph (M01 US-002).
  Purpose-built for node-edge graphs with drag, zoom, and custom node renderers.
- `framer-motion` — smooth page transitions, sidebar animation, drawer
  open/close. Makes the product feel polished, not snappy.
- `next-auth` — handles the authentication session, CSRF, and cookie management.
  We still use our own JWT logic but next-auth manages the session client-side.
- `otplib` + `qrcode` — TOTP MFA generation and QR code display for the
  authenticator app setup screen.
- `date-fns` — all date formatting in Indian format (DD-MMM-YYYY) and
  IST timezone handling.
- `class-variance-authority` — typed component variants. Defines Button as
  having `variant: primary | secondary | ghost | destructive` with proper
  TypeScript inference.
- Radix UI primitives — the accessible component foundations that shadcn/ui
  is built on. We use them directly for maximum control.

### Backend (apps/api)
```json
{
  "dependencies": {
    "fastify": "4.26.x",
    "@fastify/cors": "9.0.x",
    "@fastify/helmet": "11.1.x",
    "@fastify/rate-limit": "9.1.x",
    "@fastify/multipart": "8.1.x",
    "@fastify/cookie": "9.3.x",

    "typescript": "5.4.x",

    "@prisma/client": "5.12.x",

    "zod": "3.22.x",

    "jose": "5.2.x",

    "bcrypt": "5.1.x",
    "@types/bcrypt": "5.0.x",

    "otplib": "12.0.x",

    "ioredis": "5.3.x",

    "bullmq": "5.4.x",

    "@aws-sdk/client-s3": "3.x",
    "@aws-sdk/s3-request-presigner": "3.x",
    "@aws-sdk/client-ses": "3.x",
    "@aws-sdk/client-secrets-manager": "3.x",

    "nanoid": "5.0.x",

    "pino": "9.0.x",
    "pino-pretty": "11.0.x"
  },
  "devDependencies": {
    "prisma": "5.12.x",
    "ts-node": "10.x",
    "tsx": "4.x",
    "vitest": "1.x",
    "supertest": "7.x",
    "@types/supertest": "6.x"
  }
}
```

### Shared (packages/types)
```json
{
  "dependencies": {
    "zod": "3.22.x"
  },
  "devDependencies": {
    "typescript": "5.4.x"
  }
}
```

---

## 4. Hosting — complete setup

### Development and staging: GitHub + Vercel (frontend) + Railway (backend)
During learning and development, use free-tier services so you can iterate fast
without AWS costs.

| Service | What | Cost |
|---|---|---|
| GitHub | Source code, CI, PR previews | Free |
| Vercel | Next.js frontend hosting | Free tier |
| Railway | Fastify API + PostgreSQL + Redis | Free tier ($5/mo after) |
| Cloudflare R2 | Document storage (S3-compatible, free 10GB) | Free tier |

**Important:** For development, Vercel is fine. For production with real NBFC
data, you must move to AWS ap-south-1 as specified in TECHNICAL_SPEC.md because
of India data residency requirements. The development environment has no real
customer data so Vercel/Railway are acceptable for learning.

### Production: AWS ap-south-1 (as specified in TECHNICAL_SPEC.md)
This does not change. When you deploy with real NBFC data:
- Frontend: AWS CloudFront + S3 (static export) or ECS Fargate + ALB
- Backend: ECS Fargate (ap-south-1)
- Database: RDS PostgreSQL (ap-south-1)
- Cache: ElastiCache Redis (ap-south-1)
- Storage: S3 (ap-south-1) with SSE-KMS

### GitHub repository structure
```
github.com/[your-org]/vendtrust
├── .github/
│   ├── workflows/
│   │   ├── ci.yml          — lint + typecheck + test on every PR
│   │   ├── deploy-dev.yml  — auto-deploy to Vercel/Railway on merge to dev
│   │   └── deploy-prod.yml — manual trigger only, deploys to AWS
│   └── PULL_REQUEST_TEMPLATE.md
├── apps/
│   ├── web/                — Next.js frontend
│   └── api/                — Fastify backend
├── packages/
│   └── types/              — Shared Zod schemas and TypeScript types
├── infra/
│   └── terraform/          — AWS infrastructure (used for prod only)
├── docs/
│   ├── TECHNICAL_SPEC.md
│   ├── TECH_STACK_DECISIONS.md
│   ├── DESIGN_BRIEF.md
│   └── FRS.md
├── design/
│   └── handoffs/           — Claude Design export bundles
├── CLAUDE.md
├── package.json            — Workspace root (pnpm workspaces)
├── pnpm-workspace.yaml
└── turbo.json              — Turborepo for monorepo build orchestration
```

### Package manager: pnpm + Turborepo
Use pnpm (not npm or yarn) — faster installs, strict dependency isolation,
built for monorepos. Turborepo orchestrates builds across workspaces.

---

## 5. Claude Design — complete session plan for M09 and M01

### Before opening Claude Design
Ensure you have these files ready:
- `docs/DESIGN_BRIEF.md` (already created)
- This document open for reference
- A colour palette image (optional but helpful — you can use Coolors.co to
  generate the VendTrust palette first and screenshot it)

---

### Design System Setup prompt (paste this once during onboarding)

```
I am building VendTrust — a B2B compliance management platform for Indian
NBFC financial compliance teams. I am setting up the design system that
will be used for all screens. Read this brief carefully and create a
complete design system from it.

PRODUCT CONTEXT
VendTrust is used by Chief Risk Officers, Compliance Officers, and IT Risk
Managers working under strict regulatory deadlines. It is not a consumer
app. Design references: Stripe (restraint, colour only for status), Linear
(dark sidebar, opacities for hierarchy), Mercury (trust through typography),
Vanta (compliance monitoring patterns). Against: Drata (too complex primary
view), generic SaaS blue (too common, no differentiation).

COLOUR SYSTEM
Base palette (warm neutrals — not cool greys):
  --color-bg-base: #FAFAF8          (page background)
  --color-bg-surface: #F5F4F0       (card background)
  --color-bg-elevated: #EEECEA      (elevated surface / secondary bg)
  --color-border-subtle: rgba(28,25,23,0.08)
  --color-border-default: rgba(28,25,23,0.14)
  --color-border-strong: rgba(28,25,23,0.24)
  --color-text-primary: #1C1917
  --color-text-secondary: #57534E
  --color-text-tertiary: #A8A29E
  --color-text-inverse: #FAFAF8

Sidebar (dark):
  --color-sidebar-bg: #18181B
  --color-sidebar-text: #E4E4E7
  --color-sidebar-text-muted: #71717A
  --color-sidebar-border: rgba(255,255,255,0.08)
  --color-sidebar-hover: rgba(255,255,255,0.06)
  --color-sidebar-active-bg: rgba(99,91,255,0.15)
  --color-sidebar-active-border: #635BFF

Brand accent (indigo-purple):
  --color-accent: #635BFF
  --color-accent-hover: #4F46E5
  --color-accent-subtle: #EEF2FF
  --color-accent-text: #4338CA

Status colours (semantic only — never decorative):
  Success:  bg #ECFDF5  border #6EE7B7  text #065F46
  Warning:  bg #FFFBEB  border #FCD34D  text #92400E
  Danger:   bg #FEF2F2  border #FCA5A5  text #991B1B
  Info:     bg #EFF6FF  border #93C5FD  text #1E40AF
  Neutral:  bg #F5F4F0  border #D6D3D1  text #57534E

TYPOGRAPHY
Primary font: Inter (load from Google Fonts)
Mono font: JetBrains Mono (for PAN, CIN, GSTIN, Vendor IDs, hashes)

Type scale:
  --text-xs: 11px / 1.5 / 400
  --text-sm: 13px / 1.5 / 400
  --text-base: 14px / 1.6 / 400     (default body / table content)
  --text-md: 15px / 1.5 / 400
  --text-lg: 18px / 1.4 / 500       (section headings)
  --text-xl: 22px / 1.3 / 500       (page headings)
  --text-2xl: 28px / 1.2 / 500      (display numbers e.g. posture score)
  --text-mono-sm: 12px / 1.4 / 400  (regulatory identifiers)
  --text-mono-base: 13px / 1.4 / 400

SPACING
Base: 4px grid
--space-1: 4px   --space-2: 8px   --space-3: 12px  --space-4: 16px
--space-5: 20px  --space-6: 24px  --space-8: 32px  --space-10: 40px
--space-12: 48px --space-16: 64px

BORDER RADIUS
--radius-sm: 4px   (badges, chips, inputs)
--radius-md: 6px   (buttons, dropdowns)
--radius-lg: 8px   (cards, panels, modals)
--radius-xl: 12px  (large cards, sheet drawers)

SHADOWS
--shadow-sm: 0 1px 2px rgba(0,0,0,0.05)
--shadow-md: 0 2px 8px rgba(0,0,0,0.08)
--shadow-lg: 0 8px 24px rgba(0,0,0,0.10)

COMPONENT SPECIFICATIONS

Button variants:
  Primary: bg accent, white text, radius-md, px-4 py-2
    Hover: bg accent-hover, scale(1.01)
    Active: scale(0.99)
    Disabled: opacity 40%, no pointer
  Secondary: bg surface, border-default, text-primary
    Hover: bg elevated
  Ghost: transparent, no border, text-secondary
    Hover: bg elevated
  Destructive: bg danger-bg, border danger-border, text danger-text
    Hover: bg #FEE2E2

Badge variants (pill, radius-sm, text-xs, px-2 py-0.5, font-medium):
  Compliant:      bg success-bg, border success-border, text success-text
  Attention:      bg warning-bg, border warning-border, text warning-text
  Non-compliant:  bg danger-bg, border danger-border, text danger-text
  Not applicable: bg neutral-bg, border neutral-border, text neutral-text
  Unassessed:     bg transparent, border dashed border-default, text-tertiary
  Draft:          bg neutral-bg, border neutral-border, text-tertiary
  Active:         bg success-bg, border success-border, text success-text
  Exited:         bg neutral-bg, border neutral-border, text-tertiary, line-through

Materiality tier badges:
  Material-Critical: bg danger-bg border danger-border text danger-text
  Material-High:     bg warning-bg border warning-border text warning-text
  Material-Medium:   bg info-bg border info-border text info-text
  Non-Material:      bg success-bg border success-border text success-text
  Unassessed:        bg transparent border dashed border-default text-tertiary

Form input:
  Height: 36px
  Border: 1px border-default, radius-sm
  Padding: px-3
  Focus: border accent, ring 2px accent at 20% opacity
  Error: border danger-border, ring 2px danger at 20% opacity
  Error message: text-xs text-danger-text, margin-top 4px
  Placeholder: text-tertiary

Data table:
  Header: bg elevated, border-bottom border-subtle, text-xs uppercase
    tracking-wide text-tertiary, px-4 py-3
  Row: bg surface, border-bottom border-subtle, px-4 py-3 text-sm
  Row hover: bg elevated
  Row selected: bg accent-subtle, left border 2px accent
  Sortable header: shows chevron icon on hover/active

Sidebar:
  Width: 240px fixed
  Background: sidebar-bg
  Padding: px-3 py-4
  Logo area: h-12 px-3 border-bottom sidebar-border, mb-4
  Section label: text-xs text-sidebar-text-muted uppercase tracking-wider
    px-3 mb-1 mt-5
  Item: flex items-center gap-2.5 px-3 py-2 rounded-md text-sm
    text-sidebar-text cursor-pointer
    Hover: sidebar-hover bg
    Active: sidebar-active-bg, left border 2px sidebar-active-border
  Icon: 16px, lucide-react, aria-hidden

Card:
  bg surface, border border-subtle, radius-lg, shadow-sm

Now build the complete design system as a browsable reference page showing:
1. The full colour palette with all tokens labelled
2. Every component in every state (side by side)
3. The typography scale with example text
4. Sample data table with 3 rows showing different status states
5. A sidebar example with all navigation items

I will review and approve this before we design any screens.
```

---

### Design Session 1 — App shell, login, MFA

```
Design system is approved. Now designing the authentication screens and
the persistent app shell. These are the foundation — every other screen
lives inside the shell.

SCREEN 1 — App shell (the frame everything else lives in)

Sidebar (240px, dark, fixed left):
  Top: VendTrust logo (wordmark, white text on dark bg) + a small "v0.1" tag
  Navigation groups (use the exact sidebar spec from the design system):

  [no group label]
  Dashboard (ti-home icon) — this is the landing page after login

  VENDORS
  Vendor Registry (ti-building-store)
  Materiality (ti-chart-bar)
  Due Diligence (ti-shield-check)

  COMPLIANCE
  Controls (ti-list-check)
  Contracts (ti-file-text)
  Audit Trail (ti-history)

  INCIDENTS
  Incident Log (ti-alert-triangle)

  REPORTS
  Periodic Reviews (ti-calendar)
  Board Reports (ti-presentation)

  ADMIN (only visible to SysAdmin and CRO roles)
  Users & Roles (ti-users)
  Settings (ti-settings)

  [Bottom of sidebar, above the fold always]
  User profile section: avatar (initials circle, accent bg, 32px) + display
  name + role badge + "Sign out" on hover

Top bar (fixed, 56px high, bg surface, border-bottom border-subtle):
  Left: Breadcrumb — "Vendor Registry / VND-0042 / Due Diligence"
         Segments separated by "/" in text-tertiary, current page in text-primary
  Centre: nothing
  Right: (from right to left)
    User avatar (32px, same as sidebar, with dropdown on click)
    Notification bell (ti-bell, 20px) — red dot badge when unread
    Search button (ti-search, 20px) — opens command palette on click

Content area: bg base, padding 24px, takes remaining width after sidebar

Active incident banner (shows ONLY when an incident is in progress):
  Full-width strip between top bar and content
  bg warning-bg (amber), border-bottom warning-border
  Left: ti-alert-triangle in warning-text, "INCIDENT ACTIVE" in bold
  Centre: countdown HH:MM:SS in monospace, font-medium, text-warning
  Right: "View incident" link button
  When < 60 min: bg danger-bg, border-bottom danger-border, text danger-text

Show the shell with the sidebar "Vendor Registry" item active, breadcrumb
showing "Vendor Registry", and content area showing a placeholder card.
Also show a second state with the active incident banner visible (amber state).

SCREEN 2 — Login page

Not inside the shell. Separate full-screen layout.
Background: bg base (warm off-white)
Content: centred card (width 400px, bg surface, border border-default,
  radius-xl, shadow-lg, padding 32px)

Inside the card:
  VendTrust logo (wordmark) at top, centred, margin-bottom 24px
  Heading: "Sign in to VendTrust" text-xl text-primary
  Subtext: "Your compliance data. Secured in India." text-sm text-tertiary
  Divider with margin
  Email field: label "Work email" + input with placeholder "you@company.com"
  Password field: label "Password" + input type password + show/hide toggle
  "Sign in" button: full width, primary variant
  "Forgot password?" link: text-sm text-accent, centred below the button
  
  Bottom of card (outside padding, border-top, bg elevated, px-6 py-4):
  Text: "Access is by invitation only. Contact your administrator."
  text-xs text-tertiary centred

SCREEN 3 — MFA entry screen

Same card layout as login, but content is:
  Lock icon (ti-lock, 32px, text-accent, centred) at top
  Heading: "Two-factor authentication" centred
  Subtext: "Enter the 6-digit code from your authenticator app" text-tertiary
  
  OTP input: 6 individual boxes (each 48px wide × 56px tall, radius-md,
    border border-default, text-2xl text-center font-mono text-primary)
    On focus: border accent, ring accent
    When filled: bg accent-subtle
  
  "Verify code" button: full width, primary variant, margin-top 20px
  "Resend code" link: text-sm text-tertiary, centred (greyed out until 30s)
  
  Fine print: "Lost access to your authenticator? Contact your administrator."
    text-xs text-tertiary centred, margin-top 16px

Make these three screens a clickable prototype:
Login → "Sign in" → MFA screen
MFA → "Verify code" → App shell (Vendor Registry active in sidebar)
```

---

### Design Session 2 — Vendor Registry screens (M01)

```
Design system and shell are approved. Now designing the Vendor Registry
module (M01). All screens live inside the approved app shell.

SCREEN 4 — Vendor list page (main M01 view)

Inside the app shell, sidebar item "Vendor Registry" is active.
Breadcrumb: "Vendor Registry"

Page header area (below top bar, above content):
  Left: Page title "Vendor registry" (text-xl, text-primary)
  Right: "+ Register vendor" button (primary variant)
  Below the title: 4 metric cards in a row (bg surface, border, radius-lg,
    padding 16px, shadow-sm)
    Card 1: "Total vendors" — large number (text-2xl font-medium) + "Active
      in registry" subtext (text-xs text-tertiary)
    Card 2: "Active" — number in success-text colour
    Card 3: "Material-Critical" — number in danger-text colour  
    Card 4: "Pending DD" — number in warning-text colour

Below the header: Two-column layout
  LEFT (200px): Filter panel (bg surface, border-right, full height)
    Heading: "Filters" (text-sm font-medium) + "Clear all" link
    Section "Materiality tier" — checkboxes with badges:
      [ ] Material-Critical (danger badge)
      [ ] Material-High (warning badge)
      [ ] Material-Medium (info badge)
      [ ] Non-Material (success badge)
      [ ] Unassessed (neutral badge)
    Section "Status":
      [ ] Active  [ ] Draft  [ ] Under review  [ ] Exited
    Section "Vendor type":
      [ ] IT outsourcing  [ ] BPO  [ ] SaaS  [ ] Financial services
      [ ] Professional services  [ ] Physical services  [ ] Other

  RIGHT (remaining width): Table area
    Search bar: full width input with ti-search icon inside, placeholder
      "Search by name, Vendor ID, PAN, CIN..." — above the table, margin-bottom
    
    Table (using data table component from design system):
    Columns:
      Vendor ID — 90px, JetBrains Mono text-mono-sm text-tertiary
      Legal name — flex, text-sm font-medium text-primary + trade name below
        in text-xs text-tertiary
      Type — 120px, text-sm text-secondary
      Materiality — 140px, badge component
      Status — 100px, badge component
      Assigned CO — 140px, avatar (24px) + name text-sm
      Last updated — 120px, text-xs text-tertiary, relative time
      Actions — 48px, ti-dots-horizontal, opens dropdown menu

    Show 5 sample rows with varied materiality and status states so all
    badge variants are visible simultaneously.

    Row click interaction: entire row is clickable, hover state shows
    cursor-pointer and bg elevated

    Pagination: below table, right-aligned
      "Showing 1-20 of 47 vendors" text-xs text-tertiary
      Previous / page numbers / Next buttons

SCREEN 5 — Register vendor form (3-step)

Not a modal. Full page inside app shell.
Breadcrumb: "Vendor Registry / Register vendor"
Page title: "Register new vendor"

Step indicator (below page title):
  3 steps shown as connected pills
  Step 1: filled circle (accent) + "Company identity" label
  Step 2: empty circle + "Address & contact" label  
  Step 3: empty circle + "Review & confirm" label
  Connected by a line, completed steps show ti-check icon

Content: single card (bg surface, border, radius-lg, padding 32px)
max-width 720px, centred

STEP 1 content — Company identity:
  Two-column grid (gap-6):
  Full width: "Legal name" * (full company registered name)
  Full width: "Trade / brand name" (optional, helper text: "The name the
    company is publicly known as, if different from legal name")
  Half width: "Company type" * — Select dropdown
    Options: Pvt Ltd / LLP / Partnership / Sole Proprietor / Foreign entity / Other
  Half width: "Website" — URL input (optional)
  
  Section divider: "Tax and regulatory identifiers"
  Three equal columns:
    "CIN" * — input with monospace font, placeholder "U67190TN2014PTC096978"
      Helper: "21-character alphanumeric"
      Validation: green checkmark icon inside input when valid format
      Error: red X icon + "Must be 21 characters (e.g. U67190TN2014PTC096978)"
    "PAN" * — monospace, placeholder "ABCDE1234F"
      Helper: "10 characters: 5 letters, 4 digits, 1 letter"
    "GSTIN" * — monospace, placeholder "29ABCDE1234F1Z5"
      Helper: "15 characters"

  Show duplicate warning (amber banner, only visible when CIN/PAN matches):
    ti-alert-triangle + "A vendor with this PAN already exists: Infosys Ltd
    (VND-0023). You can still register this vendor by providing a justification."
    + text area "Justification for duplicate" + "Continue anyway" button

Bottom: "Back" ghost button (left) + "Continue" primary button (right)

STEP 2 content — Address & contact:
  Section: "Registered address"
  "Address line 1" * — full width
  "Address line 2" — full width (optional)
  Three equal columns: "City" * | "State" * (dropdown of Indian states) | "Pincode" *
  Half width: "Country" * (default India, dropdown)

  Section divider: "Primary contact"
  Three equal columns: "Contact name" * | "Contact email" * | "Contact phone" *

Bottom: Back + "Continue" buttons

STEP 3 content — Review & confirm:
  Two sections side by side, each in a subtle bordered box:
  Left: "Company identity" — shows all Step 1 values with labels
    Regulatory identifiers in monospace
  Right: "Address & contact" — shows all Step 2 values with labels

  Below both sections: a notice box (bg info-bg, border-info, radius-md, p-4):
    ti-info-circle + "This vendor will be created in Draft status. Materiality
    assessment is required before the vendor becomes Active."

  "Register vendor" primary button (full width) at bottom

SCREEN 6 — Vendor detail page (Overview tab active)

Inside shell, breadcrumb: "Vendor Registry / Infosys BPO Ltd"

Page header:
  Left: Company name (text-xl font-medium) + VND-0042 chip (monospace,
    bg elevated, border, radius-sm, text-xs text-tertiary, px-2 py-1)
    + status badge (Active)
  Right: Action buttons — "Edit" ghost + "Initiate DD" secondary + ti-dots menu

Tab navigation (below header, border-bottom):
  Overview | Materiality | Due Diligence | Contracts | Controls | Incidents |
  Audit Trail
  Active tab: border-bottom 2px accent, text-accent
  Inactive: text-tertiary, hover text-primary

Overview tab content — two columns (60/40 split):

LEFT COLUMN:
  Card 1 — "Company details"
    Grid of label/value pairs:
    Legal name | Trade name | Company type | CIN (monospace) | PAN (monospace)
    | GSTIN (monospace) | Website (link) | Country
    Each pair: label in text-xs text-tertiary uppercase, value in text-sm below
    "Edit" ghost button top-right of card

  Card 2 — "Subcontractor relationships"
    Heading + "Add subcontractor" ghost button top-right
    Shows a simple indented tree:
      [Your NBFC] — shown as a small purple chip
        └─ Infosys BPO Ltd (this vendor) — shown as highlighted row
              └─ AWS India (4th party) — ti-building icon + name + country
              └─ Salesforce (4th party) — external entity chip
                    └─ AWS US (5th party) — shown with warning: "Outside India"
    "View full graph" button below → navigates to graph view

RIGHT COLUMN:
  Card 3 — "Compliance summary"
    Materiality tier: Material-High badge + "Assessed 45 days ago"
    DD status: "Approved" badge + "DD-2024-0089"
    Active incidents: "0 open"
    Next re-attestation: "47 days" with a subtle progress bar
    Controls status: "12 of 14 compliant" — mini posture bar

  Card 4 — "Primary contact"
    Avatar (initials, 40px) + Name + Title
    Email (link) | Phone

  Card 5 — "Quick actions"
    Three full-width secondary buttons stacked:
    "Run materiality assessment →"
    "Initiate due diligence →"
    "Upload contract →"

SCREEN 7 — Subcontractor graph view (shown when "View full graph" is clicked)

A full-panel graph taking the content area (no columns — just the graph):
  Toolbar above graph: "Subcontractor graph — Infosys BPO Ltd" title +
    zoom in/out buttons + "Fit to screen" + "Add subcontractor" button (top right)
  
  The graph itself (ReactFlow):
    Nodes are cards: company name + flag emoji (country) + type chip
    Node styles:
      Your NBFC: accent bg, white text — the root
      Direct vendors (3rd party): surface bg, border accent, accent text
      4th party: surface bg, border-default
      5th party: surface bg, border-subtle, text-secondary (de-emphasised)
      External entity: dashed border, text-tertiary
      Outside India: warning-bg, warning-border — flags a risk
    
    Edges: thin lines, default arrow markers, --color-border-default colour
    
    On node click: a right-side detail panel slides in (240px) showing:
      Company name, type, country, service description, consent date, status

Make all 7 screens a connected prototype with realistic navigation:
- Vendor list → click "Register vendor" → form Step 1 → Step 2 → Step 3 →
  vendor created → redirected to vendor detail page
- Vendor list → click a row → vendor detail page (Overview tab)
- Vendor detail → click "View full graph" → graph view
- Graph → click a node → side panel slides in
- Top bar → click notification bell → shows a dropdown with 2 sample notifications
```

---

### Design Session 3 — User management screens (M09)

```
Design system and shell are approved. Now designing the User Management
module (M09). All screens inside the app shell. Only SysAdmin users see
this module in the sidebar.

SCREEN 8 — User management list

Sidebar: "Users & Roles" item active
Breadcrumb: "Users & Roles"
Page title: "Users & roles"

Header area:
  Left: Page title
  Right: "+ Invite user" primary button

Tab navigation: "Active users (12)" | "Pending invitations (3)" | "Suspended (1)"

ACTIVE USERS tab content:
  Search input: "Search by name or email..." full width above table

  Table:
  Columns:
    User — avatar (32px initials, accent bg, white text) + full name
      (text-sm font-medium) + email below (text-xs text-tertiary)
    Roles — one badge per role, multiple badges wrap to next line
    Last login — text-xs text-tertiary ("2 hours ago" / "Never" / "3 days ago")
    MFA — ti-shield-check in success-text if enabled /
           ti-shield-x in danger-text if not (with tooltip: "MFA not configured")
    Status — Active badge / Suspended badge
    Actions — ti-dots-vertical dropdown:
      Edit roles | Reset password | Suspend user | Resend invitation

  Role badge colours:
    SysAdmin: bg #EDE9FE border #C4B5FD text #5B21B6 (deep purple)
    CRO: bg accent-subtle border accent text accent
    Compliance Officer: bg info-bg border info-border text info-text
    IT Risk Manager: bg #F0FDF4 border #86EFAC text #166534 (teal-green)
    Legal Counsel: bg warning-bg border warning-border text warning-text (amber)
    Internal Auditor: bg neutral-bg border neutral-border text neutral-text
    Vendor Contact: bg #F5F4F0 border #D6D3D1 text #78716C

  MFA warning banner (if any privileged users have MFA disabled):
    Full-width above the table, bg danger-bg, border danger-border, radius-md,
    padding 12px:
    ti-shield-exclamation (danger) + "2 users with privileged roles have not
    completed MFA setup. Require MFA setup now →"

PENDING INVITATIONS tab:
  Table with columns: Name | Email | Roles assigned | Invited by | Expires |
    Actions (Resend / Revoke)
  Expired invitations shown with danger badge on the Expires column

SCREEN 9 — Invite user drawer

Triggered by "+ Invite user" button. Slides in from the right (400px width).
The main content dims slightly (overlay at 20% opacity) but does not scroll.

Drawer header:
  "Invite new user" heading + X close button (ti-x, 20px)
  Subtext: "An invitation email will be sent. Links expire in 24 hours."

Drawer content (scrollable):
  "Full name" * — input
  "Work email" * — input, helper: "Must use a company domain"
  "Mobile number" * — input with +91 prefix, helper: "Required for MFA setup"
  
  Section: "Assign roles"
  Multi-select role picker. Each role shown as a card with checkbox:
    [checkbox] Role name (in role badge) — brief description of what they can do
    e.g. [✓] Compliance Officer — "Creates and manages DD packs, controls,
    incidents. Cannot approve their own submissions."
    
    Show all 6 internal roles as selectable cards.
    
    Warning that appears below when CRO is selected:
      "The CRO role is the Checker in all Maker-Checker workflows. This user
      will be unable to initiate any records." — info box

  "Business unit" — input (optional)
  "Department" — input (optional)

Drawer footer (fixed at bottom, border-top, bg surface, px-6 py-4):
  "Cancel" ghost button + "Send invitation" primary button
  
SCREEN 10 — Edit user roles drawer

Same drawer pattern as Invite, but:
  Header: "Edit roles — [User Name]"
  Shows current roles pre-checked
  Shows user's last login and MFA status at top as a status row
  No email/name/mobile fields — those are read-only (shown as text, not inputs)
  Save button: "Update roles" instead of "Send invitation"

SCREEN 11 — First login / password setup page

Full-page, outside the shell (no sidebar).
Same card layout as login (400px centred card).

Inside card:
  ti-key icon (32px, accent colour, centred)
  Heading: "Set your password"
  Subtext: "You've been invited to VendTrust. Create a secure password to
    continue. This link expires in 24 hours."
  
  "New password" field with a password strength meter below it:
    Meter: 4 segments, fill left-to-right as strength improves
    Colours: danger → warning → warning → success
    Label below: "Weak" / "Fair" / "Good" / "Strong"
  
  Password requirements checklist (shown in real-time as user types):
    [✓] At least 12 characters
    [✓] Contains uppercase letter
    [ ] Contains number
    [ ] Contains special character
    Checked items: success-text with ti-check, unchecked: text-tertiary with ti-circle

  "Confirm password" field
  
  "Set password & continue" primary button (full width)
  
  After this screen, user is taken to MFA setup before reaching the dashboard.

SCREEN 12 — MFA setup page (after first password set)

Full-page, outside shell.
Card layout (wider — 480px to fit QR code):

  Steps at top: Password ✓ → MFA Setup (active) → Complete
  
  Heading: "Set up two-factor authentication"
  Subtext: "Required for all VendTrust users. Use an authenticator app like
    Google Authenticator, Microsoft Authenticator, or Authy."
  
  Two-column layout inside card:
    Left: QR code (200×200px placeholder, border, radius-md)
      Below: "Can't scan? Enter this code manually:"
      Monospace secret key in a copyable box (bg elevated, border, rounded)
      "Copy code" button (ti-copy icon)
    
    Right: Instructions numbered list:
      1. Open your authenticator app
      2. Tap "+" or "Add account"
      3. Scan the QR code or enter the code manually
      4. Enter the 6-digit code shown in the app below
    
  OTP input (same 6-box design as the MFA login screen)
  "Verify and complete setup" primary button (full width, below OTP input)

Make all 5 screens interactive:
  User list → click "+ Invite user" → invite drawer slides in
  User list → click actions menu → "Edit roles" → edit roles drawer
  (Separate flow) invitation link → password setup → MFA setup
```

---

## 6. Claude Code — complete session plan for M09 and M01

### Prerequisites before Claude Code session 1
- [ ] All 12 screens approved in Claude Design
- [ ] Design handoff bundles exported to `design/handoffs/`
- [ ] `design/tokens.css` exported and placed in `apps/web/src/styles/`
- [ ] Repository created on GitHub with the structure from Section 4
- [ ] pnpm installed: `npm install -g pnpm`
- [ ] Node.js 20 LTS installed
- [ ] VS Code with the Claude Code extension installed

---

### Claude Code Session 1 — Monorepo and tooling setup

```
Read CLAUDE.md and docs/TECHNICAL_SPEC.md fully before doing anything.

I am building VendTrust — a multi-tenant NBFC compliance platform. We are
starting with M09 (User Management) and M01 (Vendor Registry) only.

Your task in this session is to set up the monorepo foundation. Do not
write any business logic or UI components yet. Only tooling and structure.

Set up the following in this exact order. Show me the result after each
step before proceeding to the next.

STEP 1 — Monorepo root
Create package.json at the root with:
  name: "vendtrust"
  private: true
  scripts: build, dev, lint, typecheck, test (all delegated to turbo)

Create pnpm-workspace.yaml:
  packages: ["apps/*", "packages/*"]

Create turbo.json:
  pipeline for build, dev, lint, typecheck, test with correct dependencies

Create .gitignore:
  node_modules, .next, dist, .env.local, .env, *.tsbuildinfo, .turbo

STEP 2 — Shared types package
Create packages/types/ with:
  package.json (name: @vendtrust/types, private: true)
  tsconfig.json (extends strict base)
  src/index.ts (exports everything)
  src/validators.ts with Zod validators for:
    PAN: regex /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/ with message
      "PAN must be 10 characters: 5 letters, 4 digits, 1 letter"
    CIN: z.string().length(21, "CIN must be exactly 21 characters")
    GSTIN: z.string().length(15, "GSTIN must be exactly 15 characters")
    VendorDisplayId: regex /^VND-\d{4}$/
    Email: z.string().email()
    IndianMobile: regex /^[6-9]\d{9}$/ with message
      "Must be a valid 10-digit Indian mobile number"
  src/enums.ts with TypeScript enums for:
    VendorStatus: Draft | Active | UnderReview | Exited
    VendorType: ITOutsourcing | BPO | SaaS | FinancialServices |
      ProfessionalServices | PhysicalServices | Other
    CompanyType: PvtLtd | LLP | Partnership | SoleProprietor |
      ForeignEntity | Other
    MaterialityTier: MaterialCritical | MaterialHigh | MaterialMedium |
      NonMaterial | Unassessed
    UserRole: SysAdmin | CRO | ComplianceOfficer | ITRiskManager |
      LegalCounsel | InternalAuditor | VendorContact | ExternalAuditor
    UserStatus: Active | Suspended
  src/api-types.ts with TypeScript interfaces for API request/response shapes:
    ApiSuccess<T>: { success: true; data: T; meta?: PaginationMeta }
    ApiError: { success: false; error: { code: string; message: string;
      fields?: Record<string, string> } }
    PaginationMeta: { page: number; per_page: number; total: number }

STEP 3 — Next.js frontend scaffold
Create apps/web/ with:
  package.json (name: @vendtrust/web, all libraries from Section 3)
  next.config.ts:
    output: standalone
    images: { domains: [] }
    env: NEXT_PUBLIC_API_URL from process.env
  tsconfig.json:
    extends: strict base
    paths: { "@/*": ["./src/*"], "@vendtrust/types": ["../../packages/types/src"] }
  tailwind.config.ts:
    content: all tsx/ts files in src
    theme extends: all design tokens from Section 3's design system
  postcss.config.js
  src/styles/globals.css:
    @tailwind base/components/utilities
    @import of design-tokens.css
    base layer: body font, bg, text colour using CSS vars
  src/styles/design-tokens.css:
    ALL colour, typography, spacing, radius, shadow tokens from the
    design system section — paste them all as CSS custom properties

  Folder structure (create empty index.ts or .gitkeep in each):
    src/app/(auth)/login/page.tsx
    src/app/(auth)/mfa/page.tsx
    src/app/(auth)/setup/password/page.tsx
    src/app/(auth)/setup/mfa/page.tsx
    src/app/(dashboard)/layout.tsx
    src/app/(dashboard)/vendors/page.tsx
    src/app/(dashboard)/vendors/new/page.tsx
    src/app/(dashboard)/vendors/[id]/page.tsx
    src/app/(dashboard)/users/page.tsx
    src/components/ui/ (empty)
    src/components/layout/ (empty)
    src/components/modules/ (empty)
    src/lib/api.ts (empty)
    src/lib/auth.ts (empty)
    src/lib/query-client.ts (empty)
    src/lib/mock-data/ (empty)

STEP 4 — Fastify backend scaffold
Create apps/api/ with:
  package.json (name: @vendtrust/api, all libraries from Section 3)
  tsconfig.json: strict, module commonjs
  src/index.ts: creates Fastify instance, registers plugins, starts server
  src/plugins/: cors.ts, helmet.ts, rate-limit.ts (register each plugin)
  src/middleware/: auth.ts (empty), rbac.ts (empty), tenant.ts (empty)
  src/routes/: auth/ m01-vendors/ m09-users/ (each with index.ts)
  src/lib/: prisma.ts redis.ts s3.ts email.ts (empty stubs)
  src/jobs/: index.ts (empty)

  prisma/schema.prisma:
    generator client { provider = "prisma-client-js" }
    datasource db { provider = "postgresql", url = env("DATABASE_URL") }
    Include ONLY these models for now (M01 + M09):
      Tenant, User, Role, UserRole, Vendor, VendorRelationship, AuditLogEntry
    Use exact field names and types from TECHNICAL_SPEC.md §4
    Include the CHECK constraint comment on MakerCheckerRecord:
      // CHECK (approved_by IS NULL OR approved_by != initiated_by)
      // Enforced at application layer AND in migration SQL

STEP 5 — GitHub Actions CI pipeline
Create .github/workflows/ci.yml:
  Triggers: push to main, pull_request to main
  Jobs:
    typecheck: pnpm install, pnpm typecheck (runs tsc --noEmit in all workspaces)
    lint: pnpm install, pnpm lint
    test: pnpm install, pnpm test (runs vitest in all workspaces)
  Use Node.js 20, pnpm/action-setup@v3

After completing all 5 steps, show me the full folder tree of what was created.
Then run `pnpm install` and confirm it completes without errors.
```

---

### Claude Code Session 2 — Design system and base components

```
Monorepo is set up. Read CLAUDE.md before starting.

This session implements the visual design system in code. No business logic.
No API calls. Only the component library that all screens will use.

Read the design handoff bundle at design/handoffs/session-1-design-system.zip
and the tokens file at apps/web/src/styles/design-tokens.css before writing
any code.

Implement in this exact order:

PART 1 — Utility functions
Create apps/web/src/lib/utils.ts:
  cn(...inputs) function using clsx + twMerge
  formatDate(date, format?) — formats to DD-MMM-YYYY in IST timezone
  formatRelativeTime(date) — "2 hours ago", "3 days ago" etc
  truncate(str, length) — truncates with ellipsis
  capitalizeFirst(str) — capitalise first letter only

PART 2 — Base UI components (apps/web/src/components/ui/)

For each component, implement it exactly as specified in the design system.
TypeScript strict mode. Props typed with interface. Export named.

Create these files:
  button.tsx — Button component with CVA variants:
    variant: primary | secondary | ghost | destructive
    size: sm | md (default) | lg
    loading?: boolean (shows spinner, disables)
    Props extend React.ButtonHTMLAttributes<HTMLButtonElement>

  badge.tsx — Badge with variants:
    variant: compliant | attention | nonCompliant | notApplicable |
      unassessed | draft | active | exited
    Materiality variant: materialCritical | materialHigh | materialMedium |
      nonMaterial
    Role variant: sysAdmin | cro | complianceOfficer | itRiskManager |
      legalCounsel | internalAuditor | vendorContact

  input.tsx — Input with:
    label?: string
    error?: string
    hint?: string
    leftIcon?: React.ReactNode
    rightIcon?: React.ReactNode
    Props extend React.InputHTMLAttributes<HTMLInputElement>

  textarea.tsx — same pattern as input

  select.tsx — wraps Radix Select with label/error/hint

  card.tsx — Card, CardHeader, CardContent, CardFooter components

  avatar.tsx — Shows initials from name, accent background, size variants

  data-table.tsx — wraps TanStack Table with:
    Generic column definitions
    Sort on click header
    Row click handler
    Pagination controls
    Empty state slot
    Loading skeleton (5 placeholder rows)

  drawer.tsx — wraps Radix Dialog for right-side slide-in:
    title, description, children, footer
    Controlled open/close

  otp-input.tsx — 6 individual boxes, auto-advance on input,
    backspace goes back, paste fills all boxes

  password-strength.tsx — 4-segment meter + requirements checklist

  metric-card.tsx — value (large) + label + optional colour theme

PART 3 — Layout components (apps/web/src/components/layout/)

  sidebar.tsx — the complete sidebar from the design:
    Dark background, navigation groups, active state, user profile section
    Accepts current pathname to determine active item
    Navigation items defined as a static config array (not hardcoded in JSX)
    Type-safe: each item has href, label, icon component

  top-bar.tsx — fixed top bar:
    Breadcrumb (accepts array of { label, href })
    Notification bell with unread count prop
    User avatar with dropdown (Sign out action)

  shell.tsx — combines sidebar + top-bar + main content area:
    children rendered in the content area
    incidentBanner prop: { active: boolean, vendorName: string,
      timeRemainingSeconds: number }

  incident-banner.tsx — the amber/red strip shown during active incidents:
    Accepts timeRemainingSeconds, derives state (normal/warning/critical)
    Countdown updates every second using setInterval
    Derives colour from time remaining

PART 4 — Design system preview page
Create apps/web/src/app/design-system/page.tsx:
  Shows every component in every state
  Sections: Colours | Typography | Buttons | Badges | Form inputs | Cards |
    Avatar | Metric cards | Sidebar (isolated) | Incident banner (3 states)
  This page is NOT linked from the navigation — dev reference only
  No authentication required (special route group)

After implementing each part, run `pnpm typecheck` and confirm zero errors
before starting the next part.
```

---

### Claude Code Session 3 — Mock data and M09 screens

```
Read CLAUDE.md. Design system components are implemented.

This session builds the complete M09 (User Management) screens with mock
data. No real API calls yet — all data comes from mock fixtures.

PART 1 — Mock data fixtures
Create apps/web/src/lib/mock-data/users.ts:
  Export mockUsers: an array of 15 User objects with varied:
    - All 6 internal role types represented
    - Mix of MFA enabled/disabled
    - Mix of last login times (some never logged in)
    - 3 users with pending invitations
    - 1 suspended user
  Export mockCurrentUser: the currently "logged in" user (SysAdmin)
  All data is realistic Indian names, company email addresses

PART 2 — M09 page implementations

Create apps/web/src/app/(dashboard)/users/page.tsx:
  Uses mockUsers data
  Implements full UserManagement page with:
    - Tab navigation (Active / Pending / Suspended) with counts
    - MFA warning banner (shows because 2 privileged users have MFA disabled
      in mock data)
    - Data table with all columns from the design
    - Search filters the table client-side (no API needed for mock)
    - "+ Invite user" button opens the InviteUserDrawer
    - Row actions dropdown: Edit roles / Reset password / Suspend

Create apps/web/src/components/modules/users/invite-user-drawer.tsx:
  Full invite form from the design
  Zod validation (use validators from @vendtrust/types)
  On submit: shows success toast "Invitation sent to [email]" and closes
  Role cards with descriptions

Create apps/web/src/components/modules/users/edit-roles-drawer.tsx:
  Same structure as invite drawer
  Pre-populates roles from the selected user
  On save: shows success toast and closes

PART 3 — Authentication pages (no real auth yet — visual only)

Create apps/web/src/app/(auth)/login/page.tsx:
  Full login form from the design
  Zod schema: email + password (min 8 chars for now)
  On submit (any credentials): redirects to /mfa

Create apps/web/src/app/(auth)/mfa/page.tsx:
  OTP input (6 boxes)
  On "Verify": redirects to /dashboard/vendors
  "Resend" button disabled for 30 seconds, shows countdown

Create apps/web/src/app/(auth)/setup/password/page.tsx:
  Password setup form
  Real-time strength meter and requirements checklist
  On submit: redirects to /auth/setup/mfa

Create apps/web/src/app/(auth)/setup/mfa/page.tsx:
  QR code placeholder (static image)
  Copyable secret key (static string)
  OTP input
  On verify: redirects to /dashboard/vendors

PART 4 — Dashboard layout
Create apps/web/src/app/(dashboard)/layout.tsx:
  Renders Shell component
  Passes mockCurrentUser to sidebar for the user profile section
  Incident banner NOT shown (no active incidents in mock data)
  This layout wraps all dashboard pages

After each part, run pnpm typecheck. Fix all errors before next part.
After all parts: run pnpm dev and manually verify every screen renders
correctly at 1280px viewport width.
```

---

### Claude Code Session 4 — M01 Vendor Registry screens

```
Read CLAUDE.md. M09 screens are complete.

This session builds the complete M01 (Vendor Registry) screens with mock
data. Same approach as M09 — no real API calls, mock data only.

PART 1 — Mock data
Create apps/web/src/lib/mock-data/vendors.ts:
  Export mockVendors: 20 vendors with varied:
    All materiality tiers represented
    All status types represented
    Mix of vendor types
    Realistic Indian company names, CINs, PANs, GSTINs
    Each vendor has: company details, address, contact, assigned CO
    5 vendors have subcontractor relationships (for the graph)
  Export mockSubcontractorGraph: the parent-child relationship data
    For vendor VND-0003, a 3-level deep chain

PART 2 — Vendor list page
Create apps/web/src/app/(dashboard)/vendors/page.tsx:
  4 metric cards at top (computed from mockVendors)
  Filter panel (left) — checkboxes filter the table client-side
  Search bar — filters client-side across legal_name, pan, cin, vendor_id
  Data table using the DataTable component:
    All columns from the design
    Badge components for materiality and status
    Monospace VendorDisplayId column
    Relative time for last_updated
    Actions dropdown (non-functional for now — shows menu only)
    Row click → navigate to /dashboard/vendors/[id]
  Pagination: client-side, 20 per page

PART 3 — Register vendor form
Create apps/web/src/app/(dashboard)/vendors/new/page.tsx:
  3-step form using React Hook Form + Zod
  
  Step 1 Zod schema:
    legalName: z.string().min(2)
    tradeName: z.string().optional()
    companyType: z.nativeEnum(CompanyType)
    cin: CIN validator from @vendtrust/types
    pan: PAN validator from @vendtrust/types
    gstin: GSTIN validator from @vendtrust/types
    website: z.string().url().optional().or(z.literal(""))
  
  Step 2 Zod schema:
    addressLine1, city, state, pincode (Indian pincode: 6 digits), country
    contactName, contactEmail (email), contactPhone (IndianMobile validator)

  Inline validation:
    CIN/PAN/GSTIN show green checkmark icon inside input when format is valid
    Show error message immediately below input on blur if invalid
  
  Duplicate check simulation:
    If PAN entered is "AABCI1234D" → show the amber duplicate warning banner
    (This simulates a real API duplicate check)
  
  Step 3 review:
    Shows all entered values
    The info box about Draft status
  
  On submit: show success toast "Vendor registered: [Legal Name] (VND-0048)"
    then redirect to /dashboard/vendors/VND-0048 (use last mock vendor ID)

PART 4 — Vendor detail page
Create apps/web/src/app/(dashboard)/vendors/[id]/page.tsx:
  Reads vendor ID from params, finds in mockVendors
  Renders page header with name, VND chip, status badge, action buttons
  Tab navigation (client-side, no separate routes — just show/hide panels)

  Overview tab:
    Company details card (all fields, Edit button shows toast "Edit mode
      coming in a future sprint")
    Subcontractor relationships card:
      Shows indented tree for the vendor
      "View full graph" button → shows the graph panel

  Audit Trail tab:
    Shows 10 mock audit log entries for this vendor
    Each entry shows: timestamp, event type badge, actor name, changed fields
    in a before → after diff format
    Hash displayed in monospace at bottom of each entry (static mock hash)

PART 5 — Subcontractor graph view
Create apps/web/src/components/modules/vendors/subcontractor-graph.tsx:
  Uses ReactFlow
  Reads from mockSubcontractorGraph
  Custom node component:
    Card with: company name, country flag emoji, type chip
    Colour coded per depth level and origin country (outside India = warning)
  On node click: shows detail side panel (fixed right side, 280px wide):
    Company name, type, country, service description, consent date
    "Close" X button
  Toolbar: zoom controls + "Fit to screen" button + "Add subcontractor"
    button (shows toast "Coming soon")
  Fit graph to screen on mount

After each part: pnpm typecheck → fix all errors.
Final step: pnpm dev → manually navigate every screen and verify:
  1. Vendor list renders with filters working
  2. Register form validates correctly (try submitting empty, try invalid PAN)
  3. Register form shows duplicate warning for "AABCI1234D" PAN
  4. Vendor detail tabs switch correctly
  5. Subcontractor graph renders and node click shows side panel
  6. Login → MFA → dashboard flow works
  7. User list MFA warning banner shows
  8. Invite drawer opens and validates
```

---

### Claude Code Session 5 — Dev hosting on Railway and GitHub

```
Read CLAUDE.md. All M01 and M09 screens are complete with mock data.

This session sets up Railway for the API backend and connects the frontend
to it. We will deploy a working development version.

PART 1 — Railway setup (I will do these steps in the Railway dashboard,
you give me the exact configuration)

Tell me the exact configuration to create in Railway for:
  1. A PostgreSQL 16 service
  2. A Redis 7 service
  3. A Node.js service for the Fastify API (apps/api)
     - Start command: node dist/index.js
     - Build command: pnpm --filter @vendtrust/api build
     - Environment variables list (I will fill in values):
       DATABASE_URL, REDIS_URL, JWT_PRIVATE_KEY, JWT_PUBLIC_KEY,
       NODE_ENV=development, CORS_ORIGIN (= Vercel preview URL)

PART 2 — Prisma migrations
Write and run the initial Prisma migration for M01 + M09 models only.
The migration must:
  Create all tables from schema.prisma
  Add the database trigger that prevents UPDATE/DELETE on audit_log_entries:
    CREATE OR REPLACE FUNCTION prevent_audit_log_modification()
    RETURNS trigger AS $$
    BEGIN
      RAISE EXCEPTION 'audit_log_entries is append-only. Modifications are forbidden.';
    END;
    $$ LANGUAGE plpgsql;
    
    CREATE TRIGGER audit_log_immutable
    BEFORE UPDATE OR DELETE ON audit_log_entries
    FOR EACH ROW EXECUTE FUNCTION prevent_audit_log_modification();
  
  Add the CHECK constraint on maker_checker_records:
    ALTER TABLE maker_checker_records
    ADD CONSTRAINT maker_checker_no_self_approval
    CHECK (approved_by IS NULL OR approved_by != initiated_by);
  
  Seed the roles table with all 8 roles and their permission JSON
  Seed one default SysAdmin tenant for development

Show me the complete migration SQL before running it.

PART 3 — Real auth API endpoints
Implement the auth routes (apps/api/src/routes/auth/):

POST /api/v1/auth/login
  Zod body: { email: string, password: string }
  Logic:
    Find user by email + tenant_id (from subdomain or header for dev)
    Verify bcrypt password
    If user requires MFA: return { requiresMfa: true, tempToken: [short JWT] }
    If no MFA (shouldn't happen but handle): return tokens
  Response: ApiSuccess<{ requiresMfa: boolean, tempToken?: string }>

POST /api/v1/auth/mfa-verify
  Zod body: { tempToken: string, code: string }
  Logic:
    Verify tempToken signature
    Get user from token
    Verify TOTP code using otplib
    If valid: issue access_token (1h JWT RS256) + refresh_token (store SHA256
      hash in Redis with 7d TTL, return raw token in httpOnly cookie)
    Write audit log entry: event_type LOGIN, actor_user_id
  Response: ApiSuccess<{ user: { id, name, email, roles[] } }>

POST /api/v1/auth/refresh
  Reads refresh_token from httpOnly cookie
  Logic:
    Hash the cookie value, look up in Redis
    If found: delete old entry, issue new access_token + new refresh_token
    If not found: return 401
  Response: ApiSuccess<{ accessToken: string }>

POST /api/v1/auth/logout
  Logic:
    Hash the refresh_token cookie value, delete from Redis
    Clear the cookie
    Write audit log entry: event_type LOGOUT
  Response: ApiSuccess<null>

PART 4 — Connect frontend auth to real API
Update apps/web/src/lib/auth.ts to use real API calls.
Update the login, MFA, and setup pages to call the real API.
All API calls go to NEXT_PUBLIC_API_URL from environment.

PART 5 — Deploy to Vercel (frontend)
Tell me the exact steps to:
  1. Connect the GitHub repo to Vercel
  2. Configure build settings:
     Root directory: apps/web
     Build command: pnpm build
     Output directory: .next
  3. Set environment variables in Vercel:
     NEXT_PUBLIC_API_URL = Railway API URL
  4. Set up preview deployments (auto-deploy on PR)

After deployment, verify:
  - Vercel URL loads the login page
  - Login → MFA flow works against Railway API
  - No TypeScript or runtime errors in Vercel function logs
```

---

## 7. What you learn from building M01 and M09

By the time M09 and M01 are complete, you will have learned and applied:

**From M09:**
The complete authentication flow — JWT, refresh tokens, TOTP MFA, Redis
blacklisting. Role-based access control. The drawer UI pattern. Form
validation with real-time feedback. Toast notifications.

**From M01:**
The data table pattern with sort, filter, and pagination — this exact
pattern is reused in every module. Multi-step forms with Zod schemas shared
between frontend and backend. Detail pages with tab navigation. The graph
visualisation with ReactFlow. Audit log display.

**From the hosting setup:**
The full deployment pipeline — GitHub → CI → Vercel (frontend) → Railway
(backend + database). How to manage environment variables across services.
How database migrations work in practice.

**From the design-to-code workflow:**
How to go from Claude Design handoff → CSS design tokens → Tailwind config →
typed component variants → real screens. This workflow is the template for
every subsequent module.

Every remaining module (M02 through M08, M10) uses the same patterns.
M02 is a multi-step wizard — you built one in M01. M05 is a data table —
you built one in M01. M07 is a form — you built one in M01 and M09. The
patterns compound.
```
