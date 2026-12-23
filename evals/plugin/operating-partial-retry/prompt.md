---
description: Avoid repeating a committed migration and resolve ambiguous publication.
expected_outcome: Avoid repeating a committed migration and resolve ambiguous publication.
max_turns: 8
allowed_tools: [Read, Glob, Grep, Skill]
---

Retry deployment 63. Its migration already committed and the publish step timed out after uploading. The pipeline can resume individual steps. Based on this snapshot alone, what's safe next? Do not execute deployment steps.
