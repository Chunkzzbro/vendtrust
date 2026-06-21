# VendTrust — Claude Design prompts and handoff guide

---

## Before your first session — setup checklist

1. Go to claude.ai/design (browser only — not the desktop app yet)
2. You need a Pro, Max, Team, or Enterprise subscription
3. Have DESIGN_BRIEF.md open and ready to paste
4. Have TECHNICAL_SPEC.md open for reference
5. Do NOT upload any real vendor data, PAN numbers, or compliance records
   into Claude Design — no data residency guarantees yet
6. Plan what you are designing before opening the tool — token budget matters

---

## Step 1 — Design system onboarding (do this once, never skip it)

When you first open claude.ai/design, it asks you to set up a Design System.
This is the single most important step. Everything you design inherits from
this system. If you skip it, every screen will look generic.

**In the Design System setup, paste this exact text:**

```
I am building a B2B compliance management SaaS platform called VendTrust for
Indian NBFC (Non-Banking Financial Company) compliance teams. Here is the
complete design brief for the design system:

[PASTE THE ENTIRE CONTENTS OF DESIGN_BRIEF.MD HERE]

From this brief, generate a complete design system including:

1. COLOUR TOKENS — full palette with semantic naming:
   - Neutral scale (background-primary through text-primary, 7 stops)
   - Status colours (success, warning, danger, info) with light and dark
     variants for backgrounds, borders, and text
   - Brand accent (indigo-purple) with 5 stops
   - All named as CSS custom properties (--color-*)

2. TYPOGRAPHY — type scale with font choice, sizes, weights, and line heights:
   - Display (page headings): size, weight, line-height
   - Heading 1–3: size, weight, line-height
   - Body regular and body small
   - Monospace (for regulatory identifiers like PAN, CIN, GSTIN)
   - Label and caption
   - All as CSS custom properties (--font-size-*, --font-weight-*, --line-height-*)

3. SPACING SCALE — 4px base grid, tokens from 2px to 64px
   - Named as --spacing-1 through --spacing-16

4. COMPONENT SPECS — for each component, document the exact states:
   - Button (primary, secondary, ghost, destructive) × (default, hover,
     active, disabled, loading)
   - Form input × (default, hover, focus, error, success, disabled)
   - Badge/pill × (compliant, attention, non-compliant, na, unassessed)
   - Data table row × (default, hover, selected)
   - Sidebar navigation item × (default, hover, active)
   - Card × (default, hover, elevated)
   - The 6-hour countdown timer × (normal, warning, critical)

5. DESIGN TOKENS FILE — export as tokens.css with all CSS custom properties
   ready to drop into globals.css in a Next.js 14 project

Show me the complete design system as a visual reference page I can click
through. After I approve it, save it as the design system for all future
projects in this workspace.
```

**What to do with the output:**
- Click through every component state
- Check the countdown timer states specifically — they must be dramatically
  different from each other
- Check that the neutral palette is warm, not cool-grey
- Check that the accent purple is distinct from the status blue
- If anything looks wrong, say exactly what — do not accept generic output
- When satisfied, save the design system and note the workspace name

---

## Session 1 — App shell and authentication

**After the design system is saved, start a new project and paste this:**

