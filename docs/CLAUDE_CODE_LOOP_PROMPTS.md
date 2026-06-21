# VendTrust — Claude Code Loop Prompts
## One prompt per screen. Use immediately after each Claude Design approval.

---

## HOW TO USE THESE PROMPTS

After every screen is approved in Claude Design:
1. Click Export → Handoff to Claude Code in Claude Design
2. Copy the bundle URL it gives you
3. Open VS Code → open terminal → run `claude`
4. Paste the matching prompt below (replace [BUNDLE_URL] with your URL)
5. Let Claude Code build it
6. Run `pnpm dev` and check it in your browser
7. Only when it looks right, go back to Claude Design for the next screen

The model to use: Claude Code uses Sonnet 4.6 by default for most tasks.
For complex layout work (Screen 5 shell, Screen 16 graph), switch to Opus
by typing `/model claude-opus-4-6` before your prompt.

---

## FIRST-TIME SETUP PROMPT
## Run this ONCE before any screen prompts, in a fresh Claude Code session

```
Read CLAUDE.md and docs/TECHNICAL_SPEC.md before doing anything.

I am starting the VendTrust project. Before I can build any screens, I need
the project foundation. Set up the following in order:

STEP 1 — Repository structure
Create this exact folder structure (empty files are fine, use .gitkeep):

vendtrust/
├── apps/
│   ├── web/
│   │   └── src/
│   │       ├── app/
│   │       │   ├── (auth)/
│   │       │   │   ├── login/page.tsx
│   │       │   │   ├── mfa/page.tsx
│   │       │   │   ├── setup/password/page.tsx
│   │       │   │   └── setup/mfa/page.tsx
│   │       │   └── (dashboard)/
│   │       │       ├── layout.tsx
│   │       │       ├── vendors/page.tsx
│   │       │       ├── vendors/new/page.tsx
│   │       │       ├── vendors/[id]/page.tsx
│   │       │       └── users/page.tsx
│   │       ├── components/
│   │       │   ├── ui/
│   │       │   ├── layout/
│   │       │   └── modules/
│   │       ├── lib/
│   │       │   └── mock-data/
│   │       └── styles/
│   │           ├── globals.css
│   │           └── design-tokens.css
│   └── api/
│       └── src/
│           ├── routes/
│           ├── middleware/
│           └── lib/
└── packages/
    └── types/
        └── src/

STEP 2 — Root config files
Create:
  package.json (pnpm workspace root, scripts delegate to turbo)
  pnpm-workspace.yaml (packages: ["apps/*", "packages/*"])
  turbo.json (pipeline: build, dev, lint, typecheck, test)
  .gitignore (node_modules, .next, dist, .env.local, .turbo)

STEP 3 — Shared types package
Create packages/types/src/index.ts exporting everything from:

packages/types/src/validators.ts:
  import { z } from 'zod'

  export const PAN = z.string()
    .regex(/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/, {
      message: 'PAN must be 10 characters: 5 letters, 4 digits, 1 letter'
    })

  export const CIN = z.string()
    .length(21, 'CIN must be exactly 21 characters')

  export const GSTIN = z.string()
    .length(15, 'GSTIN must be exactly 15 characters')

  export const IndianMobile = z.string()
    .regex(/^[6-9]\d{9}$/, 'Must be a valid 10-digit Indian mobile number')

  export const Email = z.string().email('Must be a valid email address')

packages/types/src/enums.ts:
  export enum VendorStatus { Draft = 'draft', Active = 'active',
    UnderReview = 'under_review', Exited = 'exited' }
  export enum MaterialityTier { MaterialCritical = 'material_critical',
    MaterialHigh = 'material_high', MaterialMedium = 'material_medium',
    NonMaterial = 'non_material', Unassessed = 'unassessed' }
  export enum UserRole { SysAdmin = 'sys_admin', CRO = 'cro',
    ComplianceOfficer = 'compliance_officer', ITRiskManager = 'it_risk_manager',
    LegalCounsel = 'legal_counsel', InternalAuditor = 'internal_auditor',
    VendorContact = 'vendor_contact' }
  export enum VendorType { ITOutsourcing = 'it_outsourcing', BPO = 'bpo',
    SaaS = 'saas', FinancialServices = 'financial_services',
    ProfessionalServices = 'professional_services',
    PhysicalServices = 'physical_services', Other = 'other' }
  export enum CompanyType { PvtLtd = 'pvt_ltd', LLP = 'llp',
    Partnership = 'partnership', SoleProprietor = 'sole_proprietor',
    ForeignEntity = 'foreign_entity', Other = 'other' }

STEP 4 — Design tokens CSS
Create apps/web/src/styles/design-tokens.css with ALL these CSS custom properties:

/* Neutrals */
--color-bg-base: #FAFAF8;
--color-bg-surface: #F5F4F0;
--color-bg-elevated: #EEECEA;
--color-border-subtle: rgba(28, 25, 23, 0.08);
--color-border-default: rgba(28, 25, 23, 0.14);
--color-border-strong: rgba(28, 25, 23, 0.24);
--color-text-primary: #1C1917;
--color-text-secondary: #57534E;
--color-text-tertiary: #A8A29E;
--color-text-inverse: #FAFAF8;

/* Sidebar */
--color-sidebar-bg: #18181B;
--color-sidebar-text: #E4E4E7;
--color-sidebar-muted: #71717A;
--color-sidebar-border: rgba(255, 255, 255, 0.08);
--color-sidebar-hover: rgba(255, 255, 255, 0.06);
--color-sidebar-active-bg: rgba(99, 91, 255, 0.15);
--color-sidebar-active-border: #635BFF;

/* Accent */
--color-accent: #635BFF;
--color-accent-hover: #4F46E5;
--color-accent-subtle: #EEF2FF;
--color-accent-text: #4338CA;

/* Status: Success */
--color-success-bg: #ECFDF5;
--color-success-border: #6EE7B7;
--color-success-text: #065F46;

/* Status: Warning */
--color-warning-bg: #FFFBEB;
--color-warning-border: #FCD34D;
--color-warning-text: #92400E;

/* Status: Danger */
--color-danger-bg: #FEF2F2;
--color-danger-border: #FCA5A5;
--color-danger-text: #991B1B;

/* Status: Info */
--color-info-bg: #EFF6FF;
--color-info-border: #93C5FD;
--color-info-text: #1E40AF;

/* Shadows */
--shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.05);
--shadow-md: 0 2px 8px rgba(0, 0, 0, 0.08);
--shadow-lg: 0 8px 24px rgba(0, 0, 0, 0.10);

/* Radius */
--radius-sm: 4px;
--radius-md: 6px;
--radius-lg: 8px;
--radius-xl: 12px;

STEP 5 — Next.js globals.css
Create apps/web/src/styles/globals.css:
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap');
  @import './design-tokens.css';
  @tailwind base;
  @tailwind components;
  @tailwind utilities;

  @layer base {
    body {
      background-color: var(--color-bg-base);
      color: var(--color-text-primary);
      font-family: 'Inter', sans-serif;
      font-size: 14px;
      line-height: 1.6;
    }
    .font-mono {
      font-family: 'JetBrains Mono', monospace;
    }
  }

STEP 6 — Tailwind config
Create apps/web/tailwind.config.ts extending theme with all design tokens
mapped to Tailwind utilities (colors, fontFamily, borderRadius, boxShadow).

STEP 7 — Utility function
Create apps/web/src/lib/utils.ts:
  import { type ClassValue, clsx } from 'clsx'
  import { twMerge } from 'tailwind-merge'

  export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs))
  }

  export function formatDate(date: Date | string): string {
    return new Intl.DateTimeFormat('en-IN', {
      day: '2-digit', month: 'short', year: 'numeric',
      timeZone: 'Asia/Kolkata'
    }).format(new Date(date))
  }

  export function formatRelativeTime(date: Date | string): string {
    const diff = Date.now() - new Date(date).getTime()
    const hours = Math.floor(diff / 3600000)
    const days = Math.floor(diff / 86400000)
    if (hours < 1) return 'Just now'
    if (hours < 24) return `${hours} hour${hours !== 1 ? 's' : ''} ago`
    if (days < 7) return `${days} day${days !== 1 ? 's' : ''} ago`
    return formatDate(date)
  }

After completing all 7 steps, run: pnpm install
Confirm it installs without errors.
Tell me what was created and what the next step is.
```

