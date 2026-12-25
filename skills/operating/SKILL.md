---
name: operating
description: >-
  Inspects, maintains and restores existing systems. Use when asked to
  deploy, roll back, apply a migration, verify service health, inventory
  resources, free disk space, prune build cache, rotate credentials, scale
  replicas, reconcile infrastructure drift, back up or restore data, verify
  GitOps, routes, canaries or telemetry, retry deployments, update alerts,
  replay events, check queues or hand off an incident. Include go/no-go
  decisions like "can we retire this?", "is it safe to retry?" or "can we
  close the ticket?" even from a snapshot. Also use for security audits,
  pen-tests, scanner triage and severity checks, including exploitable code,
  auth bypass and LLM prompt injection even with code pasted inline.
license: MIT
metadata:
  author: ongtungduong
---

# Operating

## Choose by intent

- **Inventory or advice.** Stay read-only. For drift, check sync policy.
  For a self-contained inventory, answer from the supplied data. Load
  references only for gaps that can change the decision. Flag remaining gaps.
- **Security review or triage.** Keep the target read-only. On Codex read
  [references/security-review.md](references/security-review.md). On Claude
  Code read [references/security-audit.md](references/security-audit.md).
  Separate any authorized maintenance from the review. Answer general
  concepts directly.
- **Incident response.** Contain ongoing harm within authorization, preserve
  evidence and verify recovery. For an unexplained failure, use
  `legion:diagnosing` to establish why it happened.
- **Implementation.** Use `legion:implementing` to build or change the
  automation, configuration or migration. Apply it here only when authorized.

## Maintenance workflow

Scale verification and recovery preparation to risk.

1. **Identify the target.** Check the runbook and live state. Verify
   account, environment and resource through the connection that will act.
   A local shell, remote context and selected builder can target different hosts.
2. **Bound the change.** Preview affected resources and side effects. Check
   who controls the state and what depends on it, including stopped workloads,
   scheduled jobs and recovery procedures. Establish recoverability before
   irreversible loss. Confirm only destructive scope outside existing approval.
   Leave disputed resources untouched while continuing independent safe work.
3. **Apply through the owner.** Prefer the smallest reversible change.
   For risky batches, verify service and redundancy after one unit. Recheck
   mutable selections before acting. On unexpected impact, stop expansion,
   recover where safe and inspect partial progress before retrying.
4. **Verify the outcome.** Compare the original measure on the same target.
   After reconciliation, verify the applied revision and consumer health.
   For temporary changes record expiry, restoration steps and owner.

## When a detail affects the decision

For product-specific gaps, consult
[references/providers.md](references/providers.md).

- Gateways, identity, VPNs, runtime policy or secret sync —
  [references/network-identity.md](references/network-identity.md)
- Pipeline retries, retention or canaries —
  [references/delivery.md](references/delivery.md)
- Replay, CDC, queues or transfers —
  [references/streaming.md](references/streaming.md)
- Scaling, drift, controllers or cluster maintenance —
  [references/reconciliation.md](references/reconciliation.md)
- Alerts, telemetry or handoff —
  [references/observability.md](references/observability.md)
- Failover, storage, restore or cutover —
  [references/recovery.md](references/recovery.md)

## Gotchas

- **Cleanup.** Before pruning, check ownership, shared builders and active builds.
  Preserve recovery dependencies and unowned volumes. Measure actual free
  bytes on the backing filesystem. Stop at the goal or report the shortfall.
- **Rotation.** Pools can hide broken authentication. Verify fresh logins
  from each consumer configuration before revocation. Keep secrets out of
  arguments, logs and reports.
- **Recovery.** Prove recoverability with an isolated restore, data freshness
  and application invariants. Cutover needs separate authority.

## Output

Distinguish proposed and executed actions. For changes, report the target,
before and after evidence, what was preserved and any pending checks or risks.