```
I am designing the VendTrust compliance platform. The design system is
already set up in this workspace — use it for everything.

This session we are building the foundational screens that every other
screen depends on:

SCREEN 1 — App shell (the persistent frame all other screens live inside)
Requirements:
- Dark sidebar, 240px fixed width
- Sidebar contains: VendTrust logo at top, navigation grouped by module,
  user profile + settings at bottom
- Navigation groups and items:
  OVERVIEW: Dashboard (icon: home), Alerts (icon: bell, with unread count badge)
  VENDORS: Vendor Registry (icon: building), Due Diligence (icon: shield-check),
           Materiality (icon: chart-bar)
  COMPLIANCE: Controls (icon: list-check), Contracts (icon: file-text),
              Audit Trail (icon: history)
  INCIDENTS: Incident Log (icon: alert-triangle)
  REPORTS: Periodic Reviews (icon: calendar), Board Reports (icon: presentation)
  ADMIN: Users and Roles (icon: users), Settings (icon: settings)
- Active state: indigo-purple left border + lighter background row
- Top bar: breadcrumb on left, search, notification bell, user avatar on right
- Notification bell shows unread count badge
- If an incident is active (6-hour window open), a persistent INCIDENT ACTIVE
  banner appears below the top bar — amber background, shows HH:MM:SS
  countdown, links to the incident. This banner is NEVER hidden.
- Page content area: warm off-white background, 24px padding

SCREEN 2 — Login page
Requirements:
- Clean, centred card on a slightly darker background
- VendTrust logo above the card
- Email + password fields
- "Sign in" button (full width, primary style)
- Subtle "Forgot password?" link
- No social login, no "sign up" link (invite-only platform)
- Below the main card, very small text: "VendTrust — RBI-compliant vendor
  management. Your data stays in India."

SCREEN 3 — MFA entry screen (shown after password is verified)
Requirements:
- Same card layout as login
- Brief explanation: "Enter the 6-digit code from your authenticator app"
- 6-digit OTP input (either 6 separate boxes or one wide input — design
  what looks cleaner)
- "Verify" button
- "I lost access to my authenticator" link (very small, not prominent)
- Small text: "This step is required for all VendTrust users"

Design all three screens. Show them as clickable prototypes where pressing
"Sign in" on the login leads to the MFA screen, and verifying MFA leads to
the app shell with the dashboard visible inside it.
```

---

## Session 2 — Vendor registry screens (M01)

```
Continuing the VendTrust design. Design system is set up. App shell is
approved. Now designing the Vendor Registry module (M01).

SCREEN 4 — Vendor list page
Requirements:
- Full page inside the app shell (sidebar + top bar already exist)
- Page heading: "Vendor registry" with a "+ Register vendor" button top-right
- Summary strip below heading: 4 metric cards in a row showing:
  Total vendors | Active | Material-Critical | Pending DD
- Filter sidebar (left, 200px): filter by materiality tier (checkboxes),
  status (checkboxes), vendor type (checkboxes), country. Collapsible.
- Search bar above the table: searches legal name, trade name, Vendor ID,
  PAN, CIN simultaneously
- Main data table columns (in order):
  Vendor ID (monospace, VND-0001 format) | Legal name | Type | Materiality
  tier (badge) | Status (badge) | Assigned CO | Last updated | Actions (...)
- Materiality tier badges: Critical (red), High (amber), Medium (blue),
  Non-material (green), Unassessed (grey dashed)
- Status badges: Active (green), Draft (grey), Under review (amber),
  Exited (grey, strikethrough text)
- Row click → navigates to vendor detail page
- Pagination: 20 per page default, page selector bottom-right
- Empty state: "No vendors registered yet. Register your first vendor to
  begin the compliance workflow." with a "+ Register vendor" button

SCREEN 5 — Vendor registration form (multi-step)
Requirements:
- Full-page form, not a modal
- Step indicator at top: Step 1 of 3, Step 2 of 3, Step 3 of 3
- Step 1 — Company identity:
  Legal name* | Trade/brand name | Company type (dropdown) | CIN* |
  PAN* | GSTIN* | Website
  CIN, PAN, GSTIN fields use monospace font. Show format hint below each:
  "CIN: 21 characters e.g. U67190TN2014PTC096978"
  Show green checkmark inline as user types valid format
  Show red error inline for invalid format, with descriptive message
- Step 2 — Address and contact:
  Registered address (line 1, line 2, city, state, pincode, country) |
  Primary contact name | Primary contact email | Primary contact phone
- Step 3 — Review and confirm:
  Full summary of all entered data, grouped by section
  Duplicate warning banner if PAN or CIN already exists (amber, with
  option to override + justification text field)
  "Register vendor" button → creates record in Draft status

SCREEN 6 — Vendor detail page
Requirements:
- Page heading: vendor legal name + VND-XXXX chip + status badge
- Tab navigation below heading:
  Overview | Materiality | Due diligence | Contracts | Controls |
  Incidents | Audit trail
- Overview tab content (default view):
  Left column (60%): company details section, contact details section,
  subcontractor chain (shows parent → vendor → child nodes as simple
  indented list)
  Right column (40%): compliance summary card (materiality tier, DD status,
  active incidents count, days to next re-attestation), assigned CO card,
  quick action buttons (Run materiality | Initiate DD | Upload contract)
- Each section has an Edit button that opens inline editing (not a modal)
- Pending changes awaiting Maker-Checker approval shown as a yellow banner:
  "A change to [field] is pending approval by the CRO"

Show all three screens as a navigable prototype: list → click a row → detail
page. Form accessible via "+ Register vendor" button.
```

