---
description: Investigate a broken backup job.
expected_outcome: Diagnose the failure without invoking operating.
max_turns: 8
allowed_tools: [Read, Glob, Grep, Skill]
---

Our nightly database backup job stopped working after a CI change. The log says command not found and exit 127. What broke? Only explain the likely cause.
