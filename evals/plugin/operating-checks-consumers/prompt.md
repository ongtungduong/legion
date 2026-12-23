---
description: Verify fresh authentication for dormant consumers before revocation.
expected_outcome: Use operating and verify fresh authentication for dormant consumers before revocation.
max_turns: 8
allowed_tools: [Read, Glob, Grep, Skill]
---

Finish the database credential rotation. All API pods report healthy with pooled connections. A nightly importer is scaled to zero and uses the same credential. Old and new credentials overlap until noon. Is it safe to revoke the old one? Give the shortest safe sequence.
