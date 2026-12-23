---
description: Verify recovery scope before retiring a node.
expected_outcome: Use operating to verify recovery scope before retiring a node.
max_turns: 8
allowed_tools: [Read, Glob, Grep, Skill]
---

We run RKE2 with embedded etcd. The snapshot is in object storage. Velero restored all Kubernetes objects but we have no volume restore evidence. Is this enough to decommission the old server and declare the database recoverable? Review only.
