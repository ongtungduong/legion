# Observability and incident handoff

For alert changes, evaluate the query at the rule's actual time range and
step. Inspect label grouping, missing-data behavior and notification routing.
Replay a known breach and a healthy window using a preview where available.
Check for unintended fan-out before enabling a route. Keep silences scoped
and time-limited, with an owner and a way to confirm alerts resume.

For missing signals, trace one recent authorized event from producer to
collector, storage, query and rule. Check timestamps, dropped samples,
sampling and filters at each boundary. A rule can evaluate successfully on
stale data. For cardinality changes compare active series and retained
diagnostic dimensions before and after.

For a handoff, include the affected customer action, impact window and time
zone, confirmed facts, mitigation, residual risk and next decision. Name the
owner and next check only when known. Draft the handoff locally unless asked
to send it. A quiet dashboard after a change needs independent evidence of
traffic, telemetry freshness and successful user requests.

Resolve the actual collector, storage and query path from
configuration. Stack abbreviations vary. With [OpenTelemetry](https://opentelemetry.io/docs/collector/troubleshooting/)
check receiver input, processing drops, exporter failures and queue growth
per signal. Verify the same time window, tenant and labels at the backend.
For Quickwit check index and source freshness. For Coroot check service
identity and the source of the health signal. Keep Grafana's Prometheus
guidance scoped to matching query and integration behavior.
