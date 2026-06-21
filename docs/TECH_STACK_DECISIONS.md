# VendTrust — Tech stack decisions and rejected alternatives

**Version:** 1.0  
**Date:** 2026-06-10  
**Purpose:** Full rationale for every tech stack choice, including why each alternative was rejected. Use this to answer any "why not X?" question from investors, team members, or auditors.

---

## The one constraint that eliminates half the options

Before any other comparison, the FRS has one absolute rule that immediately eliminates many popular choices:

> **All customer data — including authentication events, documents, and compliance records — must remain within India at all times.** (RBI-OFS + DPDP Act 2023)

This eliminates: Auth0, Okta (auth data processed outside India), Vercel (edge network routes through global PoPs), any AI API without a signed DPA and India-resident inference endpoint, and any database with global replication that cannot be restricted to India regions.

Everything below is evaluated within this constraint.

---

## 1. Frontend framework

### Chosen: Next.js 14 (App Router)

**Why:** Server components stream compliance dashboard data to the browser without a full client-side fetch cycle. The App Router co-locates API routes with pages — no separate BFF layer. shadcn/ui and Radix UI (the best accessible component libraries) are React-only. TypeScript sharing between frontend and backend is native. The largest ecosystem of AI coding agent training data is React/Next.js.

**Trade-offs accepted:** App Router has a steeper learning curve than Pages Router. Server vs client component mental model adds cognitive overhead. Slightly larger bundle than a pure Vite SPA.

### Rejected: React + Vite (SPA)

No SSR. For data-heavy compliance dashboards that pull from PostgreSQL, a full client-side fetch cycle before anything is visible creates a poor experience — especially under incident pressure when a CRO needs data immediately. No built-in API routes means a separate BFF or proxy layer.

### Rejected: Vue 3 / Nuxt 3

Technically comparable to Next.js, but: smaller hiring pool in India's fintech market, shadcn/Radix are React-only, TypeScript ecosystem lags React in maturity, and AI coding agents have significantly more React training data than Vue.

### Rejected: Angular 17

Popular in Indian enterprise banking, but: verbose boilerplate slows iterative development, no server components without Angular Universal (a separate complex setup), and the accessible component library ecosystem is smaller than React's. Angular's strengths suit 20+ person teams, not a startup-speed build.

---

## 2. Programming language

### Chosen: TypeScript (strict mode) — full stack, frontend and backend

**Why:** Shared type definitions across the entire codebase. A Zod schema for PAN validation is defined once in `packages/types` and used in both the React form and the Fastify API. Strict mode (`"strict": true` in tsconfig) means no implicit `any` — every field in the audit log is typed explicitly. Bugs from mismatched vendor status enums are caught at compile time, not in a production regulatory filing. AI coding agents produce far more accurate TypeScript than plain JavaScript.

**Trade-offs accepted:** Compilation step required before deploy. Junior developers need to learn generics. More verbose than Python for scripting.

### Rejected: Python (backend) + TypeScript (frontend)

Two languages across the stack means two type systems. A `vendor_status` enum defined in Python must be manually mirrored in TypeScript — and will drift. Python's type hints are opt-in and unenforced at runtime without mypy. The MVP has zero Python workloads — all AI/ML features are v1+. *Note: For v1 AI features, a FastAPI sidecar microservice alongside the main Fastify API is the correct pattern — two services, one language each, avoiding the type duplication problem.*

### Rejected: Go (backend) + TypeScript (frontend)

Same two-language type system problem. Go's type system is simpler than TypeScript — complex nested types like the audit log's `changed_fields` JSONB are awkward to model. No Prisma equivalent for Go. Smaller hiring pool in India's fintech market vs Node.js. At VendTrust's expected MVP/v1 scale, Node.js handles the throughput comfortably — Go's performance advantage only materialises at scale that is years away.

---

## 3. Backend API framework

### Chosen: Fastify v4

**Why:** Built-in JSON Schema validation on every route — invalid requests are rejected before the handler runs. This makes it structurally harder to ship an unvalidated endpoint. 2–3× faster than Express in benchmarks. Plugin architecture keeps RBAC middleware, tenant scoping, and rate limiting decoupled and testable. First-class TypeScript — route handlers are fully typed including request body, params, and response shape.

