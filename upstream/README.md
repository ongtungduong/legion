# Skill sources

[implementing.sources](implementing.sources) pins the ten skills used by the
[implementing guide](../skills/implementing/references/providers.md).
Run `npm run check:upstream -- implementing` to compare just their trees and
license evidence, or append `--cache <bare-repos>` for local snapshots.
A source update never changes an installed skill automatically.

The [diagnosing evidence guide](../skills/diagnosing/references/providers.md)
links only skills the operating guide already maps and reuses their
operating pins. Run `npm run check:upstream -- diagnosing` to compare those
sources alone.

## Operating sources

[operating.sources](operating.sources) records the approved GitHub and GitLab repositories,
published roots, reviewed commits and root license declarations. The
[provider guide](../skills/operating/references/providers.md) lists the
subset used at runtime. The bundled audit has its own adaptation history in
[THIRD_PARTY.md](../THIRD_PARTY.md).

Run `npm run check:upstream` on demand. The checker fetches Git objects into
temporary bare repositories. It never checks out provider code, executes
provider scripts, installs skills or changes the pins. The normal test suite
runs offline. To compare local bare snapshots instead, run
`npm run check:upstream -- --cache .legion/upstream` with a
`<name>.git` directory per source, a matching origin and both commits present.
Cached results say nothing about newer remote commits.

A nonzero exit means a source failed or needs review. Compare the printed
commits, check changed descriptions, workflows, resources and license terms,
and update the guide and tests before advancing a pin. Name changes at the
same path are reported as renames. A simultaneous move and rename may appear
as removal and addition. Check the declared name, since it can differ from
the directory. Duplicate plugin copies count once by name, but each published
path is compared. The license column records a human review. Changes to
license files, notices, embedded skill licenses and the fallback README
require review before redistribution.

To add a publisher, review its ownership, update the publisher allowlist and
the source table together, then add a linked provider row. The first table
cell holds the repository link and the exact skill names in backticks.
A dot includes root-level SKILL.md files. A comma separates scan roots. A star matches one plugin directory. Use the
canonical skills tree where available. Keep internal skills and test fixtures
out of the published inventory.

## Scope of the operations guide

The [provider guide](../skills/operating/references/providers.md) selects
skills by task. The second column below lists the remaining paths to check
against the installed version and the project's runbook. It makes no claim
that a project has never published a skill.

| Selected first-party coverage | Use project documentation and Legion checks for |
|---|---|
| AWS, GCP, Cloudflare, Terraform and Docker | Ansible and Kubernetes on RKE2. GKE or AKS guidance requires the matching platform. |
| Kong decK and Konnect | HAProxy, NGINX, kgateway, Pritunl, WireGuard, Cilium and Istio |
| Cloudflare source review and product-specific access checks | Keycloak, LDAP, Vault, External Secrets Operator, Sealed Secrets, Trivy, Falco and gVisor |
| GitLab CI | GitLab administration, Bitbucket, Forgejo, GitHub Actions, Jenkins, Tekton, Argo CD, Argo Rollouts, Argo Workflows, Helm, Kustomize, Nexus, Harbor and Backstage |
| MariaDB and Galera, Valkey, Redis, Aerospike basics, MongoDB, Elasticsearch, ClickHouse, Neo4j and Milvus client operations | PostgreSQL, CloudNativePG, Patroni, PgBouncer, PgDog, MaxScale and server operations beyond the selected skills |
| Temporal worker tuning and the Neo4j Kafka connector | Apache Kafka operations, Strimzi, Apicurio, Debezium, Temporal server administration and SFTP |
| Cloud storage integrations only where the actual provider matches | MinIO, RustFS, Garage, Velero and pgBackRest |
| Elastic, Grafana Stack, VictoriaMetrics, Splunk, Datadog and SigNoz | Resolve ELK, EFK and EVK components locally. Check upstream OpenTelemetry and Prometheus docs outside vendor integrations. Use Quickwit and Coroot docs for their own operations. |

Publisher evidence for non-obvious repository names comes from
[GitLab](https://about.gitlab.com/resources/well-architected/cookbook/skills/gitlab-ci-skill/),
[Datadog](https://docs.datadoghq.com/agentic_onboarding/) and
[Zilliz](https://zilliz.com/blog/introducing-zilliz-cli-and-agent-skills-for-zilliz-cloud).
Datadog scans only the listed monitoring and agent subtrees. The Milvus skill
is published by Zilliz for PyMilvus. Grafana's Prometheus guidance is a
Grafana integration. Neither is attributed to the upstream project itself.
