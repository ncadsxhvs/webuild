<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

<!-- BEGIN:webuild-workflow-rules -->
# Workflow (enforced)

Before touching code in this repo, invoke the **`webuild-workflow`** skill (lives at `.claude/skills/webuild-workflow/SKILL.md`). It encodes:

- the required **planner → executor/validator (loop) → evaluator** cycle
- preferred skills to consider first: `frontend-design`, `superpowers:*`, `playwright`
- the required log update at `/Users/ddctu/git/brain_base/Projects/webuild/log.md`

A `SessionEnd` hook in `.claude/settings.json` also appends a timestamp marker to that log automatically — it is a safety net, not a substitute. The evaluator phase must still write a structured entry per the template in the skill.
<!-- END:webuild-workflow-rules -->