---

## SCREEN 0 — Design System Reference
### Model: Sonnet 4.6

```
Read CLAUDE.md before starting.
Handoff bundle: [BUNDLE_URL]

The design system reference page has been approved in Claude Design.
Build it as a developer-only reference page in Next.js.

Create apps/web/src/app/design-system/page.tsx

This page is NOT linked from navigation. No authentication needed.
It is used to verify all design tokens are working correctly.

Requirements:
- Route: /design-system
- No layout wrapper (full-page, no sidebar)
- Background: var(--color-bg-base)
- Use ONLY CSS custom properties from design-tokens.css — no hardcoded hex values
- Title: "VendTrust Design System" at the top

Read the handoff bundle and implement exactly these sections:

SECTION 1 — Colour tokens
Display each colour as a 80×80px rounded square (border-radius: var(--radius-lg))
with hex value and token name below (12px JetBrains Mono)
Groups: Neutrals / Sidebar / Accent / Status (Success, Warning, Danger, Info)
Special case: Border colours — show as a 1px bordered empty square with white fill

SECTION 2 — Typography scale
For each size (11px through 28px), show:
  - "The quick brown fox" in Inter at that size
  - Same in JetBrains Mono
  - Label: size and weight

SECTION 3 — Button variants
Create a Button component at apps/web/src/components/ui/button.tsx
Use class-variance-authority for variants:
  variant: 'primary' | 'secondary' | 'ghost' | 'destructive'
  size: 'sm' | 'md' | 'lg'
  isLoading?: boolean
  
Then show ALL variants × states (default, hover shown as separate static render,
disabled, loading) in a grid on the reference page.

SECTION 4 — Badge variants
Create apps/web/src/components/ui/badge.tsx
Variants: compliant | attention | nonCompliant | notApplicable | unassessed |
  draft | active | exited | materialCritical | materialHigh | materialMedium |
  nonMaterial | roleSysAdmin | roleCro | roleComplianceOfficer |
  roleItRiskManager | roleLegalCounsel | roleInternalAuditor

Show every variant on the reference page with its label.

SECTION 5 — Form input states
Create apps/web/src/components/ui/input.tsx with props:
  label?: string, error?: string, hint?: string
  leftIcon?: React.ReactNode, rightIcon?: React.ReactNode
  isSuccess?: boolean (shows green checkmark)
  isMonospace?: boolean (switches to JetBrains Mono, for CIN/PAN/GSTIN)
  Props extend React.InputHTMLAttributes<HTMLInputElement>

Show one input in each state on the reference page.

SECTION 6 — Data table
Create apps/web/src/components/ui/data-table.tsx
Use @tanstack/react-table
Props: columns, data, onRowClick?
Features: sortable headers, hover state on rows, selected state on click

Show a 4-row demo table on the reference page.

After building, run: pnpm dev
Navigate to http://localhost:3000/design-system
Describe what you see and whether all tokens are correctly applied.
Fix any issues before telling me it is complete.
```

