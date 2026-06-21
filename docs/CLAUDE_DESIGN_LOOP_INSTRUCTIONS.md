# VendTrust — Design-Build Loop Instructions
## For Claude Design: upload this document at project start

---

## HOW THIS WORKFLOW WORKS

This document drives a design-build loop. For every screen:
1. Claude Design creates the screen
2. I review and approve it
3. Claude Design exports a handoff bundle
4. I take that bundle to Claude Code immediately
5. Claude Code builds and runs it
6. I verify it looks right in the browser
7. Only then do we move to the next screen

This means I always have working code after every screen. Never just designs.
Never just code. Both together, one screen at a time.

---

## THE RULE — read this before every screen

After completing each screen, write this exact message:

```
─────────────────────────────────────────
SCREEN [N] COMPLETE: [Screen Name]

What I built:
• [bullet: main thing]
• [bullet: key interaction or state shown]
• [bullet: any component variants visible]

To approve: type APPROVED
To change something: describe what to fix
─────────────────────────────────────────
After you type APPROVED, I will give you
the export command for Claude Code.
─────────────────────────────────────────
```

Wait. Do not start the next screen until APPROVED is received.
After APPROVED, immediately provide the export instructions.

---

## PRODUCT CONTEXT

VendTrust is a B2B compliance platform for Indian NBFC financial teams.
Primary users: Compliance Officers, CROs, IT Risk Managers, SysAdmins.
This is a professional tool, not a consumer app.

Design references: Stripe (restraint), Linear (dark sidebar), Mercury (trust
through typography), Vanta (compliance monitoring). Against: generic SaaS blue.

Feel: Precise. Trustworthy. Calm under pressure.

---

## DESIGN SYSTEM — locked values

### Colours
```
Page background:    #FAFAF8
Card surface:       #F5F4F0
Elevated surface:   #EEECEA
Border subtle:      rgba(28,25,23,0.08)
Border default:     rgba(28,25,23,0.14)
Text primary:       #1C1917
Text secondary:     #57534E
Text tertiary:      #A8A29E

Sidebar bg:         #18181B
Sidebar text:       #E4E4E7
Sidebar muted:      #71717A
Sidebar active bg:  rgba(99,91,255,0.15)
Sidebar active border: #635BFF

Accent:             #635BFF
Accent hover:       #4F46E5
Accent subtle:      #EEF2FF

Success:  bg #ECFDF5  border #6EE7B7  text #065F46
Warning:  bg #FFFBEB  border #FCD34D  text #92400E
Danger:   bg #FEF2F2  border #FCA5A5  text #991B1B
Info:     bg #EFF6FF  border #93C5FD  text #1E40AF
```

### Typography
Primary: Inter | Mono: JetBrains Mono (ALL regulatory IDs, OTP boxes, hashes)
Sizes: 11px / 12px / 13px / 14px(default) / 15px / 18px / 22px / 28px
Weights: 400 regular, 500 medium only. 600 max for headings.

### Shape
Border radius: 4px badges · 6px buttons · 8px cards · 12px large panels
Spacing base: 4px grid

### Components — exact states required for every interactive element

**Button:**
Primary: #635BFF bg, white text, 6px radius
Secondary: #F5F4F0 bg, border, dark text
Ghost: transparent, no border
Disabled: 40% opacity

**Badge (pill, 4px radius, 11px medium):**
Active/Compliant: #ECFDF5 bg #6EE7B7 border #065F46 text
Draft/Neutral: #F5F4F0 bg #D6D3D1 border #57534E text
Warning: #FFFBEB bg #FCD34D border #92400E text
Danger: #FEF2F2 bg #FCA5A5 border #991B1B text
Unassessed: transparent bg, dashed border, #A8A29E text

Materiality badges:
Critical: danger colours | High: warning | Medium: info | Non-Material: success

Role badges:
SysAdmin: #EDE9FE/#C4B5FD/#5B21B6 | CRO: accent colours
CO: info colours | IT Risk: #F0FDF4/#86EFAC/#166534
Legal: warning | Auditor: neutral | Vendor: muted neutral

**Input (36px height, 4px radius):**
Default: border-default | Focus: border accent + ring | Error: border danger + ring

**Data table:**
Header: #EEECEA bg, 11px uppercase #A8A29E, px-16px py-10px
Row: #F5F4F0 bg, 14px, px-16px py-12px, hover #EEECEA
Vendor ID column: JetBrains Mono 12px #A8A29E

**Sidebar item (36px height, px-12px, 6px radius):**
Default: #E4E4E7 text | Hover: rgba(255,255,255,0.06) bg
Active: rgba(99,91,255,0.15) bg + 2px #635BFF left border

---

## SCREENS — complete sequence

---

### SCREEN 0 — Design System Reference Page
**Purpose:** Lock the design language before any real screens.
**This is a developer reference page, not an app screen.**

Create a single long-scroll page showing:

SECTION 1 — COLOUR TOKENS
Show every colour as a rounded swatch (80×80px) with its hex value and
token name below. Group: Neutrals / Sidebar / Accent / Status colours.