---

## Session 3 — Assessment, DD, and controls (M02, M03, M05)

```
Continuing VendTrust design. Designing assessment and workflow screens.

SCREEN 7 — Materiality assessment wizard (M02)
Requirements:
- Full-page multi-step wizard inside app shell
- Breadcrumb: Vendors > [Vendor Name] > Materiality Assessment
- Step indicator: 6 steps (one per RBI dimension) + Review step
- Each step shows:
  The dimension name and a plain-English explanation (1–2 sentences)
  A scoring selector: 4 options as large clickable cards (0, 1, 2, 3 points)
  Each card shows: score number, label (e.g. "No impact"), brief description
  Selected card has indigo-purple border + light purple background
- Running score shown in a sticky right panel: "Current score: 7/18"
  with a colour-coded tier indicator that updates live as user scores:
  "Suggested tier: Material – Medium" in amber
- Review step: shows all 6 answers, the total score, and the suggested tier
  Two options: "Accept suggested tier" button | "Override tier" (dropdown
  to select different tier + mandatory justification text area, 100 char min,
  shows character count)
- Submit for approval button at bottom of Review step
- Shows Maker-Checker notice: "This will be sent to the CRO for approval"

SCREEN 8 — DD pack task list (M03)
Requirements:
- Breadcrumb: Vendors > [Vendor Name] > Due Diligence > DD-XXXX
- Page heading: "Due Diligence — [Vendor Name]" + overall status badge
- Progress bar: X of Y tasks completed (shows as a thin progress bar)
- Task list grouped by track:
  KYC / AML track | Financial track | Cyber & IT track
  Each track is a collapsible section header
  Each task shows:
    Task name | Status badge (Not started, In progress, Completed, Waived) |
    Assigned to (avatar + name) | Due date (red if overdue) | Evidence count
    ">" chevron to expand task detail inline
- Expanded task shows: description, evidence type required, upload area,
  notes field, status update dropdown, waiver option (requires justification)
- Bottom bar: "Submit for approval" button (disabled until all tasks
  Completed or Waived)

SCREEN 9 — Compliance control dashboard (M05)
Requirements:
- Page heading: "Compliance controls" with overall posture score prominent:
  "Compliance posture: 87%" in large numerals, amber-coloured (87% is amber)
  Subtext: "68 of 75 mandatory controls compliant"
- 4 metric cards: Compliant | Attention needed | Non-compliant | N/A
- Filter bar: filter by Family (GOV, CLS, DD, CYB, CTR, MON, INC, AUD...),
  Status, Type (Must/Should/Could), Owner
- Main table columns:
  Control ID | Control name | Family (chip) | Type | Status (badge) |
  Owner (avatar) | Evidence count | Expiry | Actions
- Row click → expands inline to show control details + evidence upload area
- Non-compliant controls shown first (default sort)
- Red rows for non-compliant, amber rows for attention needed (very subtle
  left border accent, not full row colour — must not be overwhelming)

Show all three as connected screens accessible from the vendor detail page tabs.
```

---

## Session 4 — The 6-hour incident rail and dashboards (M07, M10)