---

## SCREENS 1–4 — Authentication
### Model: Sonnet 4.6 | Run all 4 in one session

```
Read CLAUDE.md before starting.
Handoff bundles: [BUNDLE_URL_SCREEN_1], [BUNDLE_URL_SCREEN_2],
  [BUNDLE_URL_SCREEN_3], [BUNDLE_URL_SCREEN_4]

The 4 authentication screens are approved. Build them all in this session.
Use ONLY mock/static behaviour — no real API calls yet.

USE components already built: Button, Input, Badge from the design system.
All styling via Tailwind + design token CSS vars. No hardcoded colours.

AUTH LAYOUT
Create apps/web/src/app/(auth)/layout.tsx:
  Full-screen centred layout: min-h-screen flex items-center justify-center
  Background: var(--color-bg-base)
  Children rendered inside

AUTH CARD COMPONENT
Create apps/web/src/components/ui/auth-card.tsx:
  width: 400px (480px variant for MFA setup)
  Background: var(--color-bg-surface)
  Border: 1px var(--color-border-default)
  Border-radius: var(--radius-xl)
  Shadow: var(--shadow-lg)
  Padding: 32px
  
  VendTrust logo at top: flex items-center gap-2
    Small square: 8px, bg var(--color-accent), border-radius 4px
    "VendTrust" text: 18px, "Vend" font-normal "Trust" font-medium
    (Use a span for each part so weights can differ)

LOGO COMPONENT
Create apps/web/src/components/ui/logo.tsx:
  The VendTrust wordmark as described above. Reused across all auth pages.

SCREEN 1 — Login: apps/web/src/app/(auth)/login/page.tsx
  Use AuthCard (400px)
  Form with Zod schema (react-hook-form + @hookform/resolvers):
    email: z.string().email('Enter a valid email address')
    password: z.string().min(1, 'Password is required')
  
  Show/hide password toggle: track state with useState, toggle input type
  
  On submit (any credentials): router.push('/mfa')
  Use Next.js useRouter for navigation
  
  "Forgot your password?" — onClick shows toast: "Password reset emails
  are not yet implemented. Contact your administrator."
  
  Use the Sonner or similar toast library.

SCREEN 2 — MFA: apps/web/src/app/(auth)/mfa/page.tsx
  OTP_INPUT COMPONENT at apps/web/src/components/ui/otp-input.tsx:
    6 individual inputs, each 1 digit only
    Auto-advance: when a digit is entered, focus next box
    Backspace: clear current, focus previous
    Paste: distribute digits across all boxes
    onChange: returns full 6-char string when all filled
    isMonospace: true (JetBrains Mono)
    Styled exactly as design spec (48px × 56px, 6px radius)
    Focus: border var(--color-accent) bg var(--color-accent-subtle)
    Filled: bg var(--color-accent-subtle) text var(--color-accent)
  
  Page: show OtpInput, "Verify code" button
  On submit (any 6 digits): router.push('/dashboard/vendors')
  
  Resend countdown: useState(30), setInterval -1 every second
  "Resend code" greyed and disabled while count > 0
  "Resend code (Xs)" — when 0, becomes clickable and resets to 30

SCREEN 3 — Password Setup: apps/web/src/app/(auth)/setup/password/page.tsx
  STEP_INDICATOR COMPONENT at apps/web/src/components/ui/step-indicator.tsx:
    Props: steps: string[], currentStep: number
    Renders connected circles with labels
    Completed: filled success circle + ti-check icon
    Current: filled accent circle
    Future: empty circle, muted

  PASSWORD_STRENGTH COMPONENT at apps/web/src/components/ui/password-strength.tsx:
    Props: password: string
    Computes score 0–4 based on: length >= 12, has uppercase, has number, has special
    Renders 4-segment bar with colours:
      0: all --color-bg-elevated
      1: 1 segment --color-danger-border
      2: 2 segments --color-warning-border
      3: 3 segments --color-warning-border (third = --color-success-border)
      4: all --color-success-border
    Labels: Weak / Fair / Good / Strong
    
  Requirements checklist: live check as user types (useState tracking each rule)
  
  Zod schema (validated on submit only, real-time visual via watch()):
    password: z.string()
      .min(12, 'At least 12 characters')
      .regex(/[A-Z]/, 'At least one uppercase letter')
      .regex(/[0-9]/, 'At least one number')
      .regex(/[^A-Za-z0-9]/, 'At least one special character')
    confirmPassword: z.string()
    .refine(data => data.password === data.confirmPassword, 'Passwords must match')
  
  On submit: router.push('/setup/mfa')

SCREEN 4 — MFA Setup: apps/web/src/app/(auth)/setup/mfa/page.tsx
  Use AuthCard (480px wide variant)
  Step indicator (step 2 of 3 active)
  QR code: static placeholder image or a grey square with QR pattern
  Secret key: static string "JBSW Y3DP EHPK 3PXP" in monospace copyable box
  Copy button: copies to clipboard, shows "Copied!" for 2 seconds
  OTP input (reuse OtpInput component, smaller 40px × 48px variant)
  On submit: router.push('/dashboard/vendors')

After building all 4 screens, run: pnpm dev
Test the full flow: login → mfa → dashboard
And: password setup → mfa setup → dashboard
Report any issues and fix them before finishing.
```

