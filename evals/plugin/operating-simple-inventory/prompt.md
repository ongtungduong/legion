---
description: Return just the supplied volume names without extra investigation.
expected_outcome: Return just the supplied volume names without extra investigation.
max_turns: 8
allowed_tools: [Read, Glob, Grep, Skill]
---

Inventory Docker volumes from this complete snapshot. Name=pg Driver=local, Name=tmp Driver=local. Return only the names, one per line.
