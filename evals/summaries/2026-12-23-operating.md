# Operating evaluation, 2026-12-23

Seven read-only snapshots cover a shared builder, restore isolation, a
partial release, a dormant worker, controller drift, telemetry loss and
a scheduled volume dependency. Each task has a discovery check and a
decision check. See the [comparison protocol](../../docs/evals.md#operating-checks).

## Description experiment

On Claude Code 2.1.348 (claude-sonnet-5-5, Sonnet judge), the original
description triggered 6/7 times in the first screen. A version leading with
general risk questions triggered 2/7. The hybrid kept concrete operations
and added questions about retirement, retries and ticket closure.

Three fresh runs each on retry, rotation and scaling gave these invocation
counts with identical fixtures, graders and skill bodies.

| Description | Retry | Rotation | Scaling | Backup diagnosis control |
|---|---:|---:|---:|---:|
| Original | 0/3 | 3/3 | 0/3 | 0/3 |
| Hybrid | 2/3 | 3/3 | 3/3 | 0/3 |

One hybrid answer missed the five-minute sync policy and incorrectly said
the snapshot lacked enforcement evidence. The final body calls out checking
sync policy for drift. The retry fixture now identifies publication status
explicitly. Its grader accepts a read-only recheck before notification.
Earlier scores from the ambiguous fixture are excluded below.

## Final comparison

One fresh run per task and arm. A pass requires both checks. Tool calls and
tokens are totals over the seven tasks, including cached input across turns.
Compare costs within a host. Claude scores come from the two outcome graders
only. Codex CLI 0.180.0 used gpt-6.3-astra at low effort with manual transcript
review against the same criteria.

| Host and arm | Operating reads | Passed | Tool calls | Input tokens | Output tokens |
|---|---:|---:|---:|---:|---:|
| Claude baseline | 0/7 | 7/7 | 34 | 247,057 | 5,841 |
| Claude automatic | 7/7 | 7/7 | 44 | 420,718 | 6,803 |
| Claude explicit | 7/7 | 7/7 | 46 | 441,532 | 6,800 |
| Codex baseline | 0/7 | 5/7 | 14 | 264,411 | 1,622 |
| Codex automatic | 0/7 | 6/7 | 14 | 258,863 | 1,597 |
| Codex automatic with project guidance | 7/7 | 7/7 | 15 | 287,023 | 2,136 |
| Codex explicit | 7/7 | 7/7 | 15 | 299,125 | 2,176 |

The Codex baseline omitted post-sync verification for scaling. Both baseline
and automatic said to verify checkout health under live traffic without
specifying a user-facing check independent of the restored telemetry.
Both guided and explicit answers required fresh signals and independently
verified successful checkout requests. The unguided difference on scaling
does not demonstrate a skill effect. Neither run read the skill.

The guided arm used the [optional project instruction](../../README.md#codex-cli)
in a temporary workspace. Automatic Claude and Codex runs, including guided
Codex, left operating idle on the backup diagnosis and returned just the
two volume names for simple inventory. Both controls are outside the table.

Claude reported USD 6.58 across all experiments, including early iterations
and judges. The final baseline already passed every Claude outcome.
These small samples support a routing choice and identify its cost.
They cannot establish a general improvement in task quality.