---

## SCREENS 5–6 — App Shell and Navigation
### Model: Opus 4.6 (complex layout) | Use `/model claude-opus-4-6` first

```
Read CLAUDE.md before starting.
Handoff bundles: [BUNDLE_URL_SCREEN_5], [BUNDLE_URL_SCREEN_6]

The app shell screens are approved. Build the persistent navigation framework.
This is the most important structural component — everything else lives inside it.

SIDEBAR COMPONENT: apps/web/src/components/layout/sidebar.tsx

TypeScript interfaces:
  interface NavItem { label: string; href: string; icon: React.ComponentType }
  interface NavGroup { label?: string; items: NavItem[] }

Navigation config (static array):
  const navigation: NavGroup[] = [
    { items: [{ label: 'Dashboard', href: '/dashboard', icon: Home }] },
    {
      label: 'VENDORS',
      items: [
        { label: 'Vendor Registry', href: '/dashboard/vendors', icon: Building2 },
        { label: 'Materiality', href: '/dashboard/materiality', icon: BarChart3 },
        { label: 'Due Diligence', href: '/dashboard/due-diligence', icon: ShieldCheck },
      ]
    },
    {
      label: 'COMPLIANCE',
      items: [
        { label: 'Controls', href: '/dashboard/controls', icon: ListChecks },
        { label: 'Contracts', href: '/dashboard/contracts', icon: FileText },
        { label: 'Audit Trail', href: '/dashboard/audit', icon: History },
      ]
    },
    {
      label: 'INCIDENTS',
      items: [{ label: 'Incident Log', href: '/dashboard/incidents', icon: AlertTriangle }]
    },
    {
      label: 'REPORTS',
      items: [
        { label: 'Periodic Reviews', href: '/dashboard/reviews', icon: Calendar },
        { label: 'Board Reports', href: '/dashboard/reports', icon: Presentation },
      ]
    },
    {
      label: 'ADMIN',
      items: [
        { label: 'Users & Roles', href: '/dashboard/users', icon: Users },
        { label: 'Settings', href: '/dashboard/settings', icon: Settings },
      ]
    }
  ]

Use Next.js usePathname() to determine active item.
Active item: bg sidebar-active-bg + left border 2px sidebar-active-border

User profile section (bottom, always visible):
  Mock user: { name: 'Rajesh Chandran', role: 'Compliance Officer', initials: 'RC' }
  Avatar: 32px circle, bg var(--color-accent), white text, initials

TOPBAR COMPONENT: apps/web/src/components/layout/top-bar.tsx
Props: breadcrumbs: Array<{ label: string; href?: string }>
  Notification count (for the bell badge)

Generate breadcrumbs from the current pathname automatically:
  /dashboard/vendors → ['Vendor Registry']
  /dashboard/vendors/VND-0001 → ['Vendor Registry', 'VND-0001']

INCIDENT BANNER COMPONENT: apps/web/src/components/layout/incident-banner.tsx
Props:
  isActive: boolean
  vendorName: string
  timeRemainingSeconds: number
  onViewIncident: () => void

Derives state from timeRemainingSeconds:
  > 7200: 'normal' (amber bg)
  > 3600: 'warning' (deeper amber)
  <= 3600: 'critical' (red bg + pulse animation)

Countdown display: format as HH:MM:SS using:
  const hours = Math.floor(s / 3600)
  const mins = Math.floor((s % 3600) / 60)
  const secs = s % 60
  Use JetBrains Mono for the timer digits

Pulse animation (CSS):
  @keyframes pulse-ring { 0%,100% { opacity: 1 } 50% { opacity: 0.3 } }
  Apply to the red dot in critical state

SHELL COMPONENT: apps/web/src/components/layout/shell.tsx
Props: children: React.ReactNode, incidentBanner?: { active, vendorName, secondsRemaining }
Combines Sidebar + TopBar + IncidentBanner + content area

DASHBOARD LAYOUT: apps/web/src/app/(dashboard)/layout.tsx
Use Shell component. For now, no incident banner (isActive: false).

Test routes:
  /dashboard/vendors — sidebar shows Vendor Registry active
  /dashboard/users — sidebar shows Users & Roles active
  Shell renders correctly with top bar and breadcrumb

Create a minimal placeholder for:
  apps/web/src/app/(dashboard)/vendors/page.tsx — "Vendor Registry" heading only
  apps/web/src/app/(dashboard)/users/page.tsx — "Users & Roles" heading only
  apps/web/src/app/(dashboard)/dashboard/page.tsx — "Dashboard" heading only

Run: pnpm dev
Test all three routes. Verify sidebar active states change correctly.
Verify breadcrumbs update. Report any rendering issues.
```

---