SECTION 2 — TYPOGRAPHY SCALE
Show each type size with a sample sentence. Label: size, weight, use case.
Show Inter (body) and JetBrains Mono (identifiers) side by side.

SECTION 3 — BUTTONS
All 4 variants × all states (default, hover, active, disabled, loading)
in a grid. Label each cell.

SECTION 4 — BADGES
Every badge variant with its label. Show materiality tiers and role badges
as separate sub-groups.

SECTION 5 — FORM INPUTS
One input in each state: default, hover, focus, error (with message),
success (with checkmark). One CIN input in monospace showing format hint.

SECTION 6 — DATA TABLE
A 4-row table with all column types. Show one row hovered, one selected.

SECTION 7 — CARDS
Card with header, content, and footer sections. Show shadow.

SECTION 8 — SIDEBAR
A standalone sidebar (not inside the app shell) showing all nav groups,
one active item, section labels, and the user profile bottom section.

SECTION 9 — METRIC CARD
The summary number+label card. Show all 4 colour variants.

SECTION 10 — INCIDENT BANNER
Both states side by side: normal (amber) and critical (red, pulsing).

After I approve Screen 0, all design decisions are locked.
Every subsequent screen must use exactly these values.

---

### SCREEN 1 — Login Page
**Module:** Authentication | **Claude Code session:** Auth Session 1

Full-screen layout. No sidebar. Background #FAFAF8.