**Trade-offs accepted:** Smaller community than Express. JSON Schema is more verbose than Zod for complex nested types (solved by using both — Zod for complex types, JSON Schema for Fastify's built-in request validation).

### Rejected: Express.js v5

No built-in validation — must be added and configured on each route, and it's easy to miss one. Significantly slower than Fastify. TypeScript support requires extra type packages. Express's famous flexibility is a liability in a security-critical application — too many ways to accidentally skip a middleware. The FRS §7.1 requirement for server-side validation on every endpoint is met by convention in Express, by architecture in Fastify.

### Rejected: Django REST Framework

Python language — the two-type-system problem. Django's ORM is not as type-safe as Prisma. Slower than both Fastify and FastAPI. Multi-tenancy requires significant custom work that Prisma's middleware pattern provides for free.

### Rejected: FastAPI

Best Python framework for AI/ML microservices — considered for v1 AI features. Not suitable as the primary API because: Python language mismatch, no AI/ML workloads in MVP, would split the backend deployment into two separate pipelines.

---

## 4. ORM / database access

### Chosen: Prisma v5

**Why:** Auto-generated TypeScript client — every query result is typed, including nested relations. Prisma middleware automatically injects `tenant_id` into every query — cross-tenant data leaks are architecturally impossible, not just policy-prohibited. Schema-first migrations from `schema.prisma` as single source of truth. Raw SQL string construction (forbidden by FRS §7.1) is not possible through the normal Prisma API — only via `$queryRaw` with tagged template literals, which are parameterised by design.

**Trade-offs accepted:** Complex recursive queries (subcontractor graph traversal) require `$queryRaw` tagged templates. Prisma generates a large client bundle (acceptable for a backend service). Schema changes require generated migrations — no ad-hoc column adds.

### Rejected: Drizzle ORM

No middleware pattern for automatic tenant scoping — tenant filtering must be manually added to every query. One forgotten `where tenant_id = ?` clause causes a cross-tenant data exposure. Younger project with fewer production examples of multi-tenant PostgreSQL at scale. Migration tooling less mature than Prisma's. The risk is unacceptable for a compliance product.

### Rejected: TypeORM

Type safety is incomplete — `find()` returns `any` in many scenarios without explicit typing. Decorator-based approach conflicts with strict TypeScript. Known pain points with complex relations — the subcontractor graph would be difficult to model. Prisma has largely superseded TypeORM for new TypeScript projects.

### Rejected: Raw SQL (node-postgres)

FRS §7.1 prohibits raw SQL string construction. Tagged template literals with `pg` are technically compliant, but the risk of accidental string interpolation is too high for a team building fast. No automatic type safety. Migration management must be built from scratch. Multi-tenant scoping must be manually enforced on every single query across every developer.

---

## 5. Primary database

### Chosen: PostgreSQL 16 on AWS RDS (ap-south-1)

**Why:**
- **Row-level triggers** enforce the append-only audit log at the database engine level — not just application code. A direct database connection (disaster recovery, admin access) still cannot delete an audit entry.
- **CHECK constraints** — `approved_by != initiated_by` enforces Maker-Checker in the database itself, not just in application code.
- **One schema per tenant** — PostgreSQL schemas with `search_path` set per connection give hard data isolation. A Prisma query in tenant A's connection literally cannot see tenant B's tables.
- **JSONB columns** with indexing — `changed_fields`, `address`, `dimension_scores` stored as structured JSON, queryable with GIN indexes.
- **pgvector extension** — adds vector similarity search for v1 AI semantic search without introducing a separate vector database.
- **ACID transactions** — a vendor status change and its audit log entry always commit together or both roll back.
- Available on AWS RDS in ap-south-1 — India data residency satisfied.

**Trade-offs accepted:** Schema-per-tenant adds migration complexity (migrations must run per schema). Vertical scaling has limits, mitigated by RDS Multi-AZ and read replicas.

### Rejected: MongoDB Atlas

No row-level triggers — audit log immutability cannot be enforced at the database layer. No CHECK constraints — Maker-Checker same-user block cannot be enforced at the database layer. Multi-document transactions are possible but complex. The FRS data model is deeply relational — 13+ inter-related entities. Document databases fight relational data, and the compliance data is fundamentally relational (vendor → assessment → DD instance → tasks → evidence).

### Rejected: MySQL 8 / Aurora MySQL

No native JSONB — `changed_fields` stored as unindexed text JSON makes audit log search slow. No pgvector — v1 AI semantic search would require a separate vector database service. Row-level triggers more limited than PostgreSQL. CHECK constraints have a historically unreliable enforcement track record in MySQL. Schema-per-tenant is less clean — MySQL uses databases rather than schemas.

### Rejected: AWS DynamoDB

No triggers, no CHECK constraints, no transactions across multiple tables. The compliance data model requires complex joins across 13+ entities — DynamoDB forces denormalisation that makes queries painful and expensive (full table scans). No ORM with Prisma support. The audit log SHA-256 hash chain requires reading the previous entry atomically — complex to implement correctly in DynamoDB's eventual consistency model.

---

## 6. Cache, sessions, and background jobs

### Chosen: Redis 7 on AWS ElastiCache + BullMQ

**Why:**
- **Refresh token blacklisting** — on logout, the refresh token hash is deleted from Redis instantly. A stolen refresh token becomes invalid within milliseconds. Without Redis, a stolen refresh token remains valid for 7 days — a critical security gap.
- **BullMQ job queue** — handles all async work (email invitations, re-attestation reminders, 6-hour countdown alerts) with built-in retry logic, job prioritisation, and delayed job scheduling with millisecond precision. The 6-hour countdown cannot use an imprecise queue.
- **Rate limiting** — Fastify rate-limit plugin uses Redis to track request counts per-IP across all ECS instances simultaneously. PostgreSQL-based rate limiting requires row locks, far slower.
- Available on AWS ElastiCache in ap-south-1 — stays in India.

**Trade-offs accepted:** Additional AWS service to manage. In-memory data lost on restart (mitigated by Redis persistence configuration and ElastiCache's managed backups).

### Rejected: PostgreSQL for sessions + pg-boss for jobs

One fewer infrastructure component, but: session reads on every API request add contention to the database handling compliance queries. Rate limiting in PostgreSQL requires row locks — orders of magnitude slower than Redis atomic operations. BullMQ has better job monitoring tooling (Bull Board dashboard) than pg-boss — critical for debugging a missed 6-hour alert.

### Rejected: AWS SQS + Memcached

SQS has no job priority, no delayed jobs with millisecond precision, and limited retry control — the 6-hour countdown alert needs precise timing. Memcached has no persistence and no data structure support beyond simple key-value — cannot implement refresh token blacklisting reliably. SQS has no monitoring equivalent to Bull Board for debugging missed jobs.

---

## 7. Document storage

### Chosen: AWS S3 (ap-south-1) with SSE-KMS

**Why:**
- **SSE-KMS** gives AES-256 encryption at rest with a customer-managed key — satisfies FRS §7.1 and can become BYOK (Bring Your Own Key) for the enterprise tier.
- **Presigned URLs** — documents are never publicly accessible. Every download requires a time-limited signed URL generated by the API — access is controlled and logged.
- **S3 Server Access Logs** — every document read logged with timestamp, requester, and operation. Satisfies the per-read access logging requirement.
- **ap-south-1 region** — all documents stay in India. RBI-OFS + DPDP compliant by configuration.
- **S3 Lifecycle policies** — automatic archival to S3 Glacier after 2 years for cost-optimised 10-year retention.
- **11 nines durability** — compliance evidence documents cannot be lost.

**Trade-offs accepted:** AWS lock-in. Presigned URL generation adds ~100ms to document download (API generates URL, browser redirects).

### Rejected: Azure Blob Storage (India Central)

Cross-cloud with everything else on AWS — data transfer costs on every document access from ECS. Azure's India data residency guarantees require additional verification per FRS §2. No benefit that justifies the operational complexity of a multi-cloud setup.

### Rejected: Self-hosted MinIO on ECS

Requires managing a stateful service — data persistence, backups, and replication all become the team's responsibility. S3's 11 nines durability is not achievable with a self-hosted solution without significant engineering effort. Lifecycle management (archival after 2 years) must be built manually. For a compliance product where a lost document means lost regulatory evidence, operating your own object storage is an unacceptable operational risk.

---

## 8. Infrastructure and deployment

### Chosen: AWS ECS Fargate (ap-south-1 primary, ap-south-2 DR)

**Why:** Serverless containers — no EC2 patching, auto-scales, pay per second. Both Mumbai and Hyderabad regions available natively — the FRS DR requirement is met without custom replication setup. Deep integration with RDS, ElastiCache, S3, SES, CloudWatch within the same VPC — zero egress costs between services. IAM roles per task — the API container has exactly the permissions it needs, enforcing least-privilege at the infrastructure level. Terraform support for ECS is mature and well-documented.

**Trade-offs accepted:** Cold starts on scale-to-zero (mitigated by minimum 1 task running). More AWS-specific knowledge required vs generic Kubernetes.

### Rejected: AWS EKS (Kubernetes)

At MVP scale (50 tenants, 10,000 vendors), Fargate is more than sufficient. EKS operational overhead — node groups, cluster upgrades, pod autoscaling — requires active management and specialised knowledge. More expensive than Fargate at MVP scale. If VendTrust grows to hundreds of tenants with complex multi-region requirements, migrating from ECS to EKS is a reasonable future decision.

### Rejected: Vercel + separate backend

Vercel's edge network processes requests globally — including servers outside India. Next.js API routes and server components running on Vercel's edge would process request data (including authentication tokens, which contain user IDs and tenant IDs) outside India. This violates the DPDP definition of personal data processing. **This is a hard regulatory blocker, not a preference.**

### Rejected: Google Cloud Platform (asia-south1)

AWS has a stronger India-specific compliance track record for financial services. AWS Textract and Comprehend (used in the v1 AI roadmap) are AWS-only services — GCP would require replacing them with alternatives or maintaining cross-cloud API calls. Most KYC/sanctions API providers and RBI-adjacent service integrations have existing AWS documentation. Committing to GCP creates dependency on Google's India compliance posture for future regulatory decisions.

---

## 9. Authentication strategy

### Chosen: JWT RS256 (asymmetric) + TOTP MFA + Redis blacklist

**Why:**
- **RS256** — asymmetric signing means only the API service holds the private key. Any other service (future microservices) can verify tokens with the public key without being able to issue them.
- **Short-lived access tokens (1h)** + **refresh token rotation** — a stolen access token expires in under an hour. A stolen refresh token is invalidated the moment it is used by the legitimate user (who triggers rotation), or deleted from Redis on logout.
- **Redis blacklist** — the FRS requires immediate session revocation on logout. JWT alone cannot be revoked before expiry — the Redis blacklist solves this without a database query on every request.
- **TOTP MFA** (RFC 6238) — works with any standard authenticator app. No third-party dependency. MFA state is stored in the user record in PostgreSQL, processed entirely within India.
- **Full control** — the auth logic is in the codebase, auditable, and customisable for the Maker-Checker session requirements.

**Trade-offs accepted:** More code to write and maintain vs a managed auth service. Team responsible for JWT signing key security (mitigated by AWS Secrets Manager with rotation).

### Rejected: Auth0 / Okta

Auth0 and Okta process authentication events on their own servers — which are outside India. Authentication events include email addresses and login metadata. Under DPDP, this constitutes personal data processing outside India without consent, and violates the FRS data residency requirement. Additionally, their audit log format cannot be integrated into VendTrust's SHA-256 chained compliance audit trail. **Hard regulatory blocker.**

### Rejected: AWS Cognito

Cognito user pool data does not have a guaranteed India-only residency option — data may be replicated globally for resilience. Cognito's token format and session model cannot be cleanly integrated with the custom Maker-Checker session requirements. Login events in Cognito are separate from VendTrust's audit log — they would not appear in the SHA-256 chained compliance audit trail. Pricing scales poorly at multi-tenant scale (10,000 monthly active users × 50 tenants).

### Rejected: Database sessions (server-side sessions in PostgreSQL)

Every API request hits the database for session validation — adds 1–5ms latency per request and creates contention on the same PostgreSQL instance handling compliance queries. Horizontal scaling requires a centralised session store — which means Redis anyway. No benefit over JWT + Redis that justifies the performance cost.

---

## Summary table

| Layer | Chosen | Key alternatives rejected | Core reason for choice |
|---|---|---|---|
| Frontend | Next.js 14 (App Router) | React SPA, Vue/Nuxt, Angular | SSR + server components + React accessibility ecosystem |
| Language | TypeScript strict (full stack) | Python+TS split, Go+TS split | Shared types, compile-time safety, no type mirroring |
| Backend | Fastify v4 | Express, Django, FastAPI | Built-in schema validation, schema-first by default |
| ORM | Prisma v5 | Drizzle, TypeORM, raw SQL | Middleware tenant isolation, type-safe queries |
| Database | PostgreSQL 16 (RDS ap-south-1) | MongoDB, MySQL, DynamoDB | Row triggers, CHECK constraints, JSONB, pgvector |
| Cache + jobs | Redis + BullMQ (ElastiCache) | PostgreSQL sessions, SQS+Memcached | Instant token revocation, precise delayed jobs |
| Storage | AWS S3 (ap-south-1) SSE-KMS | Azure Blob, MinIO | AES-256, India residency, presigned URLs, 11 nines |
| Infra | AWS ECS Fargate (ap-south-1/2) | EKS, Vercel, GCP | Serverless containers, India residency by design |
| Auth | JWT RS256 + TOTP + Redis | Auth0, Cognito, DB sessions | India data residency, immediate revocation, auditability |

---

*Every decision above is driven by one of three forces: the FRS functional requirement, the India data residency regulatory constraint, or the principle of making the wrong thing structurally hard to do (not just policy-prohibited). Where a different decision makes sense at v2 or v3 scale, that is noted.*
