# Product-specific evidence

Start with the project's own runbook, dashboards and logs. Use this table
only when a product-specific detail decides the next probe: how to query its
signals, where its first sign shows, or why its evidence can mislead. Match the
product, edition and version to an available first-party skill. Verify its
publisher and session name. On Claude Code use the Skill tool; on Codex read
the session-listed file. Links identify publishers and grant no install
permission. If a skill is absent, stale or inaccessible, use local CLI help or
versioned official docs, and keep the probe read-only.

The last column works on its own: it says what to confirm before a signal from
that product carries weight in a hypothesis. Quote only the lines with the
signal; keep tokens, request bodies and personal data out of the report.

| First-party skills | Evidence they read | Before trusting the evidence |
|---|---|---|
| [Sentry](https://github.com/getsentry/sentry-agent-skills) · `sentry-fix-issues` | Error events, stack frames, releases | Match project, environment, release and source revision before trusting a frame. Check event ingestion and traffic before reading an empty issue feed as recovery. |
| [Grafana](https://github.com/grafana/skills) · `promql`, `loki`, `tempo`, `prometheus-cardinality-troubleshooter` | Metrics, logs, traces | Check data source UID, scrape or ingestion freshness and the query's time range and step. A gap in a series can be a dropped scrape, not a quiet system. |
| [Elastic](https://github.com/elastic/agent-skills) · `observability-sre-triage`, `observability-k8s-investigation`, `elasticsearch-esql`, `elasticsearch-cluster-health` | Logs, APM, cluster state | Query through the alias the application writes to. Compare event time with ingest time before building a timeline. |
| [Datadog](https://github.com/datadog-labs/agent-skills) · `dd-logs`, `dd-apm` | Logs, traces, service maps | Confirm site, environment and service tags. Check sampling and exclusion filters before treating a missing span or log as absence. |
| [SigNoz](https://github.com/SigNoz/agent-skills) · `signoz-investigating-alerts` | Alerts, traces, logs | Check collector destination and resource attributes. Re-evaluate the alert query on fresh data before trusting a stale firing state. |
| [VictoriaMetrics](https://github.com/VictoriaMetrics/skills) · `victoriametrics-query`, `victorialogs-query`, `victoriatraces-query` | Metrics, logs, traces | Resolve the tenant and signal backend. Compare a known-good time range with the same query. |
| [Splunk](https://github.com/splunk/splunk-agent-skills) · `forwarder-and-data-ingest-doctor` | Forwarded events | Compare event time with indexing time and confirm a recent event reaches the search tier before reading a silence. |
| [FluxCD](https://github.com/fluxcd/agent-skills) · `gitops-cluster-debug` | Reconciliation status | Trace the owning source and the revision actually applied; the repository head may not be what runs. |
| [Microsoft Azure](https://github.com/microsoft/azure-skills) · `aks-troubleshooting`, `azure-diagnostics` | AKS and Azure resource state | Confirm tenant, subscription, resource group and cluster before reading a resource's state. |
| [Google Cloud](https://github.com/google/skills) · `gke-capacity-triage`, `gke-storage-troubleshooting` | GKE scheduling and storage | For GKE only. Separate unschedulable demand from exhausted quota before blaming the workload. |
| [GitLab](https://gitlab.com/gitlab-org/ci-cd/gitlab-ci-skill) · `gitlab-ci-skill` | Pipeline configuration and jobs | Resolve included configuration at the failing pipeline's commit and the runner that took the job, not at the current branch head. |
| [Cloudflare](https://github.com/cloudflare/skills) · `workers-profiling` | Worker CPU and latency | Verify account, zone, route and environment. Profile the deployed version on a fixed request. |
| [Kong](https://github.com/Kong/ai-marketplace) · `konnect-gateway-triage` | Gateway routes and upstreams | Identify the control plane and workspace. Confirm which route matched before blaming the upstream. |
| [MongoDB](https://github.com/mongodb/agent-skills) · `mongodb-query-optimizer` | Query plans, slow queries | Identify Atlas project or self-managed cluster. Read the plan on representative data, not a near-empty development copy. |
| [MariaDB](https://github.com/MariaDB/skills) · `mariadb-query-optimization` | Query plans | Identify writer, replica and version. Run the plan where the slow query actually runs. |
| [Neo4j](https://github.com/neo4j/agent-skills) · `neo4j-query-tuning-skill` | Cypher query plans | Distinguish Aura from self-managed. Profile with the real parameters and check constraints and indexes on that database. |
| [Temporal](https://github.com/temporalio/skill-temporal-workertuning) · `temporal-workertuning` | Worker slots, task queue backlog | Compare schedule-to-start latency and slot use per task queue before blaming the workflow code. |
