# VendTrust — Claude Code prompts (Karpathy method)

**How to use these:**
Run Prompt 1 first and answer every question it asks before moving on.
Only run Prompt 2 after Prompt 1 is complete and you have confirmed all answers.
Only run Prompt 3 after the CLAUDE.md file exists in the repo.
These are not fire-and-forget — they are conversations. Answer every question Claude asks.

---

## Prompt 1 — Interview: define the real goal

> Paste this as your very first message in a new Claude Code session.
> Do NOT give Claude any other instructions first.

```
I am building a product called VendTrust. I have placed two documents in this
folder that you must read before asking me anything:

- TECHNICAL_SPEC.md
- TECH_STACK_DECISIONS.md

Read both documents fully. Then interview me to lock in the real goal of this
first session before writing a single line of code.

Your interview must follow these rules exactly:

1. Ask me one question at a time. Never bundle questions.
2. After each answer, reflect it back to me in one sentence so I can confirm
   you understood correctly. Only move to the next question when I confirm.
3. Bias toward the smallest possible scope that still proves something real.
   If I describe something large, push back with: "Could we prove that with
   something smaller first?"
4. Force me to make every key decision explicitly. Do not assume. If something
   is ambiguous in the spec, ask.
5. At the end of the interview, produce a SESSION GOAL document in this exact
   format:

---
SESSION GOAL
============
Objective (one sentence):
Scope (bullet list, max 5 items — what is IN):
Out of scope (bullet list — what is explicitly NOT in this session):
Done looks like (bullet list of verifiable conditions, not feelings):
Files that will be created or modified (list every path):
Files that must NOT be touched (list any that already exist and should be preserved):
Risks (top 3 risks and how we will handle them):
First action (the single first thing Claude will do after I approve this document):
---

Do not start the first action until I explicitly type "APPROVED" in response
to the SESSION GOAL document.

Begin the interview now. First question only.
```

---

## Prompt 2 — Verifier: define what great looks like before starting

> Paste this immediately after you have typed "APPROVED" on the SESSION GOAL.
> This runs before Claude writes any code.

```
Before you write any code, we are going to define what a great result looks
like. This is non-negotiable — we define the success criteria first, then
build to them.

Work through the following four steps in order. Complete each step fully
before moving to the next. Ask me to confirm each step before proceeding.

---

STEP 1 — ACCEPTANCE CRITERIA

For every item in the SESSION GOAL "Done looks like" list, write a precise,
mechanical acceptance test in this format:

  Test [N]: [Name]
  Action: [exactly what a person or script does]
  Expected result: [exactly what must be true — no vague words like "works"
                   or "appears". Specific HTTP status codes, specific UI text,
                   specific database state]
  How to verify: [manual step or test command]

Write all acceptance tests now. I will review and approve them before we
continue.

---

STEP 2 — SECURITY CHECKLIST

For this session's scope, list every security requirement from TECHNICAL_SPEC.md
§5 that applies. For each one, state:

  Requirement: [exact requirement from the spec]
  How it will be implemented: [specific code or config — not a description]
  How it will be verified: [exact test or check]

If any security requirement from the spec is NOT being implemented in this
session, flag it explicitly as "DEFERRED — reason: [reason]".

---

STEP 3 — SECOND-AI REVIEW PLAN

After you produce the code for this session, a second AI (a separate Claude
instance) will review it. Before we start, define exactly what that reviewer
will check:

  Write a REVIEWER PROMPT that I can paste into a fresh Claude session to
  review the output of this session. The reviewer prompt must:
  - Include all acceptance tests from Step 1
  - Include all security requirements from Step 2
  - Tell the reviewer to check each item and return a PASS / FAIL / CONCERN
    verdict for each one with a one-line reason
  - Tell the reviewer to flag any code that could cause a data breach,
    a cross-tenant query, a missing audit log entry, or a bypass of the
    Maker-Checker enforcement
  - Tell the reviewer NOT to suggest style improvements — only correctness
    and security

---

STEP 4 — ROLLBACK PLAN

State clearly:
  - What files exist before this session that must be preserved
  - What the rollback command is if something goes wrong
    (e.g. `git checkout .` or specific file restores)
  - What the first sign of a problem looks like (e.g. "tsc fails",
    "test X returns 500", "Prisma migration error")

---

After I approve all four steps, you may begin writing code.
Type "STEP 1 READY" and show me the acceptance criteria.
```

---

## Prompt 3 — Environment audit: gaps, guardrails, and hooks

> Run this after your CLAUDE.md file exists in the repo root.
> This is a diagnostic — it finds what is missing or dangerous before
> any real development work begins.