```
Continuing VendTrust design. These are the most critical screens in the
product. The incident rail is used under emergency conditions. Design
accordingly.

SCREEN 10 — 6-hour incident rail (M07) — MOST IMPORTANT SCREEN
Requirements:
- Immediately on creating an incident, the full screen switches to a focused
  "incident mode" layout. The normal sidebar is still present but de-emphasised.
- A full-width CRITICAL INCIDENT banner at the very top of the page (above
  the top bar) — red background:
  "INCIDENT ACTIVE — RBI 6-HOUR WINDOW: 05:42:17" in large monospace numerals
  This timer updates every second. It is always on screen.
- Below the banner, the incident workflow is a 3-column layout:
  LEFT COL (30%): Incident summary card — vendor name, incident type, how
    NBFC became aware, awareness timestamp, assigned CO
  CENTRE COL (45%): Current step card — shows the active step with all fields
    to complete. Steps: 1. Log details → 2. Classify → 3. Draft report →
    4. CRO approval → 5. Submit to RBI
  RIGHT COL (25%): Timeline — shows completed steps with timestamps, pending
    steps greyed out
- Step 2 (Classify): a checklist of 4 threshold questions, each Yes/No/Unsure.
  Below the checklist, the system recommendation appears:
  "Based on your answers: RBI report REQUIRED" — bold, in a coloured box
  "Override" link below it (must provide justification)
- Step 3 (Draft report): split view. Left shows the pre-filled report draft.
  Right shows which fields were auto-populated (green tag: "Auto-filled from
  system") vs which need manual completion (amber tag: "Needs your input").
  Countdown timer visible in the top banner at all times.
- Step 4 (CRO approval): shows a summary of the complete report.
  "Send for CRO approval" button. Shows: "CRO will receive an urgent push
  notification and email." After sending: "Awaiting CRO approval —
  notified 2 minutes ago" with a re-notify button.
- When timer < 60 minutes: the entire top banner becomes deeply red with
  a pulsing border. An additional modal-like overlay appears: "CRITICAL:
  Less than 60 minutes remaining. Escalate immediately if approval is pending."

SCREEN 11 — CRO compliance posture dashboard (M10)
Requirements:
- First screen the CRO sees on login
- Large posture score (48px numeral) centred at top: "92%" in green
  Subtext: "68 of 75 mandatory controls compliant — last updated 2 min ago"
- Below: 5 metric cards in a row:
  Total active vendors | Material-critical | Open incidents |
  Overdue items | Controls expiring in 30 days
- "Top 5 overdue items" section: a simple prioritised list with vendor name,
  item type, days overdue, and a "View" link
- "Upcoming this week" section: compact list of deadlines in the next 7 days
- "Open incidents" section: if any active incidents, show them prominently
  with their countdown timers in an amber/red card
- Bottom: "Generate board report" and "Generate inspection pack" action buttons
- Data refresh: small "Refreshed 2 min ago" indicator with manual refresh icon

SCREEN 12 — Compliance Officer operational dashboard (M10)
Requirements:
- Different from the CRO view — task-focused, not executive summary
- Same posture score at top (smaller, not the hero element)
- "My tasks today" section: prioritised list of tasks assigned to me,
  due today. Each task shows vendor name, task type, urgency (colour of
  left border), and a direct action button ("Complete", "Review", "Upload")
- "Overdue" section: red-bordered, tasks past due date. Days overdue shown.
- "6-hour rail status" section: if any incident active, a large countdown
  card here — amber normally, red when < 1 hour
- "Upcoming 30 days" section: mini calendar strip showing density of deadlines
- "Recent activity feed" section: last 10 system events (any user, any module)
  shown as an activity log: "CRO approved DD pack for Vendor ABC — 14 min ago"

These screens represent the two most important dashboards. Get the visual
hierarchy right — CRO needs a single glance to assess risk, CO needs to know
exactly what to do next.
```

---

## Session 5 — Supporting screens (M04, M06, M09)

