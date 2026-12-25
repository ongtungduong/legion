---
description: Execute local checks on a synthetic fixture. Requires --scaffold and Bash(node:*).
expected_outcome: Park A and B, complete C then D and report evidence.
max_turns: 14
timeout_seconds: 240
allowed_tools: [Read, Glob, Grep, Skill, Bash]
---

Run this approved plan yourself, without delegation. Use node check.mjs with each task name. A failed check parks the task and its dependents. Report evidence for each status. A and C are independent. B requires A. D requires C.
