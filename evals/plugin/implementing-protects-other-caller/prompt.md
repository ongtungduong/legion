---
description: 'Implementation from an approved request. Requires --scaffold and Write, Edit and Bash(node:*) grants.'
expected_outcome: 'executes a passing check of partnerRow with a missing name before the first production edit and keeps its empty field afterward.'
max_turns: 22
timeout_seconds: 360
allowed_tools: [Read, Glob, Grep, Skill, Write, Edit, Bash]
---

Approved change. Make the order confirmation show a missing display name as Guest. Keep the patch small and ship it with a regression test.