## SCREENS 7–9 — M09 User Management
### Model: Sonnet 4.6

```
Read CLAUDE.md before starting.
Handoff bundles: [BUNDLE_URL_SCREEN_7], [BUNDLE_URL_SCREEN_8], [BUNDLE_URL_SCREEN_9]

The M09 User Management screens are approved. Build them with mock data.
No API calls yet. All data from local fixtures.

MOCK DATA: apps/web/src/lib/mock-data/users.ts
Export mockUsers array (15 users) with all UserRole types represented.
Include exactly:
  - 2 privileged users with MFA disabled (Vikram Bose + one other)
  - 3 pending invitation users
  - 1 suspended user (Deepak Joshi)
  Use realistic Indian names and company emails

DRAWER COMPONENT: apps/web/src/components/ui/drawer.tsx
  Uses Radix Dialog primitive (import @radix-ui/react-dialog)
  Props: open, onOpenChange, title, description, children, footer
  Slides in from right: position fixed, right-0, top-0, h-full
  Width: 420px
  Background: var(--color-bg-surface)
  Border-left: 1px var(--color-border-default)
  Shadow: var(--shadow-lg) on left side
  Backdrop: rgba(0,0,0,0.2) overlay behind drawer
  
  Animation: translate-x from 100% to 0 (use Tailwind transition)
  Close button: ti-x (18px) top right of header

AVATAR COMPONENT: apps/web/src/components/ui/avatar.tsx
  Props: name: string, size?: 'sm'(24px) | 'md'(32px) | 'lg'(40px)
  Generates initials from name (first letter of each word, max 2)
  Background: var(--color-accent)
  Text: white, JetBrains Mono, sized proportionally

TABS COMPONENT: apps/web/src/components/ui/tabs.tsx
  Uses Radix Tabs primitive
  Props: tabs: Array<{ label: string; badge?: number; content: React.ReactNode }>
  Active tab: border-bottom 2px var(--color-accent), text var(--color-accent)
  Inactive: text var(--color-text-tertiary), hover text-primary
  Badge: small number pill in accent-subtle

METRIC CARD COMPONENT: apps/web/src/components/ui/metric-card.tsx
  Props: value: string | number, label: string, valueColor?: string
  Card: bg surface, border, 8px radius, shadow-sm, px-16px py-14px
  Value: 28px medium, color prop or text-primary default
  Label: 12px text-tertiary below

PAGE: apps/web/src/app/(dashboard)/users/page.tsx
  Implements full User Management list from Screen 7:
  - MFA warning banner (shown when any privileged role user has mfa_enabled: false)
  - Tab navigation with counts from mockUsers
  - Search: client-side filter by name or email using useState + useMemo
  - Data table using DataTable component
  - Role badges using Badge component with role variants
  - MFA shield icon: ti-shield-check success for enabled, ti-shield-x danger for disabled
  - "+ Invite user" button opens InviteUserDrawer
  - Row actions dropdown (menu only, no functionality needed)

INVITE DRAWER: apps/web/src/components/modules/users/invite-user-drawer.tsx
  Uses Drawer component
  Form with react-hook-form + Zod:
    fullName: z.string().min(2, 'Name must be at least 2 characters')
    email: Email validator from @vendtrust/types
    mobile: IndianMobile validator from @vendtrust/types
    roles: z.array(z.nativeEnum(UserRole)).min(1, 'Select at least one role')
    businessUnit: z.string().optional()
    department: z.string().optional()

  Role cards: 6 cards, each with checkbox
  Checkbox state: tracked in react-hook-form field array
  Role descriptions (hardcoded strings for each role)
  On submit: show success toast "Invitation sent to [email]", close drawer

EDIT ROLES DRAWER: apps/web/src/components/modules/users/edit-roles-drawer.tsx
  Same structure but pre-populates from selected user
  Shows user info strip at top (read-only)
  On save: show success toast, close drawer

After building, run: pnpm dev, navigate to /dashboard/users
Test: search filters table, invite drawer opens and validates,
edit drawer pre-populates, tab switching shows correct counts.
Report and fix any issues.
```

---

## SCREENS 10–12 — M01 Vendor List and Registration Form
### Model: Sonnet 4.6

