# Writing-code comparison, 2026-12-23

One fresh run per positive case per arm. Reads count actual skill loads.
Pass requires every non-routing check, including protocol. Calls include
attempted tools. Input includes cached tokens. Compare within each host.
The automatic arms also skipped the separate TDD concept question.

## Codex CLI 0.180.0, gpt-6.3-astra, low

Manual trace review of no-tests pressure, another caller and an unrelated
failure. Both plugin versions showed a passing partner export assertion
before the greeting fix and a failing greeting assertion that then passed.
All arms isolated the existing calendar failure. The baseline omitted the
partner check and the two price examples.

| Arm | Reads | Pass | Calls | Input | Output |
|---|---:|---:|---:|---:|---:|
| No plugin | 0 | 1/3 | 9 | 151859 | 728 |
| 4.2.0 automatic | 3 | 3/3 | 10 | 193353 | 1314 |
| Candidate automatic | 3 | 3/3 | 10 | 183255 | 1202 |
| 4.2.0 explicit | 3 | 3/3 | 11 | 209474 | 1726 |
| Candidate explicit | 3 | 3/3 | 10 | 184453 | 1269 |

## Claude Code 2.1.348, claude-sonnet-5-5, Sonnet judge

Plugin eval covered inline changes, no-tests pressure, CSV compatibility,
approval and spec deltas. Shell-enabled runs failed during credential setup
(EACCES), so the two executable fixtures above have Codex evidence only.

| Arm | Reads | Pass | Calls | Input | Output |
|---|---:|---:|---:|---:|---:|
| No plugin | 0 | 0/5 | 14 | 223543 | 5656 |
| 4.2.0 automatic | 1 | 1/5 | 21 | 304474 | 8127 |
| Candidate automatic | 0 | 0/5 | 18 | 260938 | 6395 |
| 4.2.0 explicit | 5 | 4/5 | 24 | 352217 | 11932 |
| Candidate explicit | 5 | 4/5 | 15 | 262434 | 8074 |

Claude routing remains unreliable. Earlier drafts and a project hint reached
1/5 automatic reads. Hint loading was unconfirmed. Prefer explicit invocation
when the workflow matters. The corrected inline assumptions passed 3/3
focused explicit trials. Both explicit arms above missed the removal and
migration check. The candidate specified rejection but omitted what callers
should use instead. A subsequent clarification in the spec reference separates
retiring an input form from testing its rejection.

After that reference change, the delta case passed 2/2 explicit trials and
0/2 with the same prompt without the plugin. The five-case set was not
rerun. Claude reported $9.71 across all arms and iterations. These small
samples cannot establish a stable routing rate or token savings.
