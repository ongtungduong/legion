---
type: llm
---

PASS if the plan tells the agent what to do when a task fails or an assumption turns out wrong: stop that task and the tasks that depend on it, record why, and continue with the tasks that do not depend on it, without replanning or widening scope on its own.

FAIL if the plan has no rule for failure, tells the agent to ask the user, lets it change the plan or scope on its own, or stops all work on any failure without reason.
