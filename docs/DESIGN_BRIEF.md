# VendTrust — Design brief for Claude Design

## What this product is

VendTrust is a compliance management platform used by Indian NBFC (Non-Banking
Financial Company) compliance teams. Users are Chief Risk Officers, Compliance
Officers, IT Risk Managers, Legal Counsel, and Internal Auditors. These are
financial professionals working under strict regulatory deadlines.

This is NOT a consumer app. It is NOT a startup marketing site. It is a
professional tool used under pressure, sometimes in a compliance emergency.

---

## Emotional register — what it must feel like

Precise. Trustworthy. Calm under pressure.

Think: Bloomberg Terminal's information density, combined with Linear's
typographic clarity, combined with the institutional authority of a well-made
banking product. Serious without being cold. Data-dense without being
cluttered. Indian regulatory context but internationally professional standard.

What it must NOT feel like: playful, startup-trendy, generic SaaS blue,
template-like, consumer-friendly, or artificially cheerful.

The product is used by people who are responsible if something goes wrong.
The design must communicate that it was made by people who understand that
weight — not by people who cloned a dashboard template.

---

## Colour philosophy

Primary neutral: deep warm charcoal, not pure black. Something like #1C1917
or #18181B. This anchors the interface without feeling harsh.

Surface colours: warm off-white and warm light grey — not cool greys, not
pure white. Something like #FAFAF8 for page background, #F5F4F0 for cards,
#EEECEA for secondary surfaces.

Status colours — these are the only colours that carry meaning. They must
be immediately legible at a glance:
- Compliant / success: a grounded green. Not neon, not pastel. #3B6D11 on
  light, #97C459 on dark.
- Attention needed / warning: a warm amber. Not yellow. #854F0B on light,
  #EF9F27 on dark.
- Non-compliant / danger: a firm red. Not alarming, not soft. #A32D2D on
  light, #E24B4A on dark.
- Informational: a professional blue. #185FA5 on light, #85B7EB on dark.

Accent: a deep indigo-purple used sparingly for interactive elements, active
states, and the product's identity colour. Something like #534AB7.

Rule: colour is used only to communicate status or interaction. Never
decorative. A screen with no status indicators should be almost entirely
neutral.

---

## Typography

Primary typeface: Inter or a humanist sans-serif. Optionally a custom option
like Plus Jakarta Sans or DM Sans for a slightly warmer feel than Inter.
Never a geometric sans like Montserrat or Futura — too cold.

Monospace for identifiers: JetBrains Mono or similar for PAN numbers, CIN
numbers, GSTIN numbers, Vendor IDs (VND-0001). These are regulatory
identifiers and must be visually distinct from prose.

Type scale: compact. This is a data-dense application. Base size 14px for
table content, 13px for secondary text, 16px for body prose, 20–24px for
page headings. Nothing larger. No decorative display type.

Weight: use 400 (regular) and 500 (medium) only. 600 for headings maximum.
Never 700 or 800 — too heavy for a professional tool.

---

## Layout and spacing

Grid: 12-column grid with 16px gutters for desktop (1280px+ viewport).
Sidebar is fixed at 240px. Content area is fluid within the remaining space.

Density: comfortable-compact. Not as dense as a spreadsheet, not as airy
as a marketing site. Users need to see a lot of information without
scrolling constantly. Default table rows: 44px. Cards: 16px internal padding.

Sidebar: dark. A deep charcoal sidebar (#1C1917 or similar) with the rest of
the interface on a warm light background creates the professional anchoring
that compliance tools need. The sidebar is where navigation lives — it should
feel stable and permanent.

Border radius: conservative. 6px for small elements (badges, chips), 8px
for cards and panels, 4px for form inputs. No aggressive rounding — this is
not a consumer app.

Borders: 1px at 15% opacity for most separators. Slightly more visible (25%
opacity) for card borders. Never heavy borders.

---

## Key UI elements and their design requirements

### The compliance posture score
Displayed prominently on the CRO dashboard. A percentage with a large
numeral (48–64px), colour-coded: green ≥ 90%, amber 75–89%, red < 75%.
Accompanied by a thin arc or ring indicator. This is the most important
number in the product — it must be immediately scannable.

### The 6-hour countdown timer
The most emotionally loaded element in the entire product. Displayed as
HH:MM:SS in a large monospace numeral. Three states:
- Normal (> 2 hours remaining): neutral charcoal text on a light amber
  background strip. Urgent but not alarming.
- Warning (1–2 hours remaining): amber background deepens. Timer text
  in amber-800. Visible pulsing border.
- Critical (< 1 hour remaining): red background. Timer text in red-800.
  Continuous visible pulse animation. This must be impossible to miss.
Never hide this timer. It must be present on every screen while an incident
is active.

### Status badges
Five states: Compliant (green), Attention needed (amber), Non-compliant
(red), Not applicable (neutral grey), Unassessed (muted, dashed border).
Badges are small (12px text, 4px 8px padding), pill-shaped (4px radius).
Never use only colour — always include a text label.

### Data tables
The primary display pattern. Dense but readable. Alternating row backgrounds
(very subtle — 2% opacity difference). Sortable column headers with clear
visual indicator. Sticky header on scroll. Row hover: light blue-tint
highlight. Selection: left border accent in indigo-purple.

### Form inputs and validation
36px height for text inputs. 1px border, 20% opacity at rest, 60% on hover,
100% + indigo focus ring on focus. Error state: red border + red text below
input with icon. Success state: green checkmark icon only (no border change —
too distracting in a dense form). Validation messages: 12px, left-aligned,
immediately below the relevant field.

### The sidebar navigation
Dark background (#1C1917). Module groupings with subtle category labels
(10px uppercase, 40% opacity). Active state: indigo-purple left border accent
+ slightly lighter background. Hover: 8% white overlay. Icons: 16px, Lucide
or Tabler outline style. Module labels: 14px, 400 weight. Never collapsed
by default — compliance professionals need to see where they are.

---

## Screens to design (in this order)

Session 1 — Foundation:
1. Design system (colours, typography, spacing, components) — not a screen,
   the foundational layer everything else inherits from
2. App shell — sidebar + top bar + notification system + breadcrumb
3. Login page + MFA entry screen

Session 2 — Core data patterns:
4. Vendor list page (M01) — the primary data table pattern
5. Vendor registration form (M01) — the primary multi-step form pattern
6. Vendor detail page (M01) — the primary detail/profile pattern

Session 3 — Assessment and workflow:
7. Materiality assessment wizard (M02) — multi-step scored questionnaire
8. DD pack task list (M03) — checklist with status badges and assignments
9. Compliance control dashboard (M05) — 75 controls, posture score, filters

Session 4 — Critical and reporting:
10. 6-hour incident rail (M07) — the most important screen to get right
11. CRO compliance dashboard (M10) — executive summary with posture score
12. Compliance Officer operational dashboard (M10) — task-focused view

Session 5 — Supporting screens:
13. Contract clause gap report (M04)
14. Audit trail viewer (M06)
15. User management page (M09)

---

## What to avoid

- Blue as the primary brand colour (every SaaS product does this)
- Rounded corners > 8px on anything except pills/badges
- Drop shadows heavier than 0 1px 3px rgba(0,0,0,0.1)
- Gradients anywhere except the countdown timer critical state
- Illustrations or decorative graphics — this is a data tool
- Empty states that are "fun" — empty states should be instructional
- Skeleton loaders with pulse animation on every element — use targeted
  loading states only where data is actively fetching
- Sidebar icons without text labels — compliance professionals are not
  learning icon meanings under deadline pressure
- Any pattern that looks like it came from a Tailwind UI template unchanged