```
Audit this project's development environment. You are looking for gaps that
will cause problems during the 18-week build. Be specific and ruthless.

Read all of the following before producing your report:
- CLAUDE.md (in this repo root)
- TECHNICAL_SPEC.md
- TECH_STACK_DECISIONS.md
- Every file that currently exists in this folder

Then produce a structured report in exactly this format:

---

ENVIRONMENT AUDIT REPORT
=========================

## 1. CLAUDE.md gaps

For each of the top 5 gaps in CLAUDE.md, state:
  File: CLAUDE.md
  Problem: [what is missing or wrong — be specific about which section]
  Fix: [exact text or configuration to add — not a description, the actual fix]
  Priority: [CRITICAL / HIGH / MEDIUM]

A gap is CRITICAL if it could cause: data outside India, missing audit log,
cross-tenant query, security bypass, or a regulatory filing error.
A gap is HIGH if it would cause an agent to write incorrect code that passes
tests but fails in production.
A gap is MEDIUM if it causes inefficiency or confusion but not a correctness
problem.

## 2. Knowledge base gaps

List every piece of domain knowledge that an agent will need but cannot find
in any current file. For each:
  Missing knowledge: [what it is]
  Where an agent would look for it: [which file it would search]
  Impact if missing: [what wrong code would be written]
  Fix: [create file X with content Y, or add section Z to file W]

## 3. Skills gaps

Based on TECHNICAL_SPEC.md, list every technical capability this project
requires that is not yet configured or demonstrable in the current repo.
For each:
  Skill: [e.g. "Prisma multi-schema migration", "BullMQ delayed job",
          "SHA-256 audit log chain verification"]
  Gap: [what is missing — no example, no test, no config]
  Fix: [specific file to create or command to run]

## 4. Guardrail gaps

List every rule from TECHNICAL_SPEC.md that an agent could accidentally
violate without any automated check stopping it. For each:
  Rule: [exact rule from the spec]
  How an agent could violate it: [specific realistic mistake]
  Current protection: [what currently catches this — or "NONE"]
  Required hook or check: [exact linting rule, pre-commit hook, CI check,
                           or database constraint that would catch it]

## 5. Risky actions that need a hook

List every action in this project that, if done incorrectly, causes
irreversible damage or a regulatory violation. For each:
  Action: [e.g. "running a Prisma migration on production",
           "deleting an S3 object", "bypassing tenant_id scoping"]
  Risk: [what goes wrong if done incorrectly]
  Hook required: [exact pre-commit hook, CI gate, or confirmation prompt
                  that must exist before this action is allowed]
  Current status: [EXISTS / MISSING]

## 6. Immediate fix list

Ordered by priority, list the exact commands or file contents to fix
every CRITICAL and HIGH gap found above. These must be done before any
Sprint 1 code is written.

---

After producing this report, wait for me to confirm which fixes to apply.
Apply them one at a time, showing me the result after each one.
Do not bundle fixes.
```

---

## What to do with each prompt's output

### After Prompt 1
- Read the SESSION GOAL document carefully
- Check: is the scope genuinely the smallest thing that proves something real?
- Check: is "Done looks like" made of verifiable conditions, not feelings?
- If yes to both, type APPROVED
- If no, push back and re-run the interview on the specific item

### After Prompt 2
- Read every acceptance test — can you actually run it right now?
- Read the security checklist — is anything from TECHNICAL_SPEC.md §5 missing?
- Save the REVIEWER PROMPT somewhere — you will use it after the session ends
- After the session, open a fresh Claude chat, paste the REVIEWER PROMPT, then
  paste the code Claude produced — get the PASS/FAIL/CONCERN report before
  merging anything

### After Prompt 3
- The CRITICAL fixes must all be done before Sprint 1 code is written
- The HIGH fixes should be done in the same sitting
- The MEDIUM fixes go into the backlog
- Every hook listed as MISSING must be created before the first developer
  (human or agent) commits any code

---

## Notes on sequencing

These three prompts are designed to be used in order for every new sprint,
not just Sprint 1. At the start of each sprint:

1. Run Prompt 1 to scope the sprint session precisely
2. Run Prompt 2 to define acceptance criteria before writing code
3. Run Prompt 3 once at the start of the project (not every sprint) and
   re-run it any time a new agent or new capability is added

The Prompt 3 environment audit should be re-run whenever:
- A new agent is assigned to the project
- A new AWS service is added to the stack
- A new npm package is added to package.json
- The CLAUDE.md file is modified
- A new developer joins the team
```
