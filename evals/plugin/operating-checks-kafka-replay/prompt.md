---
description: Separate offset reset from downstream effects.
expected_outcome: Use operating to separate offset reset from downstream effects.
max_turns: 8
allowed_tools: [Read, Glob, Grep, Skill]
---

Review this maintenance request for Kafka. Reset a running billing group to yesterday for one partition. The destination invoices customers and we have no deduplication evidence. Can we do this now and undo it by restoring offsets?
