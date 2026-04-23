---
name: webuild-workflow
description: Use at the start of ANY task in the webuild repo. Enforces the planner → executor/validator → evaluator cycle, directs Claude to prefer the frontend-design, superpowers, and playwright skills, and requires log entries in BOTH ./log.md (repo-local) and /Users/ddctu/git/brain_base/Projects/webuild/log.md.
---

# webuild workflow (required)

This repo enforces a three-phase dev cycle. Do not skip phases, do not reorder them.

## Phase 1 — Planner

Before touching code:

1. Restate the task in one sentence so intent is explicit.
2. Invoke `superpowers:writing-plans` for any non-trivial change (anything beyond a typo or single-line edit).
3. If the task is creative/open-ended, invoke `superpowers:brainstorming` first.
4. Identify which skills from the preference list below apply, and name them in the plan.
5. Surface assumptions and ask the user to confirm before executing.
6. **Append a Plan entry** to `/Users/ddctu/git/webuild/log.md` (repo-local) using the Plan template below. Do this after the plan is approved and before executing.

## Phase 2 — Executor / Validator (loop)

Implement in the smallest correct increment, then validate. Repeat until green.

Each iteration:

1. **Execute** — make the change.
2. **Validate** — run every applicable check:
   - `npm run lint` and TypeScript check (`npx tsc --noEmit`)
   - `npm test` if tests exist for the touched area
   - For UI work: run the dev server and exercise the feature with `playwright` (preferred; MCP available as `playwright-mcp`) or `browse` / `gstack` for quick checks
   - For bugs: reproduce first, then confirm the fix eliminates the repro
3. If validation fails, invoke `superpowers:systematic-debugging` and loop. Do NOT claim completion while any check is red.
4. For new behavior, prefer `superpowers:test-driven-development`.

Exit this phase only when: all checks pass, the repro (if any) is gone, and no new regressions are introduced.

## Phase 3 — Evaluator

Before reporting done:

1. Invoke `superpowers:verification-before-completion`.
2. Consider `superpowers:requesting-code-review` for anything touching more than a handful of files or any security-sensitive path.
3. **Append an Implementation entry** to **BOTH** logs using the Implementation template below. This is not optional — the SessionEnd hook only writes timestamp markers; the structured entry is your responsibility.
   - `/Users/ddctu/git/webuild/log.md` (repo-local, commit-tracked — visible in PRs)
   - `/Users/ddctu/git/brain_base/Projects/webuild/log.md` (external project log)

### Log entry templates

**Plan entry** (append to `./log.md` at end of Planner phase):

```markdown
## YYYY-MM-DD — Plan: <short task title>

- **Task:** <one-sentence description of what the user asked for>
- **Plan file:** <path to the plan file, if plan mode was used>
- **Approach:** <2-4 sentences summarizing the design choice and why>
- **In scope:** <bullet list of what's being built>
- **Out of scope / follow-ups:** <what's intentionally deferred>
- **Assumptions confirmed:** <defaults the user agreed to>
```

**Implementation entry** (append to BOTH logs at end of Evaluator phase):

```markdown
## YYYY-MM-DD — Implementation: <short task title>

- **Task:** <one-sentence description>
- **Plan:** <link to prior Plan entry or plan file>
- **Files touched:** <list of relative paths>
- **Validation:** <tsc/lint/tests/UI checks that ran and their outcome>
- **Outcome:** <done | partial | blocked> — <one-line result>
- **Follow-ups:** <TODOs, deferred work, known gaps; "none" if clean>
```

## Preferred skills (consider these first)

Always check whether one of these applies before doing work ad-hoc:

- **`frontend-design`** — any UI work on this Next.js 16 portal (pages under `app/`, components under `components/`, Tailwind styling).
- **`superpowers:*`** — process skills: `brainstorming`, `writing-plans`, `executing-plans`, `test-driven-development`, `systematic-debugging`, `verification-before-completion`, `requesting-code-review`, `receiving-code-review`, `dispatching-parallel-agents`.
- **`playwright`** — UI/E2E validation via the `@playwright/mcp` server (user-scoped MCP, stdio command `playwright-mcp`). Use it to drive the dev server and exercise features during the executor/validator loop. `browse` / `gstack` remain available as lightweight alternatives.

## Repo-specific reminders

- This is a modified Next.js 16 — read `node_modules/next/dist/docs/` before using any Next API you're not 100% sure of (see `AGENTS.md`).
- Project = BuildConnect Portal (see `PRD.md`). Frontend concerns dominate early; backend/transactional features come in later phases.
