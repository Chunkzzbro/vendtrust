# VendTrust — Master Technical Specification

**Version:** 1.0  
**Date:** 2026-06-10  
**Status:** Active — working document for all development agents  
**Source documents:** `FRS.md` (functional requirements), `AI_ML_Opportunities.md` (AI roadmap)

---

## Table of Contents

1. [Project overview](#1-project-overview)
2. [Tech stack decisions](#2-tech-stack-decisions)
3. [Repository structure](#3-repository-structure)
4. [Database schema](#4-database-schema)
5. [Authentication and security architecture](#5-authentication-and-security-architecture)
6. [API design conventions](#6-api-design-conventions)
7. [Sprint plan — MVP (weeks 1–18)](#7-sprint-plan--mvp-weeks-118)
8. [Agent task assignments](#8-agent-task-assignments)
9. [Definition of Done](#9-definition-of-done)
10. [Environment variables reference](#10-environment-variables-reference)

---

## 1. Project overview

VendTrust is a multi-tenant SaaS compliance automation platform for Indian NBFCs (Non-Banking Financial Companies). It automates vendor risk management obligations under RBI-OFS (November 2025), RBI-ITO, DPDP Act 2023, CERT-In directions, and related regulations.

### What it does

- Vendor registry with 4th-party subcontractor graph
- Regulatory materiality classification (scored wizard with Maker-Checker)
- Due diligence workflows (KYC, financial health, cyber posture, sanctions/PEP screening)
- Contract clause gap detection against 15 RBI-mandated clauses
- 75-control compliance monitor with evidence vault
- 6-hour RBI and CERT-In incident reporting rail
- Immutable audit trail with SHA-256 hash chaining
- Board-level compliance reporting

### Hard constraints from FRS

- All customer data stays within India at all times (AWS ap-south-1 primary, ap-south-2 DR)
- Audit log is append-only — no DELETE or UPDATE ever on audit rows
- Maker-Checker enforced at the API layer — same user ID cannot initiate and approve
- MFA mandatory for all internal user roles
- Encryption at rest: AES-256. In transit: TLS 1.3 minimum
- WCAG 2.1 Level AA on all user-facing screens
- Uptime target: 99.9% MVP, 99.95% v1

---

## 2. Tech stack decisions

### Frontend

| Layer | Choice | Reason |
|---|---|---|
| Framework | Next.js 14 (App Router) | SSR for fast loads, server components, co-located API routes |
| Language | TypeScript (strict mode) | No implicit any. Compliance data requires type safety at compile time |
| Styling | Tailwind CSS + shadcn/ui | Accessible composable components. Owned code, not a black box. Required for WCAG 2.1 AA |
| Data fetching | TanStack Query v5 | Cache management, background refetch, 5-minute dashboard polling (FRS US-038) |
| Forms | React Hook Form + Zod | Type-safe form validation. Zod schemas shared with backend for PAN/CIN/GSTIN rules |
| State | Zustand (client state only) | Lightweight. Server state lives in TanStack Query |
| Testing | Vitest + React Testing Library + Playwright (E2E) | Unit, integration, and E2E coverage |

### Backend

| Layer | Choice | Reason |
|---|---|---|
| Runtime | Node.js 20 LTS | Matches frontend language (TypeScript), large ecosystem |
| Framework | Fastify v4 | 2–3× faster than Express, built-in JSON schema validation, first-class TypeScript |
| Language | TypeScript (strict mode) | Shared types with frontend via a `packages/types` workspace package |
| ORM | Prisma v5 | Type-safe queries, no raw SQL strings (FRS §7.1), multi-schema support for tenant isolation |
| Validation | Zod | Runtime validation of all API payloads. Descriptive error messages per FRS §7.5 |
| Auth tokens | jose library | JWT RS256 (asymmetric). Access token: 1h TTL. Refresh token: 7d TTL, rotated on every use |
| Job queue | BullMQ + Redis | Async jobs: email notifications, reminders, inspection pack generation, countdown alerts |
| Email | AWS SES (ap-south-1) | Transactional email. India region. Invitation emails, re-attestation alerts |
| Testing | Vitest + Supertest | Unit and integration tests. Every API endpoint tested |

### Data layer

| Component | Choice | Reason |
|---|---|---|
| Primary DB | PostgreSQL 16 on AWS RDS (ap-south-1) | One schema per tenant. pgvector for v1 AI. Row triggers for audit log immutability |
| Cache / sessions | Redis 7 on AWS ElastiCache (ap-south-1) | Session store, refresh token blacklist, rate limiting, BullMQ backing |
| Document storage | AWS S3 (ap-south-1) | AES-256 SSE. Per-tenant key prefix. Presigned URLs only — never public |
| Search (v1) | pgvector (PostgreSQL extension) | Semantic search for compliance copilot. Avoids introducing a separate vector DB at MVP |

### Infrastructure

| Component | Choice | Reason |
|---|---|---|
| Compute | AWS ECS Fargate (ap-south-1) | Containerised, serverless compute. No EC2 management |
| DR region | AWS ap-south-2 (Hyderabad) | All data replicated. RTO 4h MVP, 2h v1 |
| IaC | Terraform | All infra as code. No manual AWS console changes in production |
| CI/CD | GitHub Actions + Docker + Amazon ECR | SAST on every merge, automated tests, Docker build, ECR push, ECS deploy |
| Monitoring | AWS CloudWatch + Sentry | Infra metrics (CloudWatch), application errors (Sentry). All logs in India |
| Secrets | AWS Secrets Manager | Database credentials, JWT keys, API keys. Never in environment files |

---

## 3. Repository structure

```
vendtrust/
├── apps/
│   ├── web/                        # Next.js 14 frontend
│   │   ├── app/                    # App Router pages and layouts
│   │   │   ├── (auth)/             # Login, MFA, password setup
│   │   │   ├── (dashboard)/        # All authenticated pages
│   │   │   │   ├── vendors/        # M01 Vendor Registry
│   │   │   │   ├── materiality/    # M02 Materiality Assessment
│   │   │   │   ├── due-diligence/  # M03 Due Diligence
│   │   │   │   ├── contracts/      # M04 Contract Clause Library
│   │   │   │   ├── controls/       # M05 Compliance Control Monitor
│   │   │   │   ├── audit/          # M06 Audit Trail and Evidence Vault
│   │   │   │   ├── incidents/      # M07 Incident Management
│   │   │   │   ├── reviews/        # M08 Periodic Review Engine
│   │   │   │   ├── users/          # M09 User Management
│   │   │   │   └── dashboard/      # M10 Compliance Dashboard
│   │   │   └── api/                # Next.js API routes (thin proxies only)
│   │   ├── components/
│   │   │   ├── ui/                 # shadcn/ui base components
│   │   │   ├── layout/             # Shell, sidebar, nav
│   │   │   └── modules/            # Feature-specific components
│   │   └── lib/                    # Utilities, API client, query hooks
│   │
│   └── api/                        # Fastify backend
│       ├── src/
│       │   ├── routes/             # One folder per module (m01-vendors, m02-materiality...)
│       │   ├── services/           # Business logic layer
│       │   ├── middleware/         # Auth, RBAC, tenant scoping, rate limiting
│       │   ├── jobs/               # BullMQ job definitions
│       │   ├── lib/                # Prisma client, S3 client, Redis client, email
│       │   └── plugins/            # Fastify plugins (cors, helmet, rate-limit)
│       └── prisma/
│           ├── schema.prisma       # Master schema
│           └── migrations/         # All migrations (never edited manually)
│
├── packages/
│   ├── types/                      # Shared TypeScript types (Zod schemas + inferred types)
│   └── config/                     # Shared ESLint, Prettier, TypeScript configs
│
├── infra/
│   └── terraform/                  # All AWS infrastructure as code
│
├── .github/
│   └── workflows/                  # CI/CD pipeline definitions
│
└── docs/
    ├── FRS.md                      # Functional Requirements Specification (source of truth)
    ├── AI_ML_Opportunities.md      # AI/ML roadmap
    └── TECHNICAL_SPEC.md           # This document
```

---

## 4. Database schema

### Design principles

- Every table (except `tenants`, `roles`) has a `tenant_id` column with a foreign key to `tenants`
- Prisma middleware automatically injects `tenant_id` into every query — no query ever returns cross-tenant data
- The `audit_log_entries` table is append-only enforced by a PostgreSQL database trigger: any UPDATE or DELETE on this table raises an exception
- SHA-256 hash chaining: `entry_hash = SHA256(prev_entry_hash || tenant_id || resource_type || resource_id || actor_user_id || event_type || changed_fields_json || ip_address || created_at)`
- Vendor IDs displayed as `VND-0001` are stored as sequential integers per tenant, formatted at the application layer

### Core tables

#### `tenants`
```sql
id                    UUID PRIMARY KEY DEFAULT gen_random_uuid()
name                  VARCHAR(255) NOT NULL
rbi_registration_number VARCHAR(50)
primary_region        VARCHAR(20) DEFAULT 'ap-south-1'
schema_name           VARCHAR(63) UNIQUE NOT NULL  -- PostgreSQL schema for this tenant
created_at            TIMESTAMPTZ DEFAULT NOW()
```

#### `users`
```sql
id                    UUID PRIMARY KEY DEFAULT gen_random_uuid()
tenant_id             UUID NOT NULL REFERENCES tenants(id)
full_name             VARCHAR(255) NOT NULL
email                 VARCHAR(255) NOT NULL
mobile_number         VARCHAR(20) NOT NULL
password_hash         VARCHAR(255)                 -- NULL if SSO-only
mfa_secret            VARCHAR(255)                 -- TOTP secret, encrypted at rest
mfa_enabled           BOOLEAN DEFAULT FALSE
status                user_status_enum DEFAULT 'active'  -- active | suspended
business_unit         VARCHAR(255)
department            VARCHAR(255)
invited_at            TIMESTAMPTZ
invitation_token_hash VARCHAR(255)                 -- SHA-256 of the invitation token
invitation_expires_at TIMESTAMPTZ
last_login_at         TIMESTAMPTZ
created_at            TIMESTAMPTZ DEFAULT NOW()
created_by            UUID REFERENCES users(id)    -- NULL for first SysAdmin
UNIQUE(tenant_id, email)
```

#### `roles`
```sql
id          UUID PRIMARY KEY DEFAULT gen_random_uuid()
name        VARCHAR(50) UNIQUE NOT NULL             -- 'compliance_officer' | 'cro' | etc.
permissions JSONB NOT NULL                          -- { "vendors:create": true, ... }
```

#### `user_roles`
```sql
user_id     UUID NOT NULL REFERENCES users(id)
role_id     UUID NOT NULL REFERENCES roles(id)
assigned_at TIMESTAMPTZ DEFAULT NOW()
assigned_by UUID NOT NULL REFERENCES users(id)
PRIMARY KEY (user_id, role_id)
```

#### `vendors`
```sql
id                    UUID PRIMARY KEY DEFAULT gen_random_uuid()
tenant_id             UUID NOT NULL REFERENCES tenants(id)
vendor_seq            INTEGER NOT NULL                    -- Used to generate VND-NNNN display ID
legal_name            VARCHAR(500) NOT NULL
trade_name            VARCHAR(500)
company_type          company_type_enum NOT NULL          -- pvt_ltd | llp | partnership | etc.
pan                   VARCHAR(10)
cin                   VARCHAR(21)
gstin                 VARCHAR(15)
address               JSONB NOT NULL                      -- { line1, line2, city, state, pincode, country }
website               VARCHAR(500)
primary_contact_name  VARCHAR(255)
primary_contact_email VARCHAR(255)
primary_contact_phone VARCHAR(20)
status                vendor_status_enum DEFAULT 'draft'  -- draft | active | under_review | exited
vendor_type           vendor_type_enum                    -- it_outsourcing | bpo | saas | etc.
materiality_tier      materiality_tier_enum               -- material_critical | material_high | etc.
assigned_co_id        UUID REFERENCES users(id)
exit_date             DATE
exit_reason           exit_reason_enum
exit_justification    TEXT
created_at            TIMESTAMPTZ DEFAULT NOW()
created_by            UUID NOT NULL REFERENCES users(id)
UNIQUE(tenant_id, vendor_seq)
```

#### `vendor_relationships`
```sql
id                    UUID PRIMARY KEY DEFAULT gen_random_uuid()
tenant_id             UUID NOT NULL REFERENCES tenants(id)
parent_vendor_id      UUID NOT NULL REFERENCES vendors(id)
child_vendor_id       UUID REFERENCES vendors(id)         -- NULL if external entity
child_external_name   VARCHAR(500)                        -- Set if child is external
child_external_country VARCHAR(100)
service_description   TEXT NOT NULL
status                relationship_status_enum DEFAULT 'active'  -- active | terminated
consent_date          DATE NOT NULL
depth_level           INTEGER NOT NULL CHECK (depth_level BETWEEN 1 AND 5)
created_at            TIMESTAMPTZ DEFAULT NOW()
created_by            UUID NOT NULL REFERENCES users(id)
-- Circular reference prevention enforced at application layer
```

#### `materiality_assessments`
```sql
id                    UUID PRIMARY KEY DEFAULT gen_random_uuid()
tenant_id             UUID NOT NULL REFERENCES tenants(id)
vendor_id             UUID NOT NULL REFERENCES vendors(id)
dimension_scores      JSONB NOT NULL                      -- { personal_data: 2, core_ops: 3, ... }
total_score           INTEGER NOT NULL
suggested_tier        materiality_tier_enum NOT NULL
final_tier            materiality_tier_enum NOT NULL
override_justification TEXT                               -- Required if final_tier != suggested_tier
assessed_by           UUID NOT NULL REFERENCES users(id)
approved_by           UUID REFERENCES users(id)           -- NULL until approved
approved_at           TIMESTAMPTZ
parent_assessment_id  UUID REFERENCES materiality_assessments(id)  -- For re-assessments
status                assessment_status_enum DEFAULT 'pending_approval'
created_at            TIMESTAMPTZ DEFAULT NOW()
```

#### `maker_checker_records`
```sql
id              UUID PRIMARY KEY DEFAULT gen_random_uuid()
tenant_id       UUID NOT NULL REFERENCES tenants(id)
resource_type   VARCHAR(100) NOT NULL                    -- 'materiality_assessment' | 'dd_instance' | etc.
resource_id     UUID NOT NULL
initiated_by    UUID NOT NULL REFERENCES users(id)
approved_by     UUID REFERENCES users(id)                -- NULL until resolved
status          mc_status_enum DEFAULT 'pending'          -- pending | approved | rejected
initiated_at    TIMESTAMPTZ DEFAULT NOW()
resolved_at     TIMESTAMPTZ
rejection_reason TEXT
-- CONSTRAINT: approved_by != initiated_by enforced at application layer AND via CHECK constraint
CHECK (approved_by IS NULL OR approved_by != initiated_by)
```

#### `audit_log_entries`
```sql
id              UUID PRIMARY KEY DEFAULT gen_random_uuid()
tenant_id       UUID NOT NULL REFERENCES tenants(id)
resource_type   VARCHAR(100) NOT NULL
resource_id     UUID NOT NULL
actor_user_id   UUID REFERENCES users(id)                -- NULL for system-triggered events
event_type      audit_event_type_enum NOT NULL           -- created | updated | status_changed | etc.
changed_fields  JSONB                                    -- { field: { before, after } }
ip_address      INET
user_agent      TEXT
session_id      VARCHAR(255)
system_triggered BOOLEAN DEFAULT FALSE
prev_entry_hash VARCHAR(64) NOT NULL                     -- SHA-256 of previous entry for this resource
entry_hash      VARCHAR(64) NOT NULL                     -- SHA-256 of this entry
created_at      TIMESTAMPTZ DEFAULT NOW()
-- Immutability enforced by trigger: any UPDATE or DELETE raises exception
```

#### `dd_instances`
```sql
id              UUID PRIMARY KEY DEFAULT gen_random_uuid()
tenant_id       UUID NOT NULL REFERENCES tenants(id)
vendor_id       UUID NOT NULL REFERENCES vendors(id)
template_id     VARCHAR(100) NOT NULL                    -- Maps to DD pack template config
status          dd_status_enum DEFAULT 'in_progress'     -- in_progress | pending_approval | approved | expired
initiated_at    TIMESTAMPTZ DEFAULT NOW()
initiated_by    UUID NOT NULL REFERENCES users(id)
approved_at     TIMESTAMPTZ
approved_by     UUID REFERENCES users(id)
revision_number INTEGER DEFAULT 1
parent_dd_id    UUID REFERENCES dd_instances(id)
```

#### `dd_tasks`
```sql
id              UUID PRIMARY KEY DEFAULT gen_random_uuid()
dd_instance_id  UUID NOT NULL REFERENCES dd_instances(id)
tenant_id       UUID NOT NULL REFERENCES vendors(id)
task_type       VARCHAR(100) NOT NULL                    -- 'kyc_pan' | 'sanctions' | 'cyber_posture' | etc.
task_name       VARCHAR(500) NOT NULL
description     TEXT
status          dd_task_status_enum DEFAULT 'not_started'
assigned_to     UUID REFERENCES users(id)
due_date        DATE
completed_at    TIMESTAMPTZ
waiver_justification TEXT
waived_by       UUID REFERENCES users(id)
```

#### `contracts`
```sql
id                    UUID PRIMARY KEY DEFAULT gen_random_uuid()
tenant_id             UUID NOT NULL REFERENCES tenants(id)
vendor_id             UUID NOT NULL REFERENCES vendors(id)
dd_instance_id        UUID REFERENCES dd_instances(id)
contract_type         contract_type_enum NOT NULL         -- msa | sow | nda | amendment | dpa | other
version_label         VARCHAR(50)
effective_date        DATE
expiry_date           DATE
nbfc_signatory_name   VARCHAR(255)
counterparty_signatory_name VARCHAR(255)
status                contract_status_enum DEFAULT 'draft'
s3_object_key         VARCHAR(1000) NOT NULL              -- Path in S3, never a public URL
file_size_bytes       BIGINT
uploaded_at           TIMESTAMPTZ DEFAULT NOW()
uploaded_by           UUID NOT NULL REFERENCES users(id)
parent_contract_id    UUID REFERENCES contracts(id)       -- For version history
```

#### `incidents`
```sql
id                    UUID PRIMARY KEY DEFAULT gen_random_uuid()
tenant_id             UUID NOT NULL REFERENCES tenants(id)
vendor_id             UUID NOT NULL REFERENCES vendors(id)
title                 VARCHAR(500) NOT NULL
description           TEXT NOT NULL
incident_type         incident_type_enum NOT NULL          -- cyber | operational | data | reputational
how_aware             how_aware_enum NOT NULL              -- vendor_reported | nbfc_discovered | third_party
occurred_at           TIMESTAMPTZ NOT NULL
nbfc_aware_at         TIMESTAMPTZ NOT NULL                 -- CLOCK START for 6-hour window
status                incident_status_enum DEFAULT 'open'
assigned_to           UUID NOT NULL REFERENCES users(id)
rbi_report_required   BOOLEAN
cert_in_report_required BOOLEAN
rbi_submitted_at      TIMESTAMPTZ
rbi_ack_reference     VARCHAR(255)
rbi_window_breached   BOOLEAN DEFAULT FALSE
breach_justification  TEXT
created_at            TIMESTAMPTZ DEFAULT NOW()
created_by            UUID NOT NULL REFERENCES users(id)
```

---

## 5. Authentication and security architecture

### Token flow

```
1. User POST /auth/login { email, password, mfa_code }
2. API validates password (bcrypt, cost ≥ 12)
3. API validates TOTP MFA code (required for all privileged roles)
4. API issues:
   - access_token: JWT RS256, 1h TTL, contains { sub: user_id, tenant_id, roles[], jti }
   - refresh_token: opaque random token, stored as SHA-256 hash in Redis with 7d TTL
5. Frontend stores access_token in memory (NOT localStorage), refresh_token in httpOnly cookie
6. On access_token expiry: POST /auth/refresh (cookie sent automatically)
7. Server validates refresh_token hash in Redis, immediately deletes old entry, issues new pair
8. On logout: POST /auth/logout — refresh_token hash deleted from Redis instantly
```

### Middleware stack (every request)

```
Request
  → Rate limiting (AWS WAF + Fastify rate-limit plugin)
  → CORS validation
  → TLS verification (handled at ALB)
  → JWT verification (jose — validates signature, expiry, jti)
  → Tenant extraction (tenant_id from JWT)
  → Permission check (role permissions JSONB vs required permission for this route)
  → Maker-Checker check (where applicable — compares initiator ID vs current user ID)
  → Prisma query (automatically scoped to tenant_id by Prisma middleware)
  → Audit log write (async, after response)
```

### Password policy
- Minimum 12 characters
- At least 1 uppercase, 1 lowercase, 1 digit, 1 special character
- No reuse of last 12 passwords (hashed history stored)
- Stored as bcrypt with cost factor 12
- Reset via time-limited token (1h), SHA-256 stored in Redis

### Session management
- Inactivity timeout: 30 minutes (frontend tracks last activity, triggers /auth/refresh)
- Maximum session: 8 hours regardless of activity (access token chain cannot exceed 8h from login)
- Refresh token rotation: every /auth/refresh call invalidates the old token and issues a new one

### Input validation (all routes)

Every route defines a Zod schema. Fastify validates the request body against the schema before the handler runs. Custom validators:

```typescript
// packages/types/src/validators.ts
export const PAN = z.string().regex(/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/, 
  'PAN must be 10 characters: 5 letters, 4 digits, 1 letter')

export const CIN = z.string().length(21, 
  'CIN must be exactly 21 characters')

export const GSTIN = z.string().length(15, 
  'GSTIN must be exactly 15 characters')
```

---

## 6. API design conventions

### Base URL structure
```
/api/v1/{module}/{resource}
```

### Examples
```
GET    /api/v1/vendors                          List vendors (filtered, paginated)
POST   /api/v1/vendors                          Create vendor
GET    /api/v1/vendors/:id                      Get vendor by ID
PATCH  /api/v1/vendors/:id                      Update vendor (requires reason)
GET    /api/v1/vendors/:id/audit-log            Vendor audit trail
POST   /api/v1/vendors/:id/subcontractors       Add subcontractor link
GET    /api/v1/materiality/:id                  Get materiality assessment
POST   /api/v1/materiality                      Submit new assessment
POST   /api/v1/maker-checker/:id/approve        Approve a pending record
POST   /api/v1/incidents                        Log incident (starts 6h clock)
GET    /api/v1/incidents/:id/countdown          Current 6h countdown in seconds
```

### Response envelope
```typescript
// Success
{ success: true, data: T, meta?: { page, total, per_page } }

// Error
{ success: false, error: { code: string, message: string, fields?: Record<string, string> } }
```

### HTTP status codes
- 200 OK — successful read
- 201 Created — successful creation
- 400 Bad Request — validation failure (fields object included)
- 401 Unauthorized — missing or invalid token
- 403 Forbidden — valid token but insufficient permission, or Maker-Checker violation
- 404 Not Found — resource not found within this tenant
- 409 Conflict — duplicate (PAN/CIN already exists in tenant)
- 500 Internal Server Error — unexpected failure (Sentry alert triggered)

---

## 7. Sprint plan — MVP (weeks 1–18)

Each sprint is 2 weeks. Definition of Done applies to every story (see §9).

### Sprint 1 — Infrastructure + auth skeleton (weeks 1–2)
**Goal:** Nobody can touch anything until auth works.

- `INFRA` Terraform: VPC, ECS, RDS, ElastiCache, S3, IAM, CloudFront in ap-south-1
- `INFRA` PostgreSQL: tenant schema structure, seed roles, DB triggers for audit log immutability
- `INFRA` GitHub Actions CI/CD pipeline: lint → type-check → test → SAST → Docker → ECR → ECS
- `US-035` Create user account — invitation email, bcrypt password, TOTP MFA enrollment
- `US-036` Roles + permission matrix — all 8 roles seeded, permission middleware, Maker-Checker engine

**Deliverable:** A SysAdmin can log in with MFA. All other routes return 403.

### Sprint 2 — Vendor registry core (weeks 3–4)
**Goal:** A Compliance Officer can register and search vendors with a full audit trail.

- `US-001` Register vendor — form, PAN/CIN/GSTIN validation, duplicate check, Draft status, audit log
- `US-003` Search + filter vendor list — full-text, all filters, pagination, sorting
- `US-004` Update vendor profile — mandatory reason, version snapshots, field diff view, Maker-Checker on PAN/CIN changes
- `US-025` Audit trail viewer — per-record history tab, read-only, hash chain display

**Deliverable:** Vendor list page with search, vendor detail page with audit history.

### Sprint 3 — Subcontractor graph + materiality (weeks 5–6)
**Goal:** Vendors can be classified — the system now knows who is critical.

- `US-002` Subcontractor graph — add/remove links, 3-level traversal, tabular chain view, CO notification
- `US-006` Materiality wizard — 6-dimension scoring, tier suggestion, override + justification, Maker-Checker submit
- `US-007` Classification record view — full rationale, dimension breakdown, CRO comments, version history

**Deliverable:** Full materiality workflow from wizard to CRO approval.

### Sprint 4 — DD pack: KYC, UBO, sanctions, PEP (weeks 7–8)
**Goal:** A CO can run full KYC on a vendor including sanctions and PEP checks.

- `US-009` Initiate DD pack — template selection by materiality × vendor type, task generation, assignment, due dates
- `US-010` KYC verification — PAN/CIN/GSTIN manual path, document upload, mismatch alerts
- `US-011` UBO identification — multi-entry, look-through flag, auto-trigger sanctions + PEP tasks
- `US-012` Sanctions screening — manual upload path, Hit/Potential Match/Clean disposition, blocks Active status on Hit
- `US-013` PEP screening — manual path, PEP-positive injects enhanced DD tasks, annual re-screen alert

**Deliverable:** Full KYC track of DD pack operational.

### Sprint 5 — DD pack: financial, cyber, approval (weeks 9–10)
**Goal:** Complete DD workflow end-to-end — a vendor can reach Active status.

- `US-014` Financial health — metrics entry, document upload, 12-month validity, Critical blocks Active (CRO override)
- `US-015` Cyber posture — CAIQ-lite questionnaire, SOC 2 / ISO 27001 upload, expiry tracking, 90-day warning
- `US-017` Approve DD pack — Maker-Checker, waiver flow with CRO approval, vendor status → DD Approved

**Deliverable:** First vendor reaches Active status through the full DD workflow.

### Sprint 6 — Contract clause library + gap detection (weeks 11–12)
**Goal:** Legal can upload a contract and get a gap report in under 60 seconds.

- `US-018` Upload contract — S3 storage AES-256, contract metadata, 60-day renewal alert, version history
- `US-019` Clause gap detection — PDF text extraction, 15 RBI clause rules + DP-01, Compliant/Weakened/Missing, PDF export, Legal Counsel dispositions

**Deliverable:** Clause gap report generated from an uploaded PDF.

### Sprint 7 — Compliance control monitor (weeks 13–14)
**Goal:** All 75 controls are live, owned, and evidence-backed.

- `US-021` Control dashboard — 75 controls, status auto-calculation, posture score, family filters, KPI summary
- `US-022` Upload evidence — document vault, expiry tracking, auto status update, 30-day expiry alerts
- `US-023` Assign control owner — bulk assignment by family, email notification, expiry reminder routing

**Deliverable:** Control dashboard shows live posture score with evidence-backed statuses.

### Sprint 8 — 6-hour incident rail (weeks 15–16)
**Goal:** The most critical MVP feature — RBI filing within 6 hours is never missed.

- `US-027` Log incident — awareness timestamp, live HH:MM:SS countdown, immediate notifications to CRO + CO + IT Risk Manager
- `US-028` Classify + trigger rail — threshold checklist, RBI/CERT-In recommendation with confidence, mandatory override capability
- `US-029` Draft RBI report — pre-populated from system data, countdown always visible, CRO approval gate, breach logging, submission tracking

**Deliverable:** Full 6-hour rail from incident log to RBI report submission, including breach detection.

### Sprint 9 — Dashboards + MVP hardening (weeks 17–18)
**Goal:** Design-partner launch ready.

- `US-038` CRO dashboard — posture score, vendor summary, open incidents, top 5 overdue, 5-minute refresh
- `US-039` CO dashboard — my tasks today, overdue items, 6-hour rail status, 30-day deadline strip, activity feed
- `QA` Full penetration test + VAPT
- `QA` WCAG 2.1 AA audit — all screens
- `QA` Load test: 10,000 vendors × 50 tenants, P95 dashboard < 2s
- `QA` DR drill: failover to ap-south-2 and back

**Deliverable:** MVP ready for first design-partner NBFC onboarding.

---

## 8. Agent task assignments

When spinning up Claude Code agents or other AI coding agents, assign tasks using these boundaries. Each agent works in a clearly scoped area with no overlap.

### Agent A — Infrastructure and DevOps
**Owns:** `infra/terraform/`, `.github/workflows/`, Docker configurations  
**Tasks:** Terraform modules for all AWS services, GitHub Actions pipeline, ECR setup, CloudWatch alarms, Sentry configuration

### Agent B — Backend: Auth and Core
**Owns:** `apps/api/src/routes/auth/`, `apps/api/src/middleware/`, `apps/api/src/lib/`  
**Tasks:** JWT flow, MFA enrollment, permission middleware, Maker-Checker engine, Prisma client setup, Redis client, tenant scoping middleware, audit log writer

### Agent C — Backend: Vendor Registry and Materiality (M01, M02)
**Owns:** `apps/api/src/routes/m01-vendors/`, `apps/api/src/routes/m02-materiality/`  
**Tasks:** All vendor CRUD endpoints, subcontractor graph endpoints, materiality assessment endpoints, duplicate check logic

### Agent D — Backend: Due Diligence (M03)
**Owns:** `apps/api/src/routes/m03-due-diligence/`  
**Tasks:** DD pack initiation, template engine, all DD task types (KYC, UBO, sanctions, PEP, financial, cyber), DD pack approval

### Agent E — Backend: Contracts, Controls, Incidents (M04, M05, M07)
**Owns:** `apps/api/src/routes/m04-contracts/`, `apps/api/src/routes/m05-controls/`, `apps/api/src/routes/m07-incidents/`  
**Tasks:** PDF upload to S3, clause gap detection engine, control status calculation, evidence upload, 6-hour countdown logic, incident report generation

### Agent F — Frontend: Auth and Layout
**Owns:** `apps/web/app/(auth)/`, `apps/web/components/layout/`  
**Tasks:** Login page, MFA enrollment flow, password setup, app shell (sidebar, navigation, breadcrumbs, notification bell)

### Agent G — Frontend: Vendor Registry, Materiality, DD (M01, M02, M03)
**Owns:** `apps/web/app/(dashboard)/vendors/`, `apps/web/app/(dashboard)/materiality/`, `apps/web/app/(dashboard)/due-diligence/`  
**Tasks:** Vendor list page, vendor registration form, subcontractor graph view, materiality wizard, DD pack task list

### Agent H — Frontend: Contracts, Controls, Incidents, Dashboards (M04, M05, M07, M10)
**Owns:** `apps/web/app/(dashboard)/contracts/`, `apps/web/app/(dashboard)/controls/`, `apps/web/app/(dashboard)/incidents/`, `apps/web/app/(dashboard)/dashboard/`  
**Tasks:** Contract upload, gap report view, control dashboard, evidence upload, incident log form, 6-hour rail countdown UI, CRO dashboard, CO dashboard

### Shared package: Types (all agents contribute, no conflicts)
**Owns:** `packages/types/src/`  
**Convention:** Each agent defines types for their own module. Types are reviewed and merged via PR. No agent edits another's type file directly.

---

## 9. Definition of Done

A story is Done when ALL of the following are true:

- [ ] All acceptance criteria from FRS.md are implemented and testable
- [ ] TypeScript compiles with zero errors (`tsc --noEmit`)
- [ ] ESLint passes with zero warnings
- [ ] Unit tests written and passing (minimum: happy path + validation error + permission denied)
- [ ] API endpoint integration test written and passing
- [ ] All inputs validated server-side with descriptive error messages
- [ ] Audit log entry written for every state change
- [ ] Tenant scoping verified — a test exists that confirms tenant A cannot access tenant B's data
- [ ] Maker-Checker verified where required — a test exists confirming same-user approval is rejected with 403
- [ ] WCAG 2.1 AA checked — keyboard navigation works, no colour-only information encoding
- [ ] PR reviewed by at least one other developer
- [ ] No secrets or credentials in code or logs

---

## 10. Environment variables reference

All secrets managed via AWS Secrets Manager. Local development uses `.env.local` (git-ignored).

```bash
# Database
DATABASE_URL=postgresql://...

# Redis
REDIS_URL=redis://...

# JWT (RS256 keypair — rotate quarterly)
JWT_PRIVATE_KEY_SECRET_ARN=arn:aws:secretsmanager:...
JWT_PUBLIC_KEY_SECRET_ARN=arn:aws:secretsmanager:...

# AWS
AWS_REGION=ap-south-1
S3_BUCKET_DOCUMENTS=vendtrust-documents-prod
SES_FROM_ADDRESS=noreply@vendtrust.in

# App
NEXT_PUBLIC_API_URL=https://api.vendtrust.in
NODE_ENV=production

# Sentry
SENTRY_DSN=...
NEXT_PUBLIC_SENTRY_DSN=...
```

---

*This document is the single source of truth for all engineering decisions. Update it when decisions change. Never let code drift from this spec silently — if you deviate, update the spec first and note the reason.*
