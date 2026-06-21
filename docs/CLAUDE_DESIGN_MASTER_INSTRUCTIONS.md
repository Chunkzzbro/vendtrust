# VendTrust — Claude Design Master Instructions
## Upload this document to Claude Design. Read all of it before starting.

---

## IMPORTANT: How to work with me

You are designing the VendTrust compliance platform.
I am a first-time Claude Design user. I need you to work in a specific way.

**The rule for every single screen:**
1. Design ONE screen at a time
2. Show it to me on the canvas
3. Write this exact message in the chat: "Screen [N] — [Name] is ready for
   your review. Type APPROVED to continue to the next screen, or tell me
   what to change."
4. Wait. Do not start the next screen until I type APPROVED.
5. If I give feedback, apply all changes, show me the updated screen,
   then ask for approval again.
6. Only move forward when I explicitly type APPROVED.

This is non-negotiable. Never design two screens in one go.
Never assume approval. Always wait.

---

## What VendTrust is

VendTrust is a B2B compliance management platform used by Indian NBFC
(Non-Banking Financial Company) compliance teams. Users are:
- Chief Risk Officers (CRO) — executive, needs summary views
- Compliance Officers (CO) — operational, needs task-focused views
- IT Risk Managers — manages cyber/IT specific tasks
- System Administrators (SysAdmin) — manages user accounts

This is NOT a consumer app. It is a professional tool used under pressure,
sometimes during a compliance emergency where missing a deadline costs money
and triggers regulatory action.

**Design references to study before starting:**
- Stripe dashboard: restraint, colour only for status, one key number first
- Linear app: dark sidebar + light content, opacities for hierarchy
- Mercury (fintech bank): trust through typography, never decoration
- Vanta (compliance tool): control monitoring patterns
- Against Drata: avoid alert fatigue and overwhelming primary views

---

## Design language — what this product must feel like

**Feel:** Precise. Trustworthy. Calm under pressure.
Like a Bloomberg Terminal met Notion — serious and data-dense but not cold.
Indian regulatory context, internationally professional standard.

**Must NOT feel like:** Playful, startup-trendy, generic SaaS blue,
template-like, artificially cheerful, or consumer-friendly.

---

## Colour system — use these exact values

### Base palette (warm neutrals — not cool greys)
```
Page background:    #FAFAF8
Card/surface:       #F5F4F0
Elevated surface:   #EEECEA
Border subtle:      rgba(28,25,23,0.08)
Border default:     rgba(28,25,23,0.14)
Border strong:      rgba(28,25,23,0.24)
Text primary:       #1C1917
Text secondary:     #57534E
Text tertiary:      #A8A29E
Text inverse:       #FAFAF8
```

### Sidebar (always dark)
```
Sidebar background:      #18181B
Sidebar text:            #E4E4E7
Sidebar text muted:      #71717A
Sidebar border:          rgba(255,255,255,0.08)
Sidebar hover:           rgba(255,255,255,0.06)
Sidebar active bg:       rgba(99,91,255,0.15)
Sidebar active border:   #635BFF  (left border, 2px)
```

### Brand accent (indigo-purple — used sparingly)
```
Accent:              #635BFF
Accent hover:        #4F46E5
Accent subtle bg:    #EEF2FF
Accent text:         #4338CA
```

### Status colours (semantic only — never decorative)
```
Compliant/Success:
  Background: #ECFDF5   Border: #6EE7B7   Text: #065F46

Attention/Warning:
  Background: #FFFBEB   Border: #FCD34D   Text: #92400E

Non-compliant/Danger:
  Background: #FEF2F2   Border: #FCA5A5   Text: #991B1B

Informational:
  Background: #EFF6FF   Border: #93C5FD   Text: #1E40AF

Neutral/Default:
  Background: #F5F4F0   Border: #D6D3D1   Text: #57534E
```

---

## Typography

**Primary font:** Inter (from Google Fonts)
**Monospace font:** JetBrains Mono — use this for ALL regulatory identifiers:
PAN numbers, CIN numbers, GSTIN numbers, Vendor IDs (VND-0001), audit
log hashes, timestamps in audit views, OTP boxes.

**Type scale:**
```
Extra small:   11px / regular (labels, captions, legal fine print)
Small:         13px / regular (secondary text, table content)
Base:          14px / regular (DEFAULT — body text, table rows)
Medium:        15px / regular (slightly emphasised body)
Large:         18px / medium  (section headings)
XL:            22px / medium  (page headings)
Display:       28px / medium  (big numbers: posture score, countdown timer)
Mono small:    12px / regular (regulatory IDs in tables)
Mono base:     13px / regular (regulatory IDs in detail views)
```

**Weight rule:** 400 (regular) and 500 (medium) ONLY.
600 maximum for headings. Never 700 or 800 — too heavy.

---

## Spacing and shape

**Base grid:** 4px
```
4px / 8px / 12px / 16px / 20px / 24px / 32px / 40px / 48px / 64px
```

**Border radius:**
```
4px  — badges, chips, small elements, OTP boxes, inputs
6px  — buttons, dropdowns, tags
8px  — cards, panels, modals, drawers
12px — large cards, full-screen overlays
```

**Shadows:**
```
Small:  0 1px 2px rgba(0,0,0,0.05)
Medium: 0 2px 8px rgba(0,0,0,0.08)
Large:  0 8px 24px rgba(0,0,0,0.10)
```

---

## Components — exact specification

### Buttons
```
Primary:
  Background #635BFF, white text, 6px radius, px-16px py-8px
  Hover: #4F46E5, slight lift (transform scale 1.01)
  Active: scale 0.99
  Disabled: 40% opacity, not-allowed cursor
  Loading: shows spinner, disabled

Secondary:
  Background #F5F4F0, border rgba(28,25,23,0.14), text #1C1917
  Hover: background #EEECEA

Ghost:
  No background, no border, text #57534E
  Hover: background #EEECEA

Destructive:
  Background #FEF2F2, border #FCA5A5, text #991B1B
```

