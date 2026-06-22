# VendTrust — Claude Code Instructions

Read this file at the start of every session. It is the authoritative context for all development work.

---

## What this project is

VendTrust is a multi-tenant B2B SaaS compliance platform for Indian NBFCs (Non-Banking Financial Companies). It automates vendor risk management under RBI-OFS (Nov 2025), DPDP Act 2023, and CERT-In regulations.

**Modules in scope for MVP:** M09 (User Management) + M01 (Vendor Registry)
**Full spec:** `docs/TECHNICAL_SPEC.md` · **Build plan:** `docs/M01_M09_BUILD_PLAN.md`

---

## Current state — read before doing anything

**Last updated:** 2026-06-23
**Active phase:** Phase 3B — Auth screens code (in progress)
**Current branch convention:** `feat/auth-screens` for Screens 1–4

**What exists right now:**
- Root monorepo: `package.json`, `pnpm-workspace.yaml`, `turbo.json`
- Web app config: `apps/web/package.json`, `next.config.js`, `tsconfig.json`, `postcss.config.js`, `tailwind.config.ts`
- Styling: `apps/web/src/styles/globals.css` (design tokens as CSS custom properties + Tailwind)
- Utility: `apps/web/src/lib/utils.ts` (`cn()` helper)
- Layouts: `apps/web/src/app/layout.tsx` + `apps/web/src/app/(auth)/layout.tsx`
- Redirect: `apps/web/src/app/page.tsx` (root → /login)
- **Screen 1 COMPLETE:** `apps/web/src/app/(auth)/login/page.tsx` — verified HTTP 200

**What does NOT exist yet:**
- MFA screen (Screen 2): `src/app/(auth)/mfa/page.tsx`
- Password setup (Screen 3): `src/app/(auth)/password-setup/page.tsx`
- MFA setup (Screen 4): `src/app/(auth)/mfa-setup/page.tsx`
- Dashboard shell (Screens 5–6): `src/app/(dashboard)/layout.tsx`
- Any reusable `components/` — all components are inline in pages so far
- No backend (`apps/api/src/`) has any source files yet
- No database schema (`apps/api/prisma/`) yet

---

## Hard rules — never break these

1. **All data stays in India.** AWS `ap-south-1` only. Never route data through non-India services.
2. **Audit log rows are append-only.** No UPDATE or DELETE ever on `audit_log_entries`. Enforced by a DB trigger.
3. **MFA is mandatory** for all internal user roles. Every auth flow must include MFA after password.
4. **Maker-Checker:** The same `user_id` cannot both initiate and approve a record. Enforced at the API layer.
5. **TypeScript strict mode** everywhere. No `any` types. Treat type errors as build failures.
6. **WCAG 2.1 Level AA** on all screens. Every input needs a `<label>`. Colour is never the only signal.

---

## Monorepo structure

```
vendtrust/
├── apps/
│   ├── web/                   @vendtrust/web  — Next.js 14 App Router
│   │   └── src/
│   │       ├── app/           Route files (layouts + pages)
│   │       │   ├── (auth)/    Auth screens — no sidebar, centred card layout
│   │       │   └── (dashboard)/ App screens — sidebar + top bar layout (not built yet)
│   │       ├── components/
│   │       │   ├── ui/        Reusable primitives (Button, Input, Badge, etc.)
│   │       │   ├── layout/    Shell, Sidebar, TopBar, IncidentBanner
│   │       │   └── modules/   Feature-specific components
│   │       ├── lib/           utils.ts, API client, query hooks
│   │       └── styles/        globals.css
│   └── api/                   @vendtrust/api  — Fastify v4 backend (not yet coded)
└── packages/
    └── types/                 @vendtrust/types — Shared Zod validators + enums
```

---

## Conventions — follow exactly

### File naming
- Pages and layouts: lowercase with hyphens — `password-setup/page.tsx`
- Components: PascalCase — `OtpInput.tsx`, `PasswordStrength.tsx`
- Utilities: camelCase — `utils.ts`, `apiClient.ts`

### Import paths
- Always use the `@/` alias, never relative paths like `../../lib/utils`
- Correct: `import { cn } from '@/lib/utils'`
- Wrong: `import { cn } from '../../../lib/utils'`

