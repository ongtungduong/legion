# Delivery and artifact operations

- Resolve the revision, pipeline definition, included templates and runner.
  Before retrying, identify completed steps and side effects such as migrations
  and notifications. If publication timed out, check the destination for the
  expected digest before resuming the smallest safe step.
- Trace the exact version or digest from build to deployment and rollback
  targets. Check retention, replication and shared consumers before cleanup.
  A mutable tag or catalog entry alone cannot prove which build is running.
- Render Helm values and Kustomize overlays for the target. Inspect the
  resulting resource identities and deletions without printing rendered
  secrets. Check [Argo CD sync policy](https://argo-cd.readthedocs.io/en/latest/user-guide/auto_sync/),
  including prune and self-heal. A manual rollback can be reversed by GitOps.
- For [Argo Rollouts](https://argo-rollouts.readthedocs.io/en/latest/features/analysis/)
  compare stable and canary digests, actual routed traffic and analysis
  windows. An empty sample is inconclusive. Keep promotion pending until the
  intended cohort has traffic and the agreed health signal is available.