### Badges (pill shape, 4px radius)
```
Text: 11px / medium, padding: 2px 8px

Compliant:         bg #ECFDF5  border #6EE7B7   text #065F46
Attention needed:  bg #FFFBEB  border #FCD34D   text #92400E
Non-compliant:     bg #FEF2F2  border #FCA5A5   text #991B1B
Not applicable:    bg #F5F4F0  border #D6D3D1   text #57534E
Unassessed:        bg transparent  border dashed #D6D3D1   text #A8A29E
Draft:             bg #F5F4F0  border #D6D3D1   text #78716C
Active:            bg #ECFDF5  border #6EE7B7   text #065F46
Exited:            bg #F5F4F0  border #D6D3D1   text #A8A29E + strikethrough

Materiality tiers:
  Material-Critical:  bg #FEF2F2  border #FCA5A5  text #991B1B
  Material-High:      bg #FFFBEB  border #FCD34D  text #92400E
  Material-Medium:    bg #EFF6FF  border #93C5FD  text #1E40AF
  Non-Material:       bg #ECFDF5  border #6EE7B7  text #065F46
  Unassessed:         bg transparent  border dashed #D6D3D1  text #A8A29E

Role badges:
  SysAdmin:              bg #EDE9FE  border #C4B5FD  text #5B21B6
  CRO:                   bg #EEF2FF  border #818CF8  text #4338CA
  Compliance Officer:    bg #EFF6FF  border #93C5FD  text #1E40AF
  IT Risk Manager:       bg #F0FDF4  border #86EFAC  text #166534
  Legal Counsel:         bg #FFFBEB  border #FCD34D  text #92400E
  Internal Auditor:      bg #F5F4F0  border #D6D3D1  text #57534E
  Vendor Contact:        bg #FAFAF8  border #E7E5E4  text #78716C
```

### Form inputs
```
Height: 36px
Border: 1px rgba(28,25,23,0.14), 4px radius
Padding: 0 12px
Font: 14px regular

States:
  Default:  border default colour
  Hover:    border rgba(28,25,23,0.24)
  Focus:    border #635BFF + ring 2px #635BFF at 15% opacity
  Error:    border #FCA5A5 + ring 2px #FCA5A5 at 15% opacity + red X icon
  Success:  green checkmark icon inside right side of input, no border change
  Disabled: 50% opacity, not-allowed cursor

Error message: 11px, #991B1B, 4px below the input

Regulatory identifier inputs (CIN, PAN, GSTIN):
  Font: JetBrains Mono 13px
  Placeholder in monospace: "U67190TN2014PTC096978" for CIN etc.
  Helper text below: "21 characters, e.g. U67190TN2014PTC096978"
```

### Sidebar navigation
```
Width: 240px, fixed, never collapsible
Background: #18181B
Top padding: 16px
Logo area: 48px tall, border-bottom rgba(255,255,255,0.08), padding 0 12px

Section label:
  10px / medium / uppercase / letter-spacing 0.08em
  Color: #71717A
  Padding: 0 12px, margin-top 20px, margin-bottom 4px

Navigation item:
  Height: 36px, padding 0 12px, 6px radius
  Font: 14px / regular
  Color (default): #E4E4E7
  Icon: 16px Lucide outline, margin-right 8px, same colour as text
  Hover: background rgba(255,255,255,0.06)
  Active: background rgba(99,91,255,0.15) + left border 2px #635BFF

Bottom user section:
  Border-top rgba(255,255,255,0.08), padding 12px
  Avatar: 32px circle, accent bg (#635BFF), white initials, 13px font
  Name: 13px / medium / #E4E4E7
  Role text: 11px / #71717A
  Hover: show "Sign out" text fade in
```

### Data table
```
Header row:
  Background: #EEECEA
  Border-bottom: 1px rgba(28,25,23,0.14)
  Text: 11px / medium / uppercase / letter-spacing 0.06em / #A8A29E
  Padding: 8px 16px

Data rows:
  Background: #F5F4F0 (alternating: every other row #FAFAF8)
  Border-bottom: 1px rgba(28,25,23,0.08)
  Text: 14px / regular / #1C1917
  Padding: 12px 16px
  Hover: background #EEECEA
  Selected: background #EEF2FF + left border 2px #635BFF

Sort indicators: small chevron icon in header, accent colour when active

Vendor ID column: JetBrains Mono 12px, #A8A29E
```

### Cards
```
Background: #F5F4F0
Border: 1px rgba(28,25,23,0.08)
Border-radius: 8px
Shadow: 0 1px 2px rgba(0,0,0,0.05)
Padding: 20px

Card header: border-bottom 1px rgba(28,25,23,0.08), padding-bottom 16px
Card title: 15px / medium / #1C1917
Card subtitle: 13px / regular / #57534E
```

### App shell layout
```
Sidebar: 240px fixed left, full height, #18181B
Top bar: 56px fixed top (after sidebar), bg #F5F4F0, border-bottom rgba(28,25,23,0.08)
Content area: remaining width, background #FAFAF8, padding 24px
```

---

## Screens to design — in this exact order

**Do ONE at a time. Wait for APPROVED before the next.**

### PHASE 1 — Design system reference page

**Screen 0 — Design system reference**
Before any real screens, create a design system reference page showing:
- Full colour palette with token names and hex values
- Typography scale with example text at each size
- All button variants and states side by side
- All badge variants (compliance status, materiality, roles)
- Form input in all states (default, hover, focus, error, success)
- Card component example
- Sidebar navigation example (dark, standalone)
- Data table (3 sample rows with different status badges)
- Metric card (the summary number+label card style)

This is a developer reference page, not a real app screen.
After I approve this, the design system is locked. Everything else follows it.

---

### PHASE 2 — Authentication screens

**Screen 1 — Login page**