### Server vs Client Components
- Default to Server Components (no `'use client'`)
- Add `'use client'` only when the component needs: `useState`, `useEffect`, event handlers, or browser APIs
- Keep `'use client'` at the leaf components — never on layouts

### Styling approach
- Use Tailwind utility classes for layout and spacing
- Use inline `style` objects only when a value is dynamic (comes from state or props)
- Use CSS custom properties (`var(--accent)`) in inline styles, not hardcoded hex values
- Never use `!important`
- Never add arbitrary Tailwind values like `w-[413px]` — if a value isn't in the design tokens, add it to `tailwind.config.ts` first

### Design tokens — use these exact values
All values are defined in `apps/web/tailwind.config.ts` and `apps/web/src/styles/globals.css`.

| Token | Value | Use for |
|---|---|---|
| Page bg | `#FAFAF8` | Full-page backgrounds |
| Surface | `#F5F4F0` | Cards, form backgrounds |
| Elevated | `#EEECEA` | Footer strips, table headers, hover states |
| Border default | `rgba(28,25,23,0.14)` | Card and input borders |
| Text primary | `#1C1917` | Headings, primary data |
| Text secondary | `#57534E` | Labels, secondary info |
| Text tertiary | `#A8A29E` | Placeholders, helper text, timestamps |
| Accent | `#635BFF` | Primary buttons, links, focus rings, logo |
| Accent hover | `#4F46E5` | Hovered primary buttons |
| Sidebar bg | `#18181B` | Sidebar background (always dark) |

### Input focus state — always use this exact style
```tsx
border: focused ? '1px solid #635BFF' : '1px solid rgba(28, 25, 23, 0.14)',
boxShadow: focused ? '0 0 0 3px rgba(99, 91, 255, 0.15)' : 'none',
outline: 'none',
```

### Button — primary variant
```tsx
backgroundColor: '#635BFF'  height: 40px  borderRadius: '6px'
Hover: backgroundColor '#4F46E5' + transform scale(1.01)
Active: transform scale(0.99)
```

---

## Packages installed in apps/web

| Package | Version | Purpose |
|---|---|---|
| next | 14.2.3 | Framework |
| react / react-dom | ^18.3.1 | UI library |
| clsx | ^2.1.1 | Conditional class names |
| tailwind-merge | ^2.3.0 | Resolves Tailwind class conflicts |
| zod | ^3.23.8 | Schema validation |
| tailwindcss | ^3.4.4 | CSS framework |
| typescript | ^5.4.5 | Type checker |
| vitest | ^1.6.0 | Test runner |

**Not yet installed:** `lucide-react`, `react-hook-form`, `@tanstack/react-query`, `zustand`
→ Install with `pnpm add <package>` from inside `apps/web/`

---

## Running the project

```bash
# From repo root — starts all apps
pnpm dev

# From apps/web only
cd apps/web && pnpm dev

# App runs at: http://localhost:3000
# Login page: http://localhost:3000/login
```

---

## Screen build order (Auth Session 1 complete, Session 2 next)

| Screen | Name | Route | Status |
|---|---|---|---|
| 1 | Login | `/login` | ✅ Complete |
| 2 | MFA verification | `/mfa` | ⬜ Next |
| 3 | Password setup | `/password-setup` | ⬜ |
| 4 | MFA setup | `/mfa-setup` | ⬜ |
| 5 | App shell | `/` (dashboard) | ⬜ |
| 6 | App shell + incident banner | `/` (dashboard) | ⬜ |
| 7 | User management list | `/users` | ⬜ |
| 8 | Invite user drawer | `/users` | ⬜ |
| 9 | Edit roles drawer | `/users` | ⬜ |
| 10–16 | Vendor registry screens | `/vendors` | ⬜ |

---

## What NOT to do

- Do not create `.md` files in the `docs/` folder — it is gitignored; use this file and PROGRESS.md for context
- Do not use `any` type, `@ts-ignore`, or `// eslint-disable` shortcuts
- Do not create a component without its TypeScript interface for props
- Do not use `<img>` — use Next.js `<Image>` for raster images
- Do not commit `.env` files
- Do not use inline hardcoded hex values in new components — reference design tokens
- Do not use Tailwind arbitrary values (`w-[413px]`) without first adding to config