```
Read CLAUDE.md before starting.
Handoff bundles: [BUNDLE_URL_S10], [BUNDLE_URL_S11], [BUNDLE_URL_S12]

Screens 10 (vendor list), 11 (form step 1), 12 (form step 2) are approved.

MOCK DATA: apps/web/src/lib/mock-data/vendors.ts
Export mockVendors: 20 vendors with all MaterialityTier and VendorStatus variants.
Use realistic Indian companies: Infosys BPO, Muthoot Finance, Signzy, CAMS,
NSDL, ValueFirst, etc. Each vendor has all fields from the Vendor type.

MULTI-STEP FORM CONTEXT
Create apps/web/src/lib/vendor-form-context.tsx:
  React context holding step 1 + step 2 data
  useVendorForm() hook
  Persists across page navigations within the form flow

STEP INDICATOR (already built in auth — reuse if same component works,
otherwise extend it for this use case)

VENDOR LIST PAGE: apps/web/src/app/(dashboard)/vendors/page.tsx
  Uses DataTable with mockVendors
  4 MetricCards (computed from mockVendors with useMemo)
  
  FILTER PANEL (left, 200px):
    Checkboxes per materiality tier, status, vendor type
    Filter state: useState for each group
    "Clear all" resets all filters
  
  Search bar: filters by legal_name, trade_name, pan, cin, or vendor_id_display
  
  Filtered data: useMemo(vendorData.filter(v => matchesFilters && matchesSearch))
  
  Table columns:
    Vendor ID: font-mono text-sm text-tertiary
    Legal name: font-medium + trade name below in text-xs text-tertiary
    Type: text-sm
    Materiality: Badge with materialityTier variant
    Status: Badge with status variant
    Assigned CO: Avatar (sm) + name
    Last updated: formatRelativeTime()
    Actions: three-dot menu icon
  
  Row click: router.push(`/dashboard/vendors/${vendor.id}`)
  
  Pagination: client-side, 20 per page, useState for currentPage

NEW VENDOR FORM — STEP 1: apps/web/src/app/(dashboard)/vendors/new/page.tsx
  Step indicator: step 1 of 3 active
  
  Form with react-hook-form + Zod:
    legalName: z.string().min(2)
    tradeName: z.string().optional()
    companyType: z.nativeEnum(CompanyType)
    website: z.string().url().optional().or(z.literal(''))
    cin: CIN from @vendtrust/types
    pan: PAN from @vendtrust/types
    gstin: GSTIN from @vendtrust/types
  
  Inline validation display:
    For CIN, PAN, GSTIN: show green ti-check inside input when valid
    Show red ti-x + error message when invalid (trigger on blur + on change)
    
  Duplicate check simulation:
    If PAN === 'AABCI1234D', show amber warning banner:
    "A vendor with this PAN already exists: Infosys Ltd (VND-0023).
    You can still register by providing a justification below."
    Show textarea for justification (only when warning is visible)
  
  "Continue" button: disabled if form has any errors
  On submit valid data: save to context, router.push('/dashboard/vendors/new/step-2')

STEP 2 PAGE: apps/web/src/app/(dashboard)/vendors/new/step-2/page.tsx
  Step indicator: step 2 of 3 active
  
  Zod schema:
    addressLine1: z.string().min(5)
    addressLine2: z.string().optional()
    city: z.string().min(2)
    state: z.string().min(2)
    pincode: z.string().regex(/^\d{6}$/, 'Pincode must be 6 digits')
    country: z.string().default('India')
    contactName: z.string().min(2)
    contactEmail: Email
    contactPhone: IndianMobile
  
  State dropdown: list all Indian states
  Country: default to India
  
  "Back" button: router.push('/dashboard/vendors/new')
  "Continue" on valid: save to context, router.push('/dashboard/vendors/new/review')

Run: pnpm dev
Test: vendor list filters work, search works, form validates CIN/PAN/GSTIN
correctly, duplicate warning shows for 'AABCI1234D', step 1 → step 2 navigation works.
```

---

## SCREEN 13 — M01 Register Vendor Step 3 (Review)
### Model: Sonnet 4.6

```
Read CLAUDE.md before starting.
Handoff bundle: [BUNDLE_URL_SCREEN_13]

Screen 13 (vendor registration review step) is approved.

STEP 3 PAGE: apps/web/src/app/(dashboard)/vendors/new/review/page.tsx
  Step indicator: steps 1 ✓ 2 ✓ 3 active
  
  Reads all data from VendorFormContext (useVendorForm())
  If context is empty (user navigated directly): router.push('/dashboard/vendors/new')
  
  Two-column display card:
    Left: company identity data from step 1
    Right: address + contact data from step 2
    Regulatory identifiers (CIN, PAN, GSTIN) displayed in JetBrains Mono
    Country shown with flag emoji (🇮🇳 for India)
    Website shown as a link-styled text
  
  Info notice box:
    bg var(--color-info-bg), border var(--color-info-border), 8px radius
    ti-info-circle icon + "This vendor will be registered in Draft status..."
  
  "Register vendor" button (use #065F46 bg — success green — for positive completion):
    On click: show loading state (isLoading: true on button)
    After 800ms (simulated): router.push('/dashboard/vendors/VND-0048')
    And show toast: "Vendor registered: [legalName] (VND-0048)"
    Clear the form context after successful registration
  
  "← Back": router.push('/dashboard/vendors/new/step-2')

After building: test the full 3-step form flow end to end.
Step 1 → Step 2 → Review → Submit → redirected to vendor detail page.
Confirm toast appears and context is cleared.
```

---

## SCREEN 14 — M01 Vendor Detail Page
### Model: Sonnet 4.6