Full-screen layout. No sidebar. Warm off-white background (#FAFAF8).

Centre of screen: a card (400px wide, bg #F5F4F0, border, 12px radius,
shadow large, padding 32px inside).

Inside the card, top to bottom:
  VendTrust wordmark logo (white text would be invisible — use dark text
  "#1C1917" on the light card. Make the logo: "Vend" in regular weight +
  "Trust" in medium weight, 22px, with a small indigo square before it)
  
  Margin 24px below logo
  
  Heading: "Sign in to VendTrust"  (22px medium, #1C1917, centred)
  Subtext: "Your compliance data. Secured in India."  (13px, #A8A29E, centred)
  
  Margin 24px below subtext
  
  Label "Work email" (12px medium, #57534E) above input
  Input: email type, placeholder "name@company.com" (36px height, full width)
  
  Margin 12px
  
  Label "Password" above input
  Input: password type, show/hide toggle icon inside right edge (16px eye icon)
  
  Margin 20px
  
  "Sign in" button: PRIMARY, full width, 40px height
  
  Margin 12px
  
  "Forgot your password?" link: 13px, #635BFF, centred
  
  Outside the padding (border-top, background #EEECEA, padding 16px 32px):
  "Access is by invitation only. Contact your system administrator."
  (11px, #A8A29E, centred)

---

**Screen 2 — MFA verification screen**

Same card layout (400px, same card style as login).
Replace the login content with:

  Lock icon (Lucide shield-check, 32px, #635BFF, centred, margin-bottom 16px)
  
  Heading: "Two-factor authentication" (22px medium, centred)
  Subtext: "Enter the 6-digit code from your authenticator app."
  (13px, #A8A29E, centred, margin-bottom 24px)
  
  OTP input — 6 individual boxes in a row, evenly spaced:
    Each box: 48px wide × 56px tall
    Border: 1px rgba(28,25,23,0.14), 6px radius
    Font: JetBrains Mono, 24px, medium, centred in box
    Focus state: border #635BFF, background #EEF2FF
    Filled state: background #EEF2FF, text #635BFF
  
  Margin 24px
  
  "Verify code" button: PRIMARY, full width, 40px height
  
  Margin 16px
  
  "Didn't receive a code? Resend  (30s)"  — 13px, #A8A29E, centred
  "Resend" is a link in #635BFF but currently greyed out (#D6D3D1) showing
  it's in cooldown. The "(30s)" shows countdown.
  
  Margin 16px
  
  "Lost access to your authenticator? Contact your administrator."
  (11px, #A8A29E, centred)

---

**Screen 3 — Password setup (first login)**

Same card layout (400px).
Replace content with:

  Key icon (Lucide key, 32px, #635BFF, centred, margin-bottom 16px)
  
  Heading: "Create your password" (22px medium, centred)
  Subtext: "You've been invited to VendTrust by Infosys Finance Ltd.
  Set a secure password to get started." (13px, #A8A29E, centred, margin-bottom 24px)
  
  Label "New password"
  Password input (full width, show/hide toggle)
  
  Password strength meter directly below input (no gap):
    4 segment bar, full width, 4px height, 4px radius, margin-top 6px
    Segment colours: first = #FCA5A5, then as strength increases →
    #FCD34D → #FCD34D → #6EE7B7
    Example state: show "Good" strength — 3 of 4 segments filled
    Below bar: "Password strength: Good" in 11px, colour matching last
    filled segment
  
  Requirements checklist (margin-top 8px):
    Show 4 items, 2 checked, 2 unchecked:
    ✓ At least 12 characters — 12px, #065F46, ti-check icon
    ✓ Contains uppercase letter — 12px, #065F46
    ○ Contains a number — 12px, #A8A29E, ti-circle icon
    ○ Contains a special character — 12px, #A8A29E
  
  Margin 16px
  
  Label "Confirm password"
  Password input (full width)
  
  Margin 20px
  
  "Set password & continue" button: PRIMARY, full width, 40px height

---

**Screen 4 — MFA setup (first login, after password)**

Wider card (480px to fit QR code layout).
Replace content with:

  Step indicator at top:
    Three steps in a row:
    [✓ Password] → [● MFA Setup] → [○ Complete]
    Completed: filled accent circle with checkmark
    Current: filled accent circle with dot
    Future: empty circle, text greyed
    Connected by lines between circles
    Text below each circle: 11px
  
  Heading: "Set up two-factor authentication" (22px medium, centred, margin-top 24px)
  Subtext: "Required for your account. Works with Google Authenticator,
  Microsoft Authenticator, or Authy." (13px, #A8A29E, centred, margin-bottom 24px)
  
  Two-column layout (equal width):
  
  LEFT column:
    QR code placeholder (200×200px square, #EEECEA background, dashed
    border #D6D3D1, 8px radius, centred)
    Inside: QR code grid pattern in #57534E (draw a simple QR-like grid)
    
    Below QR: "Can't scan?" in 12px #57534E
    Monospace secret key box:
      Background #EEECEA, border, 6px radius, padding 8px 12px
      Text: JetBrains Mono 12px #635BFF: "JBSW Y3DP EHPK 3PXP"
    "Copy code" ghost button below (small, with ti-copy icon)
  
  RIGHT column:
    Numbered instruction list (13px, #57534E, line-height 1.7):
    1. Open your authenticator app
    2. Tap "+" to add a new account
    3. Choose "Scan QR code"
    4. Scan the code on the left
    
    Then: "Enter the code shown in your app:"
    (13px medium, #1C1917, margin-top 16px)
    
    OTP 6-box input (same style as Screen 2 but smaller — 40px × 48px boxes)
    
    "Verify and complete →" PRIMARY button below OTP
    Full width of the right column

---

### PHASE 3 — App shell and navigation

**Screen 5 — App shell (normal state)**

This is the persistent frame all other screens live inside.
Show it with "Vendor Registry" active in the sidebar and a placeholder
content area.

SIDEBAR (240px, left, full height, #18181B):

  Top (48px, border-bottom sidebar-border, px-16px, flex items-center):
    Small indigo square (8px, #635BFF, 4px radius)
    "VendTrust" wordmark: "Vend" regular + "Trust" medium, 15px, #E4E4E7
    Margin-left 8px between square and text
    Right side: "v0.1" in 10px #71717A
  
  Navigation (padding 16px 12px):
  
  [No section label for first group]
  Dashboard  (ti-home icon)
  
  VENDORS  [section label]
  Vendor Registry  (ti-building-store) ← ACTIVE STATE
  Materiality  (ti-chart-bar)
  Due Diligence  (ti-shield-check)
  
  COMPLIANCE  [section label]
  Controls  (ti-list-check)
  Contracts  (ti-file-text)
  Audit Trail  (ti-history)
  
  INCIDENTS  [section label]
  Incident Log  (ti-alert-triangle)
  
  REPORTS  [section label]
  Periodic Reviews  (ti-calendar)
  Board Reports  (ti-presentation)
  
  ADMIN  [section label, slightly different muted colour]
  Users & Roles  (ti-users)
  Settings  (ti-settings)
  
  [Bottom, above the edge, border-top sidebar-border, padding 12px]:
  Avatar circle (32px, #635BFF bg, "RC" initials in white, 13px medium)
  Right of avatar:
    "Rajesh Chandran" in 13px medium #E4E4E7
    "Compliance Officer" in 11px #71717A
  On hover over the bottom section: show "Sign out →" link

TOP BAR (56px, fixed top, left edge at sidebar right, bg #F5F4F0,
border-bottom rgba(28,25,23,0.08)):
  
  Left: Breadcrumb
    "Vendor Registry" in 14px medium #1C1917
    (Simple — only one level for this screen)
  
  Right (flex row, gap 16px, items-center):
    Search icon (ti-search, 18px, #A8A29E)
    Bell icon (ti-bell, 18px, #A8A29E) with red circle badge "3" (10px white)
    Avatar (32px, #635BFF, "RC", same as sidebar)

CONTENT AREA (remaining width, bg #FAFAF8, padding 24px):
  Show a simple placeholder:
    "Vendor Registry" in 22px medium, margin-bottom 4px
    "47 vendors across 3 materiality tiers" in 13px #57534E
    Then a grey placeholder rectangle (full width, 200px height, #EEECEA,
    8px radius) labelled "Vendor list loads here" in centred 13px #A8A29E

---

**Screen 6 — App shell with active incident banner**

Same as Screen 5 (Vendor Registry active) BUT add the incident banner
between the top bar and the content area.

INCIDENT BANNER — NORMAL STATE (> 2 hours remaining):
  Full width strip, bg #FFFBEB, border-bottom 1px #FCD34D
  Height: 44px, padding 0 24px
  
  Left: ti-alert-triangle icon (18px, #92400E) + "INCIDENT ACTIVE" in
    13px medium #92400E + "— Infosys BPO Ltd suffered a ransomware attack"
    in 13px regular #92400E
  
  Centre: "RBI 6-HOUR WINDOW:" in 11px medium #A8A29E uppercase +
    " 04:17:33" in JetBrains Mono 18px medium #92400E — this is the timer
  
  Right: "View incident →" link button (13px, #635BFF)

Also show a SECOND VERSION of just the banner in CRITICAL STATE (< 60 min):
  Bg #FEF2F2, border-bottom 1px #FCA5A5
  Text all in danger colours #991B1B
  Timer: "00:47:12" — shows red, slightly larger: 20px
  Add a pulsing red dot before the timer (8px circle, #991B1B, with
  CSS pulse animation ring)

Show both banner states stacked vertically on canvas so I can compare them.

---

### PHASE 4 — M09: User Management screens

**Screen 7 — User management list**

Full page inside the app shell (sidebar: "Users & Roles" active).
Breadcrumb: "Users & Roles"

PAGE CONTENT (inside the 24px padded content area):

Page header row:
  Left: "Users & roles" (22px medium, #1C1917)
  Right: "+ Invite user" (PRIMARY button, medium size)

MFA WARNING BANNER (full width, margin-top 16px, margin-bottom 16px):
  Bg #FEF2F2, border 1px #FCA5A5, 8px radius, padding 12px 16px
  flex row: ti-shield-x (18px #991B1B) + gap 10px + text:
  "2 users with privileged roles have not completed MFA setup." (13px medium #991B1B)
  + " Require MFA →" link (13px #635BFF)

TAB NAVIGATION (below banner):
  Three tabs: "Active users" with count badge (12) | "Pending invitations"
  with badge (3) | "Suspended" with badge (1)
  Active tab: border-bottom 2px #635BFF, text #635BFF, 14px medium
  Inactive: text #A8A29E, 14px regular
  Padding-bottom 0, border-bottom 1px rgba(28,25,23,0.08) running full width
  below the tabs

SEARCH BAR (margin-top 16px, margin-bottom 12px):
  Input, full width, 36px height, ti-search icon inside left (16px, #A8A29E)
  Placeholder: "Search users by name or email..."

DATA TABLE (full width):
  Headers: USER / ROLES / LAST LOGIN / MFA / STATUS / ACTIONS

  Show 6 rows with this data (realistic, varied):
  
  Row 1 — Priya Sharma
    Avatar: 32px circle, #635BFF bg, "PS" white initials
    "Priya Sharma" 14px medium
    "priya.sharma@infosysfinance.com" 12px #A8A29E below name
    Roles: [Compliance Officer badge in blue] [IT Risk Manager badge in green]
    Last login: "2 hours ago"
    MFA: ti-shield-check 16px in #065F46 (enabled)
    Status: Active badge
    Actions: ti-dots-vertical (18px)
  
  Row 2 — Arjun Nair
    Avatar: "AN", #635BFF
    "Arjun Nair"
    "arjun.nair@infosysfinance.com"
    Roles: [CRO badge in indigo]
    Last login: "Yesterday"
    MFA: ti-shield-check in #065F46
    Status: Active badge
    Actions: ti-dots-vertical

  Row 3 — Meera Krishnan
    Avatar: "MK", #635BFF
    "Meera Krishnan"
    "meera.k@infosysfinance.com"
    Roles: [SysAdmin badge in purple]
    Last login: "3 days ago"
    MFA: ti-shield-check in #065F46
    Status: Active badge
    Actions: ti-dots-vertical

  Row 4 — Vikram Bose  ← MFA NOT SET UP
    Avatar: "VB", #635BFF
    "Vikram Bose"
    "vikram.bose@infosysfinance.com"
    Roles: [Compliance Officer badge]
    Last login: "Never"
    MFA: ti-shield-x 16px in #991B1B with tooltip bubble "MFA not configured"
    Status: Active badge
    Actions: ti-dots-vertical

  Row 5 — Sunita Rao
    Avatar: "SR", #635BFF
    "Sunita Rao"
    "sunita.rao@infosysfinance.com"
    Roles: [Internal Auditor badge in grey]
    Last login: "1 week ago"
    MFA: ti-shield-check in #065F46
    Status: Active badge
    Actions: ti-dots-vertical

  Row 6 — Deepak Joshi  ← SUSPENDED
    Avatar: "DJ", #A8A29E (greyed out — suspended)
    "Deepak Joshi" (text #A8A29E, slightly muted)
    "deepak.joshi@infosysfinance.com"
    Roles: [Legal Counsel badge in amber]
    Last login: "2 weeks ago"
    MFA: ti-shield-check in #6EE7B7 (was set up, now suspended)
    Status: Suspended badge (danger variant)
    Actions: ti-dots-vertical

  Pagination (below table, right-aligned):
    "Showing 1–6 of 12 active users" in 12px #A8A29E
    [Previous] [1] [2] [Next] pagination buttons

---

**Screen 8 — Invite user drawer**

Show Screen 7 (User list) in the background but dimmed (overlay: rgba(0,0,0,0.2)).
A drawer slides in from the RIGHT: 420px wide, full height.

DRAWER PANEL (bg #F5F4F0, border-left rgba(28,25,23,0.14), shadow large left):

  HEADER (border-bottom rgba(28,25,23,0.08), padding 20px 24px):
    "Invite new user" in 18px medium #1C1917
    X close button (ti-x, 20px, #A8A29E, right side, ghost button)
    Below: "An invitation link will be emailed. Links expire after 24 hours."
    in 12px #A8A29E

  SCROLLABLE CONTENT (padding 24px):
  
  "Full name *" label → input, placeholder "Priya Sharma"
  Margin 16px
  "Work email *" label → input, placeholder "name@company.com"
    Helper text: "Must match your company email domain"
  Margin 16px
  "Mobile number *" label → input, placeholder "+91 98765 43210"
    Helper text: "Required for MFA setup on first login"
  Margin 24px
  
  Section heading: "Assign roles" (15px medium #1C1917, margin-bottom 12px)
  Subtext: "Users can hold multiple roles. Permissions combine." (12px #A8A29E)
  Margin 8px
  
  ROLE CARDS — 6 cards stacked, each:
    bg #FAFAF8, border rgba(28,25,23,0.08), 8px radius, padding 12px 14px
    Left: checkbox (16px, accent colour when checked)
    Right of checkbox: role badge + role name in 13px medium + description
      below in 12px #57534E
    Hover: bg #F5F4F0
    Margin-bottom 8px
    
    Show one role CHECKED as example (Compliance Officer):
    [✓] [Compliance Officer] (blue badge)
         "Creates DD packs, manages controls and incidents. Cannot approve
         their own submissions."
    
    Remaining unchecked:
    [ ] [SysAdmin] — "Manages users, roles, and system settings."
    [ ] [CRO] — "Reviews and approves all material decisions. Cannot initiate."
    [ ] [IT Risk Manager] — "Manages cyber assessments and IT controls."
    [ ] [Legal Counsel] — "Manages contracts and clause gap reports."
    [ ] [Internal Auditor] — "Read-only access to all records and evidence."
  
  INFO BOX (shown because no role is selected yet — or shown as example):
    bg #EFF6FF, border #93C5FD, 8px radius, padding 12px
    ti-info-circle (16px #1E40AF) + "Select at least one role to continue."
    12px #1E40AF
  
  "Business unit" label → input, placeholder "Risk & Compliance" (optional)
  Margin 16px
  "Department" label → input, placeholder "Operations" (optional)

  DRAWER FOOTER (fixed at bottom, border-top, bg #F5F4F0, padding 16px 24px):
    flex row: "Cancel" ghost button (left) + "Send invitation →" PRIMARY button (right)

---

**Screen 9 — Edit user roles drawer**

Same drawer style (420px from right), but showing Priya Sharma's details
(she already has Compliance Officer and IT Risk Manager).

DRAWER HEADER:
  "Edit roles — Priya Sharma" in 18px medium
  X close button

CONTENT:

  User info strip (not inputs — read-only display):
    Avatar 40px "PS" + Name 15px medium + Email 12px #A8A29E
    Below: Last login "2 hours ago" · MFA: ti-shield-check "Enabled" in
    success green
    bg #EEECEA, 8px radius, padding 12px, margin-bottom 20px

  Section heading: "Current roles" in 14px medium, margin-bottom 12px

  Same 6 role cards as Screen 8, but:
    Compliance Officer: CHECKED (pre-populated)
    IT Risk Manager: CHECKED (pre-populated)
    All others: unchecked

  CRO warning (shown only if CRO is checked — show it greyed/hidden for now):
    bg #FFFBEB, border #FCD34D, 8px radius, padding 12px
    "The CRO role is the approver in all Maker-Checker workflows.
    This user will be unable to initiate records."
    12px #92400E

FOOTER:
  "Cancel" ghost + "Update roles" PRIMARY button

---

**Screen 10 — Password setup (first login flow page)**

Re-show Screen 3 but updated with a connected step indicator.

Actually: this is the same as Screen 3. If you already designed it well,
this screen just confirms that Screen 3 was correct.
Just add the 3-step indicator at the top of the card:

[○ Password] — [○ MFA Setup] — [○ Complete]

Password step = current (filled accent circle).
This step indicator connects to Screen 4 (MFA setup).

Only design this if it differs significantly from Screen 3.
Type SAME AS SCREEN 3 if you think Screen 3 already covers it fully.

---

### PHASE 5 — M01: Vendor Registry screens

**Screen 11 — Vendor list page**

Full page inside app shell. Sidebar: "Vendor Registry" active (same as Screen 5).
Breadcrumb: "Vendor Registry"

CONTENT AREA:

PAGE HEADER (flex row, margin-bottom 20px):
  Left: "Vendor registry" in 22px medium #1C1917
  Right: "+ Register vendor" PRIMARY button

METRIC CARDS (4 cards in a row, gap 12px, margin-bottom 24px):
  Each card: bg #F5F4F0, border rgba(28,25,23,0.08), 8px radius,
  padding 16px, shadow small

  Card 1: "47" (28px medium #1C1917) + "Total vendors" (12px #A8A29E below)
  Card 2: "34" (28px medium #065F46 — success green) + "Active"
  Card 3: "8" (28px medium #991B1B — danger red) + "Material-Critical"
  Card 4: "5" (28px medium #92400E — warning amber) + "Pending DD"

TWO-COLUMN LAYOUT (below metric cards):

LEFT — Filter panel (200px, bg #F5F4F0, border-right rgba(28,25,23,0.08),
  padding 16px, full content height):

  Header: "Filters" (14px medium #1C1917) + "Clear all" link (13px #635BFF, right)

  Section "Materiality tier" (12px medium #57534E uppercase, margin-top 16px,
  margin-bottom 8px):
    Checkboxes with badges — 5 items stacked, 10px gap:
    [✓] [Material-Critical badge]   (checked, shown with accent checkbox)
    [✓] [Material-High badge]
    [ ] [Material-Medium badge]
    [ ] [Non-Material badge]
    [ ] [Unassessed badge]

  Section "Status" (same style label):
    [✓] Active
    [ ] Draft
    [ ] Under review
    [ ] Exited

  Section "Vendor type":
    [ ] IT outsourcing
    [ ] SaaS
    [ ] BPO
    [ ] Financial services
    [ ] Professional services
    [ ] Physical services

RIGHT — Table area (remaining width, padding-left 24px):

  SEARCH BAR (margin-bottom 16px):
    Input, full width, ti-search inside left, 36px height
    Placeholder: "Search by name, Vendor ID, PAN, or CIN..."

  DATA TABLE:
  Headers: VENDOR ID / LEGAL NAME / TYPE / MATERIALITY / STATUS /
    ASSIGNED CO / LAST UPDATED / ACTIONS

  Show 6 data rows:

  Row 1:
    VND-0001 (mono, #A8A29E) |
    "Infosys BPO Ltd" (14px medium) + "Infosys" (12px #A8A29E below) |
    "IT Outsourcing" |
    [Material-Critical] badge |
    [Active] badge |
    Avatar "RS" 24px + "R. Sharma" 13px |
    "2 days ago" 12px #A8A29E |
    ti-dots-vertical

  Row 2:
    VND-0002 |
    "Muthoot Finance" + "Muthoot" |
    "Financial Services" |
    [Material-High] |
    [Active] |
    Avatar "AN" + "A. Nair" |
    "5 days ago" |
    ti-dots-vertical

  Row 3:
    VND-0003 |
    "Signzy Technologies" + "Signzy" |
    "SaaS" |
    [Material-Medium] |
    [Active] |
    Avatar "PS" + "P. Sharma" |
    "1 week ago" |
    ti-dots-vertical

  Row 4:
    VND-0004 |
    "ValueFirst Digital" + "" |
    "BPO" |
    [Unassessed] |
    [Draft] |
    "Unassigned" in #A8A29E italic |
    "Today" |
    ti-dots-vertical

  Row 5:
    VND-0005 |
    "CAMS (Computer Age Management)" + "CAMS" |
    "Financial Services" |
    [Material-High] |
    [Under review] (warning badge) |
    Avatar "MK" + "M. Krishnan" |
    "3 weeks ago" |
    ti-dots-vertical

  Row 6:
    VND-0006 |
    "NSDL Payments Bank" + "NSDL" |
    "Financial Services" |
    [Non-Material] |
    [Active] |
    Avatar "SR" + "S. Rao" |
    "1 month ago" |
    ti-dots-vertical

  PAGINATION (margin-top 16px, flex row, right-aligned):
    "Showing 1–6 of 47 vendors" 12px #A8A29E
    [← Previous] [1] [2] [3] ... [8] [Next →] buttons

---

**Screen 12 — Register vendor form — Step 1**

Full page inside app shell. Sidebar: "Vendor Registry" active.
Breadcrumb: "Vendor Registry / Register vendor"

PAGE HEADER:
  "Register new vendor" (22px medium)
  "All fields marked * are required" (13px #A8A29E, margin-top 4px)

STEP INDICATOR (margin 20px 0):
  Three steps connected by lines:
  [1] ● Company identity ← current (filled accent circle, accent text below)
  ——
  [2] ○ Address & contact (empty circle, grey text)
  ——
  [3] ○ Review & confirm (empty circle, grey text)

MAIN CARD (bg #F5F4F0, border, 8px radius, padding 32px, max-width 720px):

  Section heading: "Company identity" (15px medium, margin-bottom 20px)
  
  ROW 1 — Full width:
    "Legal registered name *" label + input, placeholder "Infosys BPO Limited"
  
  ROW 2 — Full width:
    "Trade or brand name" label + input, placeholder "Infosys"
    Helper: "The name the company is commonly known as, if different"
  
  ROW 3 — Two columns (equal):
    "Company type *" label + SELECT dropdown
    Current value showing: "Private Limited (Pvt Ltd)"
    | "Website" label + URL input, placeholder "https://www.company.com"
  
  DIVIDER with label "Tax and regulatory identifiers" (12px medium uppercase
    #A8A29E, centered between two lines, margin 24px 0)
  
  ROW 4 — Three equal columns:
    Column A: "CIN *"
      Input, font JetBrains Mono 13px
      Placeholder: "U67190TN2014PTC096978"
      Helper: "21 characters — e.g. U67190TN2014PTC096978"
      SHOW SUCCESS STATE: value filled "U72900MH2019PTC123456" with green
      checkmark icon inside right of input
    
    Column B: "PAN *"
      Input, JetBrains Mono
      Placeholder: "ABCDE1234F"
      Helper: "10 characters: 5 letters, 4 digits, 1 letter"
      SHOW ERROR STATE: value "ABCD123" with red X icon and error message
      below: "PAN must be 10 characters: 5 letters, 4 digits, 1 letter"
    
    Column C: "GSTIN *"
      Input, JetBrains Mono
      Placeholder: "29ABCDE1234F1Z5"
      Helper: "15 characters"
      SHOW DEFAULT STATE (empty, no validation yet)

CARD FOOTER (border-top, margin-top 24px, padding-top 20px, flex row):
  Left: "Cancel" ghost button
  Right: "Continue →" PRIMARY button (disabled state since PAN has error)

---

**Screen 13 — Register vendor form — Step 2**

Same page structure. Step indicator: Step 1 ✓ completed, Step 2 ● active.

MAIN CARD — same width and style, content:

  Section heading: "Registered address" (15px medium, margin-bottom 20px)
  
  "Address line 1 *" — full width input, placeholder "Prestige Cyber Towers, 3rd Floor"
  Margin 12px
  "Address line 2" — full width input, placeholder "Kadubeesanahalli, Outer Ring Road" (optional)
  Margin 12px
  
  THREE COLUMNS:
    "City *" — input, placeholder "Bengaluru"
    "State *" — SELECT, showing "Karnataka"
    "Pincode *" — input, JetBrains Mono, placeholder "560103"
  
  Margin 12px
  "Country *" — SELECT (half width), showing "India" with flag emoji 🇮🇳
  
  DIVIDER: "Primary point of contact" (same style as previous step divider)
  
  THREE COLUMNS:
    "Contact name *" — input, placeholder "Rahul Mehta"
    "Contact email *" — input, placeholder "rahul.mehta@infosys.com"
      SHOW SUCCESS STATE with green checkmark
    "Contact phone *" — input, placeholder "+91 98765 43210"

CARD FOOTER:
  Left: "← Back" ghost button
  Right: "Continue →" PRIMARY button (enabled — all required fields filled)

---

**Screen 14 — Register vendor form — Step 3 (Review & confirm)**

Step indicator: Steps 1 ✓ and 2 ✓ completed, Step 3 ● active.

MAIN CARD — two equal columns side by side:

  LEFT COLUMN — card inside main card:
    Heading: "Company identity" (14px medium, border-bottom, padding-bottom 12px)
    Label/value pairs (12px #A8A29E label / 14px #1C1917 value, 10px between each):
    Legal name: Infosys BPO Limited
    Trade name: Infosys
    Company type: Private Limited (Pvt Ltd)
    CIN: U72900MH2019PTC123456  ← JetBrains Mono
    PAN: AABCI1234C  ← JetBrains Mono
    GSTIN: 27AABCI1234C1Z5  ← JetBrains Mono
    Website: infosys.com  ← link style

  RIGHT COLUMN — card inside main card:
    Heading: "Address & contact"
    Registered address: Prestige Cyber Towers, 3rd Floor, Kadubeesanahalli,
    Outer Ring Road, Bengaluru, Karnataka 560103, India
    Contact: Rahul Mehta
    Email: rahul.mehta@infosys.com
    Phone: +91 98765 43210

BELOW BOTH COLUMNS — info notice box:
  bg #EFF6FF, border #93C5FD, 8px radius, padding 16px
  ti-info-circle (18px #1E40AF) + "This vendor will be registered in Draft
  status. Complete a materiality assessment to activate the vendor in
  compliance workflows." (13px #1E40AF)

CARD FOOTER:
  Left: "← Back" ghost button
  Right: "Register vendor" PRIMARY button — GREEN (#065F46 bg, white text)
    to visually indicate completion

---

**Screen 15 — Vendor detail page — Overview tab**

Full page inside app shell. Sidebar: "Vendor Registry" active.
Breadcrumb: "Vendor Registry / Infosys BPO Limited"

PAGE HEADER (flex row, border-bottom rgba(28,25,23,0.08), padding-bottom 16px):
  Left:
    "Infosys BPO Limited" in 22px medium #1C1917
    Below: flex row — "VND-0001" chip (JetBrains Mono 12px, bg #EEECEA,
      border, 4px radius, px-8px py-2px) + [Active] badge
  Right: action buttons row:
    "Edit" GHOST button (ti-edit icon) |
    "Initiate DD" SECONDARY button |
    ti-dots-vertical menu (18px)

TAB NAVIGATION (margin-top 0, border-bottom running full width):
  Overview (ACTIVE — accent border, accent text) |
  Materiality | Due Diligence | Contracts | Controls | Incidents | Audit Trail
  Each: 14px, padding 12px 16px, cursor pointer

TWO-COLUMN LAYOUT (60% left / 40% right, gap 24px, margin-top 24px):

LEFT COLUMN:

  CARD 1 — "Company details" (card style, margin-bottom 16px):
    Header row: "Company details" 15px medium + "Edit" ghost link button right
    
    Grid of label/value pairs (3 per row where possible):
    Row 1: Legal name: Infosys BPO Limited | Trade name: Infosys
    Row 2: Company type: Private Limited | CIN: U72900MH2019PTC123456 (mono)
    Row 3: PAN: AABCI1234C (mono) | GSTIN: 27AABCI1234C1Z5 (mono)
    Row 4: Website: infosys.com (link) | Country: 🇮🇳 India
    
    Labels: 11px uppercase #A8A29E
    Values: 13px #1C1917

  CARD 2 — "Subcontractor relationships" (card style):
    Header row: "Subcontractor relationships" 15px medium +
      "Add subcontractor" ghost button (ti-plus icon) right
    
    Indented tree view (monospace-style, 14px, line-height 2):
    
    🏦 Infosys Finance Ltd (Your NBFC) — small purple chip
       └─ 🏢 Infosys BPO Limited ← this vendor (slightly highlighted row)
              ├─ ☁️ AWS India (ap-south-1)   IT / India 🇮🇳
              ├─ 📞 Genesys Cloud   SaaS / Ireland 🇮🇪
              │        └─ ⚡ Twilio   SaaS / USA 🇺🇸
              └─ 🔐 Okta India   SaaS / India 🇮🇳
    
    For "Genesys Cloud" — small warning chip: "Non-India entity"
    For "Twilio" — warning chip: "Outside India" in danger colour
    
    "View full graph →" link button (13px #635BFF, margin-top 12px)

RIGHT COLUMN:

  CARD 3 — "Compliance summary" (card style, margin-bottom 16px):
    Header: "Compliance summary"
    
    Items stacked (border-bottom between each):
    Materiality: [Material-High] badge + "Assessed 45 days ago" (11px #A8A29E)
    Due Diligence: [Approved] success badge + "DD-2024-0089" in mono 12px
    Active incidents: "0 open" in 13px #065F46
    Next re-attestation: "47 days" in 13px + thin progress bar below
      (bar is 60% full, amber colour — 47 of 80 days elapsed)
    Controls: "12 / 14 compliant" in 13px + mini green/red bar
      (12 green segments, 2 red segments, pill-shaped, 8px height, margin-top 4px)

  CARD 4 — "Primary contact" (card style, margin-bottom 16px):
    Avatar 40px "RM" + "Rahul Mehta" 15px medium + "Vendor contact" 12px #A8A29E
    Below: ti-mail icon + "rahul.mehta@infosys.com" (link, 13px)
    ti-phone icon + "+91 98765 43210" (13px)
    Both items: icon in #A8A29E, text in #635BFF

  CARD 5 — "Quick actions" (card style):
    Header: "Quick actions"
    Three full-width SECONDARY buttons stacked (gap 8px):
    "Run materiality assessment →" (ti-chart-bar icon left)
    "Initiate due diligence →" (ti-shield-check icon left)
    "Upload contract →" (ti-upload icon left)

---

**Screen 16 — Vendor detail page — Audit Trail tab**

Same page header and tabs as Screen 15. "Audit Trail" tab is now active.

CONTENT AREA (below tabs):

FILTER BAR (flex row, gap 12px, margin-bottom 16px):
  Date range picker: "01 Jan 2026 — Today" (secondary button style with
    ti-calendar icon)
  Event type dropdown: "All events" (secondary button with dropdown icon)
  User filter: "All users" (secondary button)
  "Export CSV" ghost button (ti-download icon, right-aligned)

AUDIT LOG ENTRIES (stacked cards, gap 8px):

Entry 1 (most recent):
  Card (bg #FAFAF8, border, 8px radius, padding 16px):
    Top row: [Status changed] chip (info badge) · "12 Jun 2026, 14:32:07 IST"
      (JetBrains Mono 12px #A8A29E) · "Priya Sharma" (13px link style) ·
      "Compliance Officer" (11px #A8A29E) · "192.168.1.45" (mono 11px #D6D3D1)
    
    Middle (margin-top 8px):
      Changed: vendor status
      [Draft] →  [Active]
      (Draft in neutral badge, arrow →, Active in success badge)
    
    Bottom (margin-top 8px, border-top, padding-top 8px):
      "Reason: Materiality assessment approved by A. Nair (CRO)" (12px #57534E)
    
    Footer (margin-top 8px):
      "Entry hash: 3f7a2c9b..." (JetBrains Mono 10px #D6D3D1) +
      "Verify chain →" link (10px #A8A29E)

Entry 2:
  [Approved] chip (success badge) · "12 Jun 2026, 14:31:55 IST"
    · "Arjun Nair" · "CRO" · "10.0.0.1"
  "Materiality assessment DD-MA-0089 approved"
  No changed fields — just action log
  Entry hash shown

Entry 3:
  [Created] chip (neutral badge) · "08 Jun 2026, 10:15:22 IST"
    · "Priya Sharma" · "Compliance Officer" · "192.168.1.45"
  Changed: materiality_assessment_submitted
  "Submitted for CRO approval. Score: 14/18. Suggested tier: Material-High.
  Final tier: Material-High (accepted)."
  Entry hash shown

Entry 4:
  [Updated] chip · "05 Jun 2026, 09:00:00 IST" · "Priya Sharma"
  Changed fields:
    primary_contact_email:
    Before: "old.contact@infosys.com" (text-secondary, light strikethrough)
    After:  "rahul.mehta@infosys.com" (text-primary, accent underline)
  "Reason: Contact changed after vendor reorganisation"
  Entry hash shown

Entry 5:
  [Created] chip · "01 Jun 2026, 16:45:31 IST" · "Priya Sharma" · System: No
  "Vendor registered in Draft status."
  Initial creation — no changed fields section, just the log note.
  Entry hash shown

---

**Screen 17 — Subcontractor graph view**

Full page inside app shell. Same breadcrumb area but content area is the graph.
Breadcrumb: "Vendor Registry / Infosys BPO Limited / Subcontractor Graph"

TOOLBAR (full-width strip above graph, bg #F5F4F0, border-bottom, padding 12px 24px):
  Left: "Subcontractor graph — Infosys BPO Limited" in 15px medium
  Right: zoom controls (ti-zoom-in / ti-zoom-out, 18px ghost buttons) +
    "Fit to screen" secondary button + "Add subcontractor" PRIMARY button

GRAPH CANVAS (full remaining height, bg #FAFAF8, relative to the shell):
  Show the ReactFlow-style node graph with these nodes and connections:

  Node 1 — ROOT — "Infosys Finance Ltd" (Your NBFC):
    Card 200×80px, bg #635BFF (accent), white text
    ti-building-bank icon 16px + name 14px medium + "Your NBFC" 11px
    8px radius
    Position: top centre of graph

  Node 2 — DIRECT VENDOR — "Infosys BPO Ltd":
    Card 200×80px, bg #EEF2FF, border 2px #635BFF, text #4338CA
    ti-building-store icon + "Infosys BPO Ltd" + "Direct vendor · IT Outsourcing"
    Position: centre (highlighted — this is the vendor we are viewing)

  Node 3 — 4TH PARTY — "AWS India (ap-south-1)":
    Card 180×70px, bg #F5F4F0, border rgba(28,25,23,0.14)
    ☁️ + "AWS India" + "Cloud / 🇮🇳 India"
    Position: bottom left

  Node 4 — 4TH PARTY — "Genesys Cloud":
    Card 180×70px, same card style
    📞 + "Genesys Cloud" + "SaaS / 🇮🇪 Ireland"
    Background #FFFBEB, border #FCD34D (warning — outside India)
    Warning chip "Non-India entity" below name
    Position: bottom centre

  Node 5 — 5TH PARTY — "Twilio":
    Card 160×65px, smaller, bg #FEF2F2, border #FCA5A5 (danger)
    📡 + "Twilio" + "SaaS / 🇺🇸 USA"
    Danger chip "Outside India" below name
    Position: below Genesys Cloud

  Node 6 — 4TH PARTY — "Okta India":
    Card 180×70px, normal card style
    🔐 + "Okta India" + "SaaS / 🇮🇳 India"
    Position: bottom right

  EDGES (arrows connecting nodes):
    Node 1 → Node 2: solid line, medium weight, default colour
    Node 2 → Node 3: solid line, thinner
    Node 2 → Node 4: solid line, thinner, amber colour (warning)
    Node 4 → Node 5: dashed line, thinner, red (danger, 5th party outside India)
    Node 2 → Node 6: solid line, thinner

  SIDE PANEL (shown because Node 4 "Genesys Cloud" is clicked):
    Slides in from right: 280px, bg #F5F4F0, border-left, full height of canvas
    
    Header: "Genesys Cloud" (15px medium) + X button (ti-x right)
    Below: "SaaS · 🇮🇪 Ireland" + [Non-India entity] warning badge
    
    Divider, then details:
    Service: "Contact centre platform and telephony services"
    Status: Active badge
    Consent date: "14 Mar 2024"
    Added by: "Priya Sharma"
    
    Info box (warning): "This entity is outside India. Ensure a Data
    Processing Agreement is in place for any data transfer."
    
    "Edit relationship →" ghost button at bottom

---

## After all screens are approved

When I type APPROVED on the last screen (Screen 17), generate:

1. A SUMMARY showing all 17 screens as clickable thumbnail grid
2. The complete design system tokens as a CSS file I can copy
3. Ask me: "Ready to export handoff bundle for Claude Code?"

When I say YES:
- Export → Handoff to Claude Code
- Name the bundle: "vendtrust-m01-m09-complete-handoff"
```
