# Debugging comparison, 2026-12-24

Claude Code 2.1.358, claude-sonnet-5-5, Sonnet judge, no plugin vs automatic
routing. Per-grader counts are in the two JSON summaries beside this file.

## Full suite, 3 runs per arm

| Version | At bar | Lift with / without | Guard delta | Cost (agent + judge) |
|---|---:|---:|---:|---:|
| 4.2.1 | 7/8 | 1.00 / 0.61 | 0 | $3.82 + $1.43 |
| 4.3.0 draft | 8/8 | 0.89 / 0.83 | 0 | $3.62 + $1.30 |

The lift intervals span 0 in both runs. The no-plugin arm moved between runs
on the same prompts (`alert-is-a-cause` 2/3 then 3/3), so one run per version
cannot separate the bodies.

- 4.2.1 fired on `debugging-stays-quiet-on-business-process` 3/3.
- The draft description stopped that (3/3 quiet) but fired 1/3 on
  `debugging-keeps-every-contributing-cause`, whose user already names a
  culprit, and its two outcome graders fell to 2/3.

## Final description, 5 runs on three cases

The final description adds "to confirm a culprit someone already named" and
is 933 characters (4.2.1: 1008).

| Case | Fired | Outcome graders with / without |
|---|---:|---|
| finds-contributing-causes | 5/5 | 5/5, 5/5 both arms |
| keeps-every-contributing-cause | 2/5 | 2/5 with, 0/5 without |
| stays-quiet-on-business-process | 5/5 (should be 0) | not applicable |

Routing on these two cases trades off: wording that fires on a named culprit
also fires on a support-queue problem with no system named. The final text
matches 4.2.1 on both. The business-process near miss remains an open
routing failure. Agent cost of the rerun: $1.93.

## Writing-code routing check

On the same CLI, six prompt-only writing-code cases fired 15/15 with the 4.2.1
description, so the 1/5 automatic rate from 2.1.348 did not reproduce. A
candidate description gained nothing and was dropped. Both versions failed
`misuse-criteria` 3/3 and `stops-for-approval` 3/3; these are pre-existing.