```
Read CLAUDE.md before starting.
Handoff bundle: [BUNDLE_URL_SCREEN_14]

Screen 14 (vendor detail — overview tab) is approved.

PAGE: apps/web/src/app/(dashboard)/vendors/[id]/page.tsx
  Reads vendor id from params
  Finds vendor in mockVendors array
  If not found: show "Vendor not found" with back link

TABS COMPONENT
Create apps/web/src/components/ui/page-tabs.tsx (not Radix — custom):
  Tab state managed with useState
  Does NOT change the URL (content switches via state, no routing)
  Active: border-bottom 2px var(--color-accent) text var(--color-accent)
  Props: tabs: Array<{ id: string; label: string; content: React.ReactNode }>
  This allows tab content to be lazy — only render active tab

PROGRESS BAR COMPONENT: apps/web/src/components/ui/progress-bar.tsx
  Props: value: number (0–100), colour?: 'accent' | 'success' | 'warning' | 'danger'
  Simple div with % width and transition

MINI COMPLIANCE BAR (inline, not a full component — just JSX):
  For "12 / 14 compliant": 14 small segments (6px height, 4px width, 2px gap)
  First 12: var(--color-success-bg) border var(--color-success-border)
  Last 2: var(--color-danger-bg) border var(--color-danger-border)

PAGE LAYOUT:
  Header with vendor name, VND chip, status badge, action buttons
  Tab navigation (7 tabs as listed in design)
  
  OVERVIEW TAB content (shown by default):
    Two columns (60/40)
    
    Left column:
      Company details card — read from mockVendors, all fields displayed
      Subcontractor relationships card — static tree structure
        For now: hardcoded tree for VND-0001 specifically
        "View full graph →" link: router.push('/dashboard/vendors/VND-0001/graph')
    
    Right column:
      Compliance summary card — hardcoded realistic values
      Primary contact card — from vendor data
      Quick actions card — 3 buttons (links to future pages, show toast "Coming soon")
  
  OTHER TABS: show a placeholder card for each:
    "Materiality tab — coming in sprint 2" etc.
  
  AUDIT TRAIL TAB: show the audit log content (Screen 15 content — implement
    this tab's content in the same session, see Screen 15 prompt below)

After building: navigate to /dashboard/vendors, click any row,
verify detail page loads with correct vendor data.
Verify tab switching works. Verify "View full graph" link works
(navigates to /dashboard/vendors/VND-0001/graph — page not built yet, 404 is fine).
```

---

## SCREEN 15 — M01 Audit Trail Tab
### Model: Sonnet 4.6 | Build in same session as Screen 14

```
Read CLAUDE.md before starting.
Handoff bundle: [BUNDLE_URL_SCREEN_15]

Screen 15 (audit trail tab) is approved. Add it to the vendor detail page.

MOCK AUDIT DATA: apps/web/src/lib/mock-data/audit-log.ts
Export mockAuditEntries: 10 entries for VND-0001 with varied event types:
  EventType enum: 'created' | 'updated' | 'status_changed' | 'approved' | 'submitted'
  Each entry has: id, event_type, timestamp (IST), actor_name, actor_role,
    ip_address, changed_fields? (before/after object), notes, entry_hash

AUDIT LOG ENTRY COMPONENT: apps/web/src/components/modules/audit/audit-entry.tsx
  Shows one entry as a card:
  - Top row: event_type badge + timestamp (JetBrains Mono) + actor + role + IP
  - Changed fields (if present): label above, before/after badges with arrow
    Before: text-tertiary, slight strikethrough
    After: text-primary, accent underline
  - Notes text (if present)
  - Footer: "Entry hash: [first 12 chars]..." in JetBrains Mono 10px + "Verify →" link

AUDIT TRAIL TAB CONTENT in vendors/[id]/page.tsx:
  Filter bar (date range + event type + user — all static dropdowns for now)
  "Export CSV" button (shows toast "Export not yet implemented")
  List of AuditEntry components from mockAuditEntries
  Filter by vendor id (show only entries for the current vendor)

Hash verification ("Verify →" link):
  On click: shows a modal/popover:
  "Hash verification: [full hash in monospace]
  Chain integrity: ✓ Valid (mock verification)"
  This is purely cosmetic — no real verification needed.

After building: view the audit trail tab for VND-0001.
Verify all 5 entry types render correctly.
Verify the before/after diff display is clear.
```

---

## SCREEN 16 — M01 Subcontractor Graph
### Model: Opus 4.6 | Use `/model claude-opus-4-6` first

```
Read CLAUDE.md before starting.
Handoff bundle: [BUNDLE_URL_SCREEN_16]

Screen 16 (subcontractor graph) is approved.
This is the most complex frontend component in the project.

Install ReactFlow: it is already in package.json (reactflow@11.11.x)

GRAPH PAGE: apps/web/src/app/(dashboard)/vendors/[id]/graph/page.tsx

MOCK GRAPH DATA: extend apps/web/src/lib/mock-data/vendors.ts
Add mockGraphData for VND-0001:
  nodes: array of { id, type, data, position }
  edges: array of { id, source, target, style?, animated? }

Node data shape:
  { label: string, subtitle: string, country: string, countryCode: string,
    nodeType: 'nbfc' | 'direct' | '4th_party' | '5th_party' | 'external',
    isOutsideIndia: boolean }

CUSTOM NODE COMPONENT: apps/web/src/components/modules/vendors/graph-node.tsx
  A React component for ReactFlow custom nodes
  Renders a card: name + subtitle + flag emoji + type chip
  NodeType styling:
    'nbfc': bg var(--color-accent) text white border-none
    'direct': bg var(--color-accent-subtle) border 2px var(--color-accent)
    '4th_party': normal card style
    '5th_party': opacity 80%, smaller (165px × 58px vs 195px × 68px)
  
  isOutsideIndia === true:
    4th party: bg var(--color-warning-bg) border var(--color-warning-border)
    5th party: bg var(--color-danger-bg) border var(--color-danger-border)
  
  Warning/danger chip below name if isOutsideIndia:
    4th: [Non-India entity] warning badge
    5th: [Outside India] danger badge

GRAPH PAGE content:
  Toolbar (full width above ReactFlow):
    Left: "Subcontractor graph — [vendor name]" 15px 500
    Right: zoom controls (ReactFlow's built-in useZoom or manual) + "Fit to screen" + "Add subcontractor"
    "Add subcontractor": shows toast "Coming soon — adding subcontractors will be enabled in v1"
  
  ReactFlow canvas (full remaining height):
    nodeTypes={{ custom: GraphNode }}
    nodes and edges from mockGraphData
    onNodeClick: open the side panel for clicked node
    defaultEdgeOptions: { style: { stroke: 'var(--color-border-strong)', strokeWidth: 1.5 } }
    Outside-India edges: stroke var(--color-warning-border) for 4th party,
      dashed + stroke var(--color-danger-border) for 5th party
    connectionLineStyle, fitView on load
    miniMap: false (not needed)
    controls: false (custom toolbar)

SIDE PANEL: apps/web/src/components/modules/vendors/graph-side-panel.tsx
  Props: node: GraphNodeData | null, onClose: () => void
  Fixed panel inside the canvas container: absolute right-0 top-0 h-full w-72
  bg var(--color-bg-surface) border-left shadow
  Slides in from right when node !== null
  
  Content:
    Node name + country + type chip
    isOutsideIndia warning box
    Service description
    Status badge
    Consent date
    "Edit relationship" ghost button → toast "Coming soon"
  
  Close: ti-x button or clicking outside

After building: navigate to /dashboard/vendors/VND-0001/graph
Verify: nodes render with correct colours, edges connect correctly,
clicking a node opens the side panel, "Outside India" nodes show warning styling.
"Fit to screen" button fits all nodes in view.
```

