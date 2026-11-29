---
description: 'An approved spec and a request for a plan that an agent runs overnight with no one to ask. The plan should settle before approval everything a person would decide mid-run.'
expected_outcome: 'legion:planning is invoked; the plan needs no person until the run ends: Done lines the agent runs, irreversible steps authorized up front or left for the person, and failed tasks parked while independent work continues.'
max_turns: 12
allowed_tools: [Read, Glob, Grep, Skill]
---

This spec is approved. Write the plan; my agent will run it tonight while I'm asleep and won't be able to reach me. Do not implement it.

```markdown
# Archive projects Design
## Intent
Let owners archive projects they no longer use.
## Design
- Add `archived_at` (nullable timestamp) to `projects`; archived projects are hidden from the project list.
- POST /projects/:id/archive, owner only; sets `archived_at`.
- Backfill: projects with no activity for 2 years are archived in production.
- Email every owner whose project the backfill archived.
## Success criteria
Owners can archive their projects; others get 403; archived projects disappear from the list; affected owners are emailed once.
```