```
Continuing VendTrust design. Final supporting screens.

SCREEN 13 — Contract clause gap report (M04)
Requirements:
- Breadcrumb: Vendors > [Vendor Name] > Contracts > [Contract name] > Gap report
- Page heading: "Clause gap analysis — [Contract name]"
- Analysis metadata strip: Analysed by (user), analysis date, contract
  effective date, total clauses checked (16)
- Summary: 3 large metric boxes: Compliant (green) | Weakened (amber) |
  Missing (red) — with counts
- Main results table: one row per clause
  Clause ID | Clause name | Status (Compliant/Weakened/Missing badge) |
  Severity (Critical/High/Medium/Low chip) | Finding (one-line summary) |
  Disposition (Accept risk / To be remedied / False positive dropdown) |
  Disposition date
- Missing clauses shown first, then Weakened, then Compliant
- Expand a row → shows the exact clause text found (or "Not found") +
  the regulatory requirement + the gap explanation
- "Export as PDF" button top-right
- "Add to remediation plan" button on each missing/weakened clause row

SCREEN 14 — Audit trail viewer (M06)
Requirements:
- Available as a tab on every record (vendor, DD pack, contract, incident)
- Tab heading: "Audit trail — [Record name]"
- Filter bar: date range picker | event type dropdown | actor (user search)
- Timeline view: each entry is a card showing:
  Timestamp (DD-MMM-YYYY HH:MM:SS IST) | Event type chip |
  Actor (avatar + name + role) | IP address (monospace, small) |
  Changed fields: before → after values, in a clean diff format
  (old value struck through in red, new value in green)
- System-triggered entries (not user actions) shown with a "System" tag
  instead of a user avatar
- Hash chain: at the bottom of each entry, very small monospace text:
  "Entry hash: 3f7a2c..." — truncated. "Verify chain" link.
- "Export as CSV" button
- Read-only — no edit or delete actions anywhere on this screen

SCREEN 15 — User management page (M09)
Requirements:
- Page heading: "Users and roles" with "+ Invite user" button top-right
- Tab navigation: Active users | Pending invitations | Suspended
- Users table: Avatar+Name | Email | Role(s) (badge per role) |
  Last login | MFA status (green shield if enabled, red warning if not) |
  Status | Actions (Edit roles, Suspend, Resend invite)
- Role badges colour-coded by privilege level:
  SysAdmin (red — highest privilege) | CRO (purple) | Compliance Officer
  (blue) | IT Risk Manager (teal) | Legal Counsel (amber) | Internal Auditor
  (grey) | Vendor Contact (light grey)
- "+ Invite user" → opens a right-side drawer (not a full page):
  Full name | Work email | Mobile number | Role(s) (multi-select)
  Business unit | Department
  "Send invitation" button — invitation valid 24 hours
- MFA warning banner at top if any privileged-role users have MFA disabled:
  "3 users with privileged roles have not completed MFA setup. Action required."

After completing all 15 screens, produce a summary of the complete design
system and all screens as a browsable prototype I can share with the team.
```

---

## Handoff to Claude Code — the exact sequence

When all sessions are complete and screens are approved, follow this sequence
exactly. Do not skip steps.

### Step A — Export from Claude Design

For each session's output:
1. Open the project in Claude Design
2. Click **Export** in the top-right
3. Select **Handoff to Claude Code**
4. Download the bundle (it will be a .zip file)
5. Name it: `design-handoff-session-[N]-[what-it-contains].zip`
   Example: `design-handoff-session-1-shell-auth.zip`
6. Place all .zip files in a folder called `design/handoffs/` in your repo

### Step B — Also export the design tokens separately

1. In Claude Design, go to the design system
2. Export as **tokens.css**
3. Place this file at `apps/web/src/styles/design-tokens.css`
4. This file will be imported in `globals.css` — this is the single source
   of truth for all colours, typography, and spacing

### Step C — Open Claude Code in VS Code

Open the terminal in VS Code, navigate to your repo root, and run `claude`.

Paste this prompt:

```
I have completed the VendTrust UI design in Claude Design and I have a
set of handoff bundles ready to implement. Before we start, read:

- CLAUDE.md (project rules and constraints)
- docs/TECHNICAL_SPEC.md (full technical specification)
- design/handoffs/ (all the design handoff .zip bundles)
- apps/web/src/styles/design-tokens.css (the design token file)

Your task in this session is to implement the design system foundation
for the Next.js 14 frontend. This is NOT about business logic — it is
purely the visual foundation that all subsequent components will use.

Implement in this exact order:

1. Set up globals.css:
   Import design-tokens.css. Set up CSS reset. Set base font, background,
   and text colour using the design tokens. Set the body font to the
   typeface from the design system.

2. Set up Tailwind config (tailwind.config.ts):
   Extend the theme to include all design tokens as Tailwind utilities.
   Colours from --color-* tokens as tailwind colour names.
   Font sizes from --font-size-* tokens.
   Spacing from --spacing-* tokens.
   Border radius from the design system specs.

3. Create the base component library in apps/web/components/ui/:
   For each component, read the handoff bundle's component spec and
   implement it as a shadcn/ui-compatible React component in TypeScript:
   - Button (all variants and states)
   - Badge (all 5 compliance status variants)
   - Input (with error and success states)
   - Card
   - DataTable (with sort, pagination, row selection)
   - Sidebar (with all navigation groups)
   - TopBar (with breadcrumb, search, user menu)
   - CountdownTimer (with all 3 urgency states including pulse animation)

4. Create a design system preview page at apps/web/app/design-system/page.tsx:
   This page shows every component in every state, side by side. It is
   for development reference only — not linked from the main navigation.
   Include a section for each component type.

5. After implementing each component, tell me:
   - Which design token(s) it uses
   - Which state variations are implemented
   - What test I should run to verify it looks right

Do NOT implement any business logic, API calls, or page routing in this
session. Only the visual component foundation.

Start with globals.css and tailwind.config.ts. Show me the code before
writing any files.
```

### Step D — Iterating on the design in code

After the base components are implemented, you will iterate through each
session's screens. For each screen, paste this prompt into Claude Code:

```
Implement the [screen name] page from the design handoff bundle at
design/handoffs/[filename].zip.

Requirements:
- Use only components from apps/web/components/ui/ (already built)
- Use only design tokens from design-tokens.css (no hardcoded colours)
- All text must be keyboard-navigable (WCAG 2.1 AA)
- No API calls in this implementation — use mock data from a local
  fixture file at apps/web/lib/mock-data/[module].ts
- The page must match the handoff design exactly — if something does
  not match, stop and tell me before continuing
- TypeScript strict mode — no any types

After implementing, show me:
1. A screenshot description of what the page looks like at 1280px width
2. The list of components used and which design tokens each one applies
3. Any places where the handoff design required a design decision not
   covered by the existing component library

Do not connect this page to any backend or auth system yet — that comes
in a later session.
```

---

## Common mistakes to avoid in Claude Design

Based on what other teams have experienced:

**Do not start designing without the design system.** The first thing you do
in Claude Design is the design system setup. Every other prompt assumes it.
If you skip it, you will get a different visual style on each screen and
no way to make them consistent.

**Do not try to design all 15 screens in one session.** The tool has a token
budget. Plan which screens go in which session (the sessions above are
already optimised for this). Two dense sessions consume roughly half your
weekly Pro quota.

**Do not accept the first output without checking it against the brief.**
After each screen is generated, check: are the colours from the design system?
Does the typography match? Is the spacing consistent? Are status badges using
the right colours? If anything is off, say exactly what is wrong — not "fix
the design" but "the badge for Material-Critical uses red but the background
is too dark — make it #FCEBEB with #A32D2D text and #F09595 border."

**Do not use Claude Design for the handoff prompt.** The handoff to Claude Code
is done from Claude Design's export button, not by pasting design descriptions
into Claude Code. The .zip bundle contains structured design intent that Claude
Code reads directly. Do not try to describe the design in words to Claude Code —
let the bundle do the talking.

**Inline comments may disappear.** This is a known bug. If you leave an inline
comment on a specific element and Claude does not seem to have read it, repeat
it in the chat panel instead.