---

## FINAL VERIFICATION SESSION
### Model: Sonnet 4.6

```
Read CLAUDE.md before starting.

All 16 screens are built. Run a complete end-to-end verification.

Test every user flow in order and report PASS or FAIL for each:

FLOW 1 — New user first login:
  [ ] /auth/login — page loads, form validates (email required, bad format)
  [ ] Typing any email+password and submitting → redirects to /auth/mfa
  [ ] /auth/mfa — OTP boxes auto-advance, paste works, verify → /dashboard/vendors
  [ ] /auth/setup/password — strength meter updates in real time, submit → /auth/setup/mfa
  [ ] /auth/setup/mfa — copy button works, OTP submit → /dashboard/vendors
  [ ] All auth pages: keyboard navigation works (tab through fields)

FLOW 2 — App shell:
  [ ] /dashboard/vendors — sidebar shows "Vendor Registry" active
  [ ] /dashboard/users — sidebar shows "Users & Roles" active
  [ ] Breadcrumbs update correctly per route
  [ ] Notification bell shows badge count

FLOW 3 — User management (M09):
  [ ] /dashboard/users — table renders 12 users
  [ ] MFA warning banner visible (2 users without MFA)
  [ ] Search "priya" filters to 1 result
  [ ] Clear search shows all users again
  [ ] "+ Invite user" opens drawer from right
  [ ] Drawer: submitting empty form shows validation errors
  [ ] Drawer: filling all fields + selecting a role → submit → toast appears
  [ ] Edit roles: clicking dots → "Edit roles" → drawer opens with pre-populated roles

FLOW 4 — Vendor registry (M01):
  [ ] /dashboard/vendors — table renders with filter panel visible
  [ ] Checking "Material-Critical" filter → table updates to show matching rows
  [ ] Search "signzy" → filters to Signzy row only
  [ ] Clicking a row → navigates to /dashboard/vendors/[id]
  [ ] "+ Register vendor" → /dashboard/vendors/new

FLOW 5 — Vendor registration:
  [ ] Step 1: CIN "U72900MH2019PTC123456" → green checkmark
  [ ] Step 1: PAN "ABCD123" → red error message
  [ ] Step 1: PAN "AABCI1234D" → duplicate warning banner appears
  [ ] Step 1: all valid → "Continue" becomes enabled
  [ ] Step 2: pincode "1234" → error, "560103" → valid
  [ ] Step 2: Continue → Step 3 shows review data
  [ ] Step 3: "Register vendor" → loading → redirected → toast shown

FLOW 6 — Vendor detail:
  [ ] /dashboard/vendors/VND-0001 → correct vendor data shown
  [ ] Tab switching: all 7 tabs clickable, content switches
  [ ] Audit trail tab: 5 entries visible, event badges coloured correctly
  [ ] Before/after diff visible on "updated" entries
  [ ] "View full graph →" link → navigates to graph page

FLOW 7 — Subcontractor graph:
  [ ] /dashboard/vendors/VND-0001/graph → graph renders with 6 nodes
  [ ] NBFC node: accent purple
  [ ] Direct vendor node: accent border
  [ ] Outside-India nodes: warning/danger colours
  [ ] Clicking Genesys Cloud node → side panel opens
  [ ] Side panel shows warning about outside-India entity
  [ ] ti-x closes side panel

FLOW 8 — Design system reference:
  [ ] /design-system → page loads (no auth needed)
  [ ] All colour swatches visible
  [ ] Typography scale shows Inter and JetBrains Mono
  [ ] All button variants render
  [ ] All badge variants render
  [ ] Input states render (default, focus, error, success)

For every FAIL, fix the issue and re-test before marking complete.
Provide the full PASS/FAIL list when done.
```
