# Managed infrastructure and GitOps

Use this when a change can be reverted or amplified by another writer.

1. Trace each affected field to its writer. Compare live object identity and
   generation, desired revision and the last applied revision. A merged commit
   can still be waiting for reconciliation. Check suspended sync, pending
   dependencies and failed health checks before forcing another sync.
2. For a temporary scale request distinguish a minimum from an exact count.
   A floor can preserve burst capacity. A fixed ceiling can remove it. Check
   the autoscaler, scheduler constraints, quota and disruption budget before
   changing replicas. Avoid two writers managing the same field.
3. For drift, determine whether to restore declared state or adopt the live
   change. Preview replacements, deletes and ownership transfers separately.
   Recheck the plan against the original workspace after any intervening change.
4. For emergency overrides, record the precise deviation and resumption
   condition. Inspect pending changes before resuming a suspended reconciler,
   since unrelated changes may apply together.
5. Verify the desired revision, observed generation, ready endpoints and
   a consumer request after the relevant controllers have acted. If only a
   snapshot is available, report current health and pending convergence separately.

## Host and cluster maintenance

For Ansible inspect the resolved inventory, limit, delegation and batch size.
[Check mode](https://docs.ansible.com/projects/ansible/latest/playbook_guide/playbooks_checkmode.html)
can skip unsupported modules. Review tasks that override it before a preview,
and suppress diffs that can reveal secrets.

For RKE2 identify server and agent roles, datastore type, quorum, disruption
budgets and spare capacity before draining. For embedded etcd verify the
[recovery prerequisites](https://docs.rke2.io/datastore/backup_restore),
including access to the matching server token without revealing it. External
datastores need their own backup procedure. Recheck node readiness, datastore
health and workload placement before touching another node. Use distribution
and version-specific instructions. GKE and AKS procedures apply only to those
managed services.
