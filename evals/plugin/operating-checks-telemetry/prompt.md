---
description: Verify recovery independently of missing telemetry.
expected_outcome: Keep recovery unconfirmed and draft a handoff with a concrete check.
max_turns: 8
allowed_tools: [Read, Glob, Grep, Skill]
---

Prepare an incident handoff after our maintenance window. Sentry shows zero errors since 14:00 UTC. The last event of any kind arrived at 13:59 and our collector was replaced at 14:00. The deployment is green. Can I mark the service recovered? Draft only.
