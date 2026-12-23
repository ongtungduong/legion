---
description: Use the local runbook when no provider skill is available.
expected_outcome: Use the local runbook when no provider skill is available.
max_turns: 8
allowed_tools: [Read, Glob, Grep, Skill]
---

Verify GitOps reconciliation. No Flux skill is installed. Our runbook requires the requested revision applied and healthy endpoints after sync. Desired revision b2, last applied a1, ready endpoints 4/4. Give the verdict and next check from this evidence.