Centred card (400px wide, #F5F4F0 bg, border-default, 12px radius,
shadow-lg, 32px padding):

  VendTrust logo: small indigo square (8px, #635BFF, 4px radius) +
  "VendTrust" text — "Vend" 400 weight + "Trust" 500 weight, 18px, #1C1917
  Margin 24px below

  "Sign in to VendTrust" — 22px 500 #1C1917 centred
  "Your compliance data. Secured in India." — 13px #A8A29E centred
  Margin 24px

  "Work email *" label (12px 500 #57534E) + email input (36px, full width)
  Margin 12px
  "Password *" label + password input with show/hide eye icon (ti-eye, 16px)
  Margin 20px

  "Sign in" — PRIMARY button, full width, 40px height
  Margin 12px

  "Forgot your password?" — 13px #635BFF centred, no underline

  Outside main padding (border-top bg #EEECEA px-32px py-16px):
  "Access by invitation only. Contact your administrator." — 11px #A8A29E centred

Show TWO states on canvas:
  State A: empty form (default)
  State B: email filled, password filled, ready to submit

---

### SCREEN 2 — MFA Verification
**Module:** Authentication | **Claude Code session:** Auth Session 1

Same card width (400px). Replace content with:

  ti-shield-check icon (32px, #635BFF, centred, mb-16px)
  "Two-factor authentication" — 22px 500 centred
  "Enter the 6-digit code from your authenticator app." — 13px #A8A29E centred
  Margin 24px

  6 OTP boxes in a row, equal spacing:
    Each: 48px wide × 56px tall, 6px radius, border-default
    Font: JetBrains Mono 24px 500 centred
    Focus state: border #635BFF bg #EEF2FF
    Filled state: bg #EEF2FF text #635BFF

  Show TWO states:
    State A: 3 boxes filled (left half), 3 empty (right half) — mid-entry
    State B: all 6 filled — ready to verify

  Margin 24px
  "Verify code" — PRIMARY full width 40px

  Margin 16px
  "Resend code (28s)" — 13px #A8A29E centred
  "Resend code" text in #D6D3D1 (greyed — cooldown active)

  Margin 12px
  "Lost access? Contact your administrator." — 11px #A8A29E centred

---

### SCREEN 3 — Password Setup (First Login)
**Module:** Authentication | **Claude Code session:** Auth Session 1

Same card (400px). Step indicator at top of card:

Step indicator (below logo, above content):
  Three steps inline: [● Password] — [○ MFA Setup] — [○ Complete]
  Current: filled #635BFF circle | Complete: #065F46 circle + ti-check
  Future: empty circle, #D6D3D1
  Connected by thin lines. Labels 11px below circles.

Content:
  ti-key icon (32px, #635BFF, centred, mb-12px)
  "Create your password" — 22px 500 centred
  "Set a secure password to activate your account." — 13px #A8A29E centred
  Margin 20px

  "New password *" label + password input (show/hide toggle)

  Strength meter (full width, 4px height, 4px radius, mt-6px):
    4 segments: show "Good" state (3 filled: #FCA5A5, #FCD34D, #6EE7B7, empty)
    "Password strength: Good" — 11px below, colour #065F46

  Requirements checklist (mt-8px, gap 6px between items):
    ✓ At least 12 characters — ti-check 14px #065F46 + 12px #065F46 text
    ✓ Contains uppercase letter — same
    ○ Contains a number — ti-circle 14px #A8A29E + 12px #A8A29E text
    ○ Contains a special character — same

  Margin 16px
  "Confirm password *" label + password input

  Margin 20px
  "Set password & continue" — PRIMARY full width

---

### SCREEN 4 — MFA Setup (First Login)
**Module:** Authentication | **Claude Code session:** Auth Session 1

Wider card (480px). Step indicator shows MFA Setup as current step.

Content:
  "Set up two-factor authentication" — 22px 500 centred, mt-24px
  "Required for all users. Works with Google Authenticator, Authy, or any
  TOTP app." — 13px #A8A29E centred, mb-24px

  Two-column layout (equal width, gap 24px):

  LEFT:
    QR code (200×200px, bg #EEECEA, dashed border #D6D3D1, 8px radius)
    Inside: draw a simple QR-like grid pattern in #57534E

    "Can't scan?" — 12px #57534E, mt-12px
    Secret key box (bg #EEECEA border 6px radius px-12px py-8px):
    "JBSW Y3DP EHPK 3PXP" — JetBrains Mono 12px #635BFF
    "Copy code" ghost button (ti-copy icon, small, mt-8px)

  RIGHT:
    Numbered instructions (13px #57534E, line-height 1.8):
    1. Open your authenticator app
    2. Tap "+" to add account
    3. Choose "Scan QR code"
    4. Scan the code on the left

    "Enter the code from your app:" — 13px 500 #1C1917, mt-16px

    6 OTP boxes (40×48px each, same style as Screen 2)
    "Verify and complete →" PRIMARY button, full width of right column, mt-16px

---

### SCREEN 5 — App Shell (Normal State)
**Module:** Navigation | **Claude Code session:** Shell Session

The persistent frame. Show with Vendor Registry active.

SIDEBAR (240px, #18181B, full height):

  Logo area (48px, border-bottom rgba(255,255,255,0.08), px-16px):
    8px #635BFF square + "VendTrust" 15px + "v0.1" 10px #71717A right side

  Navigation (px-12px pt-16px):

  [no label]
  Dashboard (ti-home 16px)

  VENDORS [section label: 10px uppercase #71717A, px-12px mt-20px mb-4px]
  Vendor Registry (ti-building-store) ← ACTIVE: rgba(99,91,255,0.15) bg + 2px #635BFF left border
  Materiality (ti-chart-bar)
  Due Diligence (ti-shield-check)

  COMPLIANCE [section label]
  Controls (ti-list-check)
  Contracts (ti-file-text)
  Audit Trail (ti-history)

  INCIDENTS [section label]
  Incident Log (ti-alert-triangle)

  REPORTS [section label]
  Periodic Reviews (ti-calendar)
  Board Reports (ti-presentation)

  ADMIN [section label, slightly more muted]
  Users & Roles (ti-users)
  Settings (ti-settings)

  [Bottom, border-top rgba(255,255,255,0.08), p-12px]:
  Avatar 32px #635BFF "RC" white + "Rajesh Chandran" 13px 500 #E4E4E7
  "Compliance Officer" 11px #71717A below name

TOP BAR (56px, bg #F5F4F0, border-bottom rgba(28,25,23,0.08)):
  Left: "Vendor Registry" — 14px 500 #1C1917
  Right: ti-search 18px #A8A29E · ti-bell 18px #A8A29E (red badge "3") · Avatar 32px "RC"

CONTENT AREA (remaining width, bg #FAFAF8, p-24px):
  "Vendor Registry" — 22px 500
  "47 vendors across 3 materiality tiers" — 13px #57534E, mt-4px
  Grey placeholder rectangle (full width, 180px, #EEECEA, 8px radius,
  centred label "Vendor list content" 13px #A8A29E)

---

### SCREEN 6 — App Shell with Incident Banner
**Module:** Navigation | **Claude Code session:** Shell Session

Same as Screen 5 but add the incident banner strip between top bar and content.

Show THREE banner states vertically on canvas so I compare all:

STATE A — Normal (> 2 hours remaining):
  #FFFBEB bg, border-bottom 1px #FCD34D, 44px height, px-24px
  Left: ti-alert-triangle 18px #92400E + "INCIDENT ACTIVE —" 13px 500 #92400E
    + " Infosys BPO Ltd suffered a ransomware attack" 13px #92400E
  Centre: "RBI 6-HOUR WINDOW: " 11px #A8A29E uppercase +
    "04:17:33" JetBrains Mono 18px 500 #92400E
  Right: "View incident →" 13px #635BFF link

STATE B — Warning (1–2 hours remaining):
  Same layout, deeper amber. Timer: "01:22:15" — larger 20px, bolder

STATE C — Critical (< 60 min remaining):
  #FEF2F2 bg, border-bottom 1px #FCA5A5
  Timer: "00:47:12" in JetBrains Mono 22px 500 #991B1B
  Add pulsing red dot (8px circle, #991B1B) before timer
  All text in danger colours

---

### SCREEN 7 — User Management List (M09)
**Module:** M09 User Management | **Claude Code session:** M09 Session

Sidebar: "Users & Roles" active. Breadcrumb: "Users & Roles"

PAGE HEADER:
  Left: "Users & roles" — 22px 500
  Right: "+ Invite user" PRIMARY button

MFA WARNING BANNER (full width, mt-16px mb-16px):
  #FEF2F2 bg, border #FCA5A5, 8px radius, px-16px py-12px
  ti-shield-x 18px #991B1B + gap + "2 users with privileged roles have not
  completed MFA setup." 13px 500 #991B1B + " Require MFA →" 13px #635BFF

TAB NAV (mt-0 border-bottom full width):
  "Active users" badge(12) ← active | "Pending invitations" badge(3) | "Suspended" badge(1)
  Active: border-bottom 2px #635BFF, 14px 500 #635BFF
  Inactive: 14px #A8A29E

SEARCH (mt-16px mb-12px):
  Full width input, ti-search inside left 16px #A8A29E
  Placeholder: "Search by name or email..."

TABLE:
Headers: USER · ROLES · LAST LOGIN · MFA · STATUS · ACTIONS

Rows (show all 6, each detailed):

ROW 1 — Priya Sharma:
  Avatar 32px #635BFF "PS" · "Priya Sharma" 14px 500 · "priya.sharma@co.com" 12px #A8A29E
  [Compliance Officer blue badge] [IT Risk Manager green badge]
  "2 hours ago" 12px #A8A29E
  ti-shield-check 16px #065F46
  [Active] success badge · ti-dots-vertical 18px

ROW 2 — Arjun Nair:
  "AN" · "Arjun Nair" · "arjun.nair@co.com"
  [CRO accent badge]
  "Yesterday" · shield-check #065F46 · [Active] · dots

ROW 3 — Meera Krishnan:
  "MK" · "Meera Krishnan" · "meera.k@co.com"
  [SysAdmin purple badge]
  "3 days ago" · shield-check #065F46 · [Active] · dots

ROW 4 — Vikram Bose (MFA NOT SET UP):
  "VB" · "Vikram Bose" · "vikram.bose@co.com"
  [Compliance Officer]
  "Never" · ti-shield-x 16px #991B1B (tooltip bubble: "MFA not configured") · [Active] · dots

ROW 5 — Sunita Rao:
  "SR" · "Sunita Rao" · "sunita.rao@co.com"
  [Internal Auditor neutral badge]
  "1 week ago" · shield-check #065F46 · [Active] · dots

ROW 6 — Deepak Joshi (SUSPENDED):
  "DJ" avatar 32px #A8A29E (greyed) · "Deepak Joshi" #A8A29E · "deepak.joshi@co.com"
  [Legal Counsel amber badge]
  "2 weeks ago" · shield-check · [Suspended] danger badge · dots

PAGINATION (mt-16px right-aligned):
  "Showing 1–6 of 12 active users" 12px #A8A29E
  [← Prev] [1] [2] [Next →] buttons

---

### SCREEN 8 — Invite User Drawer (M09)
**Module:** M09 | **Claude Code session:** M09 Session

Show Screen 7 in background, dimmed (rgba(0,0,0,0.2) overlay).
Drawer slides from right: 420px wide, full height.

DRAWER (bg #F5F4F0, border-left rgba(28,25,23,0.14), shadow-lg on left):

  HEADER (border-bottom px-24px py-20px):
    "Invite new user" — 18px 500 #1C1917
    ti-x 20px #A8A29E — right side
    "An invitation email will be sent. Links expire in 24 hours." — 12px #A8A29E mt-4px

  SCROLLABLE BODY (px-24px py-20px):

    "Full name *" label → input, placeholder "Priya Sharma"
    mt-16px
    "Work email *" → input, placeholder "name@company.com"
    helper: "Must use your company email domain" 11px #A8A29E mt-4px
    mt-16px
    "Mobile number *" → input, placeholder "+91 98765 43210"
    helper: "Required for MFA setup on first login"
    mt-24px

    "Assign roles" — 15px 500 #1C1917 mb-4px
    "Users can hold multiple roles. Permissions combine." — 12px #A8A29E mb-12px

    ROLE CARDS (6 stacked, gap 8px):
    Each card: bg #FAFAF8, border rgba(28,25,23,0.08), 8px radius, px-14px py-12px
    Left: 16px checkbox (accent when checked)
    Right: role badge + name 13px 500 + description 12px #57534E below

    Card 1 (CHECKED — show checked state):
    [✓] [Compliance Officer blue] "Creates DD packs, manages controls and
    incidents. Cannot approve their own submissions."

    Cards 2–6 (unchecked):
    [ ] [SysAdmin purple] "Manages users, roles, and system configuration."
    [ ] [CRO accent] "Reviews and approves all material decisions. Cannot initiate."
    [ ] [IT Risk Manager green] "Manages cyber assessments and IT controls."
    [ ] [Legal Counsel amber] "Manages contracts and clause gap reports."
    [ ] [Internal Auditor neutral] "Read-only access to all records and evidence."

    mt-24px
    "Business unit" label → input, placeholder "Risk & Compliance" (optional)
    mt-16px
    "Department" label → input, placeholder "Operations" (optional)

  DRAWER FOOTER (fixed bottom, border-top, bg #F5F4F0, px-24px py-16px):
    "Cancel" GHOST button left · "Send invitation →" PRIMARY right

---

### SCREEN 9 — Edit Roles Drawer (M09)
**Module:** M09 | **Claude Code session:** M09 Session

Same drawer structure. Showing Priya Sharma's edit view.

HEADER: "Edit roles — Priya Sharma"

BODY:
  User info strip (bg #EEECEA, 8px radius, px-12px py-10px, mb-20px):
    Avatar 40px "PS" · "Priya Sharma" 15px 500 · "priya.sharma@co.com" 12px #A8A29E
    Below: "Last login: 2 hours ago" 12px · MFA: ti-shield-check "Enabled" 12px #065F46

  "Current roles" — 14px 500 mb-12px

  Same 6 role cards BUT:
  Card 1 [Compliance Officer] CHECKED
  Card 4 [IT Risk Manager] CHECKED
  Rest unchecked

FOOTER: "Cancel" ghost · "Update roles" PRIMARY

---

### SCREEN 10 — Vendor List Page (M01)
**Module:** M01 Vendor Registry | **Claude Code session:** M01 Session

Sidebar: "Vendor Registry" active. Breadcrumb: "Vendor Registry"

PAGE HEADER (mb-20px):
  "Vendor registry" — 22px 500 | "+ Register vendor" PRIMARY button right

METRIC CARDS (4 in a row, gap 12px, mb-24px):
  Each: bg #F5F4F0 border 8px radius px-16px py-14px shadow-sm
  Card 1: "47" 28px 500 #1C1917 · "Total vendors" 12px #A8A29E below
  Card 2: "34" 28px 500 #065F46 · "Active"
  Card 3: "8" 28px 500 #991B1B · "Material-Critical"
  Card 4: "5" 28px 500 #92400E · "Pending DD"

TWO COLUMN LAYOUT (full remaining height):

LEFT — Filter panel (200px, bg #F5F4F0, border-right, px-16px py-16px):
  "Filters" 14px 500 · "Clear all" 13px #635BFF right

  "MATERIALITY TIER" section label (mt-20px mb-8px)
  [✓] Material-Critical badge
  [✓] Material-High badge
  [ ] Material-Medium badge
  [ ] Non-Material badge
  [ ] Unassessed badge

  "STATUS" section label
  [✓] Active  [ ] Draft  [ ] Under review  [ ] Exited

  "VENDOR TYPE" section label
  [ ] IT outsourcing  [ ] SaaS  [ ] BPO
  [ ] Financial services  [ ] Professional services

RIGHT — Table (remaining width, pl-24px):
  Search input (full width, 36px, ti-search inside left, mb-16px)
  Placeholder: "Search by name, Vendor ID, PAN, or CIN..."

  TABLE:
  Headers: VENDOR ID · LEGAL NAME · TYPE · MATERIALITY · STATUS · ASSIGNED CO · LAST UPDATED · ACTIONS

  6 rows:

  ROW 1: VND-0001(mono) · "Infosys BPO Ltd"+"Infosys"(12px below) · IT Outsourcing · [Material-Critical] · [Active] · "RS" avatar+"R. Sharma" · "2 days ago" · dots
  ROW 2: VND-0002 · "Muthoot Finance"+"Muthoot" · Financial Services · [Material-High] · [Active] · "AN"+"A. Nair" · "5 days ago" · dots
  ROW 3: VND-0003 · "Signzy Technologies"+"Signzy" · SaaS · [Material-Medium] · [Active] · "PS"+"P. Sharma" · "1 week ago" · dots
  ROW 4: VND-0004 · "ValueFirst Digital" · BPO · [Unassessed](dashed) · [Draft](neutral) · "Unassigned"(italic #A8A29E) · "Today" · dots
  ROW 5: VND-0005 · "CAMS" · Financial Services · [Material-High] · [Under review](warning) · "MK"+"M. Krishnan" · "3 weeks ago" · dots
  ROW 6: VND-0006 · "NSDL Payments Bank" · Financial Services · [Non-Material] · [Active] · "SR"+"S. Rao" · "1 month ago" · dots

  Row hover state: show ROW 3 in hover state (bg #EEECEA, cursor pointer)

  PAGINATION (mt-16px right-aligned):
  "Showing 1–6 of 47 vendors" 12px #A8A29E
  [← Prev] [1] [2] [3] ... [8] [Next →]

---

### SCREEN 11 — Register Vendor — Step 1 (M01)
**Module:** M01 | **Claude Code session:** M01 Session

Breadcrumb: "Vendor Registry / Register vendor"
"Register new vendor" — 22px 500

STEP INDICATOR (mt-16px mb-24px):
  3 steps inline:
  [●1] Company identity ← current (#635BFF filled)
  — line —
  [○2] Address & contact (empty circle #D6D3D1)
  — line —
  [○3] Review & confirm (empty)
  Labels 11px below circles. Lines connecting between circles.

MAIN CARD (bg #F5F4F0 border 8px radius px-32px py-28px max-w-720px):

  "Company identity" — 15px 500 mb-20px

  Full width: "Legal registered name *" + input, placeholder "Infosys BPO Limited"
  mt-16px
  Full width: "Trade or brand name" + input, placeholder "Infosys"
  helper: "The name commonly used if different from legal name"
  mt-16px

  TWO COLS:
  "Company type *" SELECT — showing "Private Limited (Pvt Ltd)"
  "Website" — URL input (optional), placeholder "https://company.com"

  DIVIDER with centred label "Tax and regulatory identifiers"
  (thin lines either side, 12px uppercase #A8A29E, my-24px)

  THREE COLS:
  COL A — "CIN *":
    JetBrains Mono input
    placeholder "U67190TN2014PTC096978"
    helper "21 characters"
    SHOW SUCCESS STATE: value "U72900MH2019PTC123456" + green ti-check inside right

  COL B — "PAN *":
    JetBrains Mono input
    placeholder "ABCDE1234F"
    helper "10 characters: 5 letters, 4 digits, 1 letter"
    SHOW ERROR STATE: value "ABCD123" + red ti-x inside right
    Error message below: "PAN must be 10 characters: 5 letters, 4 digits, 1 letter"

  COL C — "GSTIN *":
    JetBrains Mono input
    placeholder "29ABCDE1234F1Z5"
    helper "15 characters"
    SHOW DEFAULT STATE (empty)

  CARD FOOTER (border-top mt-24px pt-20px):
  "Cancel" GHOST left · "Continue →" PRIMARY right (disabled — PAN has error)
  Show the disabled state clearly (40% opacity on Continue button)

---

### SCREEN 12 — Register Vendor — Step 2 (M01)
**Module:** M01 | **Claude Code session:** M01 Session

Same page structure. Step 1 shows ✓ checkmark. Step 2 is active.

MAIN CARD content:

  "Registered address" — 15px 500 mb-20px

  "Address line 1 *" full width — value: "Prestige Cyber Towers, 3rd Floor"
  mt-12px
  "Address line 2" full width — value: "Kadubeesanahalli, Outer Ring Road" (optional)
  mt-12px

  THREE COLS:
  "City *" — value: "Bengaluru"
  "State *" SELECT — showing "Karnataka"
  "Pincode *" JetBrains Mono — value: "560103"

  mt-12px
  "Country *" SELECT half width — showing "🇮🇳 India"

  DIVIDER: "Primary point of contact"

  THREE COLS:
  "Contact name *" — value: "Rahul Mehta"
  "Contact email *" — value: "rahul.mehta@infosys.com" + green checkmark
  "Contact phone *" — value: "+91 98765 43210"

CARD FOOTER: "← Back" GHOST · "Continue →" PRIMARY (enabled, all fields valid)

---

### SCREEN 13 — Register Vendor — Step 3 Review (M01)
**Module:** M01 | **Claude Code session:** M01 Session

Steps 1 ✓ and 2 ✓. Step 3 active.

MAIN CARD — two equal columns:

LEFT (inner card with subtle border):
  "Company identity" 14px 500, border-bottom pb-12px mb-12px
  Label/value pairs (label 11px uppercase #A8A29E, value 13px #1C1917):
  Legal name: Infosys BPO Limited
  Trade name: Infosys
  Company type: Private Limited (Pvt Ltd)
  CIN: U72900MH2019PTC123456 (JetBrains Mono)
  PAN: AABCI1234C (mono)
  GSTIN: 27AABCI1234C1Z5 (mono)
  Website: infosys.com (link style #635BFF)

RIGHT (inner card):
  "Address & contact" header
  Address: Prestige Cyber Towers, 3rd Floor
           Kadubeesanahalli, Outer Ring Road
           Bengaluru, Karnataka 560103
           🇮🇳 India
  Contact: Rahul Mehta
  Email: rahul.mehta@infosys.com
  Phone: +91 98765 43210

BELOW BOTH — info notice box:
  #EFF6FF bg, #93C5FD border, 8px radius, p-16px
  ti-info-circle 18px #1E40AF + "This vendor will be registered in Draft
  status. Complete a materiality assessment to make them Active." 13px #1E40AF

CARD FOOTER:
  "← Back" GHOST · "Register vendor" — use SUCCESS button style
  (#065F46 bg, white text — signals positive completion action)

---

### SCREEN 14 — Vendor Detail Page — Overview Tab (M01)
**Module:** M01 | **Claude Code session:** M01 Session

Breadcrumb: "Vendor Registry / Infosys BPO Limited"

PAGE HEADER (border-bottom pb-16px):
  Left:
    "Infosys BPO Limited" — 22px 500
    Below: "VND-0001" chip (mono 12px bg #EEECEA border 4px radius px-8px py-2px)
    + [Active] badge · inline, gap 8px
  Right:
    "Edit" GHOST (ti-edit icon) · "Initiate DD" SECONDARY · ti-dots-vertical 18px

TAB NAV (mt-0, border-bottom full width, px-0):
  Overview (ACTIVE: border-bottom 2px #635BFF text #635BFF) |
  Materiality | Due Diligence | Contracts | Controls | Incidents | Audit Trail
  Each: 14px px-16px py-12px

TWO COLUMNS (60/40 split, gap 24px, mt-24px):

LEFT:

  CARD — "Company details" (mb-16px):
    Header: "Company details" 15px 500 · "Edit" 13px #635BFF link right
    border-bottom pb-12px mb-16px
    Grid (2 cols, gap y-10px):
    Legal name: Infosys BPO Limited | Trade name: Infosys
    Company type: Private Limited | CIN: U72900MH2019PTC123456 (mono)
    PAN: AABCI1234C (mono) | GSTIN: 27AABCI1234C1Z5 (mono)
    Website: infosys.com (link) | Country: 🇮🇳 India

  CARD — "Subcontractor relationships":
    Header: "Subcontractor relationships" · "Add" ghost button right
    
    Indented tree (14px, line-height 2):
    🏦 Infosys Finance Ltd (Your NBFC) — small #635BFF chip
    └─ 🏢 Infosys BPO Limited ← this vendor (slightly highlighted)
           ├─ ☁️ AWS India (ap-south-1)    IT · 🇮🇳
           ├─ 📞 Genesys Cloud    SaaS · 🇮🇪 [Non-India warning chip]
           │      └─ 📡 Twilio    SaaS · 🇺🇸 [Outside India danger chip]
           └─ 🔐 Okta India    SaaS · 🇮🇳

    "View full graph →" — 13px #635BFF link, mt-12px

RIGHT:

  CARD — "Compliance summary" (mb-16px):
    Header: "Compliance summary"
    Items (border-bottom between each, py-10px):
    Materiality: [Material-High] · "Assessed 45 days ago" 11px #A8A29E
    Due Diligence: [Approved] success badge · "DD-2024-0089" mono 12px
    Active incidents: "0 open" 13px #065F46
    Next re-attestation: "47 days" 13px + thin amber progress bar (60% full)
    Controls: "12 / 14" 13px + mini bar (12 green + 2 red segments, 6px height)

  CARD — "Primary contact" (mb-16px):
    Avatar 40px "RM" #635BFF · "Rahul Mehta" 15px 500 · "Vendor contact" 12px #A8A29E
    ti-mail 14px #A8A29E · "rahul.mehta@infosys.com" 13px #635BFF (link)
    ti-phone 14px #A8A29E · "+91 98765 43210" 13px

  CARD — "Quick actions":
    "Quick actions" header
    3 SECONDARY buttons stacked (gap 8px, each full width):
    ti-chart-bar + "Run materiality assessment →"
    ti-shield-check + "Initiate due diligence →"
    ti-upload + "Upload contract →"

---

### SCREEN 15 — Vendor Detail — Audit Trail Tab (M01)
**Module:** M01 | **Claude Code session:** M01 Session

Same page header and tabs as Screen 14. "Audit Trail" tab now ACTIVE.

FILTER BAR (flex row, gap 12px, mb-16px):
  Date range: "01 Jan 2026 — Today" SECONDARY button (ti-calendar icon)
  Event type: "All events" SECONDARY (dropdown arrow)
  User: "All users" SECONDARY
  "Export CSV" GHOST (ti-download, right-aligned ml-auto)

AUDIT LOG ENTRIES (5 entries, stacked cards, gap 8px):

ENTRY 1 (most recent):
  Card bg #FAFAF8 border 8px radius px-16px py-14px
  Top row (flex, gap 12px, items-center):
    [Status changed] info badge · "12 Jun 2026, 14:32:07 IST" JetBrains Mono 11px #A8A29E
    · "Priya Sharma" 13px #635BFF · "Compliance Officer" 11px #A8A29E
    · "192.168.1.45" mono 11px #D6D3D1
  
  Changed field (mt-8px flex items-center gap-12px):
    "vendor_status" label 11px uppercase #A8A29E
    [Draft] neutral badge → ti-arrow-right 14px #A8A29E → [Active] success badge
  
  "Reason: Materiality assessment approved by A. Nair (CRO)" — 12px #57534E, mt-8px
  
  Footer (border-top mt-8px pt-8px):
  "Entry hash: 3f7a2c9b4d..." mono 10px #D6D3D1 · "Verify chain →" 10px #A8A29E link

ENTRY 2:
  [Approved] success badge · "12 Jun 2026, 14:31:55 IST" · "Arjun Nair" · "CRO"
  "Materiality assessment DD-MA-0089 approved. Score: 14/18. Tier: Material-High."
  No changed field row — just the action text. Entry hash footer.

ENTRY 3:
  [Created] neutral badge · "08 Jun 2026, 10:15:22 IST" · "Priya Sharma"
  "Submitted materiality assessment for CRO approval."
  Entry hash footer.

ENTRY 4:
  [Updated] info badge · "05 Jun 2026, 09:00:00 IST" · "Priya Sharma"
  Changed field: "primary_contact_email"
  Before: "old.contact@infosys.com" (struck through, #A8A29E)
  After: "rahul.mehta@infosys.com" (#065F46, normal)
  "Reason: Contact person changed after internal restructuring." 12px #57534E
  Entry hash footer.

ENTRY 5 (oldest):
  [Created] neutral badge · "01 Jun 2026, 16:45:31 IST" · "Priya Sharma"
  "Vendor registered in Draft status. Initial record created."
  Entry hash footer.

---

### SCREEN 16 — Subcontractor Graph View (M01)
**Module:** M01 | **Claude Code session:** M01 Session

Full content area as graph. No column layout.
Breadcrumb: "Vendor Registry / Infosys BPO Limited / Subcontractor Graph"

TOOLBAR (full width, bg #F5F4F0, border-bottom, px-24px py-12px flex):
  Left: "Subcontractor graph — Infosys BPO Limited" 15px 500
  Right: ti-zoom-in 18px ghost · ti-zoom-out ghost · "Fit to screen" SECONDARY · "Add subcontractor" PRIMARY

GRAPH CANVAS (full remaining area, bg #FAFAF8, relative):

NODES:
  Node 1 — NBFC ROOT "Infosys Finance Ltd":
    200×72px card, #635BFF bg, white text, 8px radius
    ti-building-bank 16px + "Infosys Finance Ltd" 14px 500 + "Your NBFC" 11px below
    Position: top centre

  Node 2 — THIS VENDOR "Infosys BPO Ltd":
    200×72px, #EEF2FF bg, border 2px #635BFF, 8px radius
    ti-building-store + "Infosys BPO Ltd" 14px 500 #4338CA + "Direct vendor · IT" 11px
    Position: centre (main node — slightly highlighted)

  Node 3 — "AWS India":
    180×64px, #F5F4F0 bg, border-default, 8px radius
    ☁️ + "AWS India (ap-south-1)" 13px 500 + "Cloud · 🇮🇳" 11px #A8A29E
    Position: bottom left

  Node 4 — "Genesys Cloud":
    180×64px, #FFFBEB bg, border 1px #FCD34D, 8px radius (WARNING)
    📞 + "Genesys Cloud" 13px 500 #92400E + "SaaS · 🇮🇪 Ireland" 11px
    [Non-India] warning chip below name
    Position: bottom centre

  Node 5 — "Twilio" (5th party):
    160×60px, #FEF2F2 bg, border 1px #FCA5A5, 8px radius (DANGER)
    📡 + "Twilio" 13px 500 #991B1B + "SaaS · 🇺🇸 USA" 11px
    [Outside India] danger chip
    Position: below Node 4

  Node 6 — "Okta India":
    180×64px, normal card style
    🔐 + "Okta India" + "SaaS · 🇮🇳" 11px
    Position: bottom right

EDGES:
  1→2: solid 2px #D6D3D1, arrow marker
  2→3: solid 1.5px #D6D3D1
  2→4: solid 1.5px #FCD34D (amber — warning)
  4→5: dashed 1.5px #FCA5A5 (red — danger, outside India chain)
  2→6: solid 1.5px #D6D3D1

SIDE PANEL (shown — Node 4 "Genesys Cloud" is clicked):
  Right side, 280px, bg #F5F4F0, border-left, full canvas height
  
  Header: "Genesys Cloud" 15px 500 · ti-x 18px right
  [Non-India entity] warning badge, mt-4px
  "SaaS · 🇮🇪 Ireland" 13px #A8A29E
  
  Divider, then:
  Service: "Contact centre platform and telephony"
  Status: [Active] badge
  Consent date: "14 Mar 2024"
  Added by: "Priya Sharma"
  
  WARNING BOX (bg #FFFBEB border #FCD34D 8px radius p-12px mt-16px):
  ti-alert-triangle 14px #92400E + "This entity is outside India. Ensure a
  signed DPA is in place for any data transfer." 12px #92400E
  
  "Edit relationship →" GHOST button at bottom

---

## AFTER EVERY SCREEN IS APPROVED

Show me this message:
```
─────────────────────────────────────────
✓ SCREEN [N] APPROVED: [Name]

EXPORT STEPS FOR CLAUDE CODE:
1. Click "Export" (top-right of Claude Design)
2. Select "Handoff to Claude Code"
3. Copy the bundle URL or download the .zip
4. Open VS Code terminal in your repo
5. Run: claude
6. Paste the Claude Code prompt below

─────────────────────────────────────────
CLAUDE CODE PROMPT FOR THIS SCREEN:
[paste the matching prompt from the
 CLAUDE_CODE_LOOP_PROMPTS.md file]
─────────────────────────────────────────
```

Then wait for me to confirm I have built it in Claude Code
before continuing to the next screen.
