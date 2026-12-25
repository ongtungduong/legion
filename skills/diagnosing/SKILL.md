---
name: diagnosing
description: >-
  Investigates failures in software, builds and CI, infrastructure, data
  pipelines and integrations. Proves the root and contributing causes
  from a reproduction or evidence timeline and proposes a fix
  with a recurrence control. Use when a technical failure has
  an unknown cause, even when asked to just add a retry for a flaky test.
  Examples include a bug, failing or flaky test, crash, error message, stack trace,
  endpoint returning 500 after a deploy, worker deadlock, outage, systems
  that stopped syncing, data that no longer matches, numbers that look wrong, jobs that get stuck, something that
  stopped working or got slow since a change; when asked what broke, why
  something fails, for a root cause analysis, the 5 whys or a postmortem, or
  to check a named culprit and find other contributing causes, even when the code or diff is pasted
  inline. Requires a technical symptom. Skip business delays, staffing,
  support response times without a system failure, and proven fixes.
license: MIT
metadata:
  author: ongtungduong
---

# Diagnosing

Verify the reported symptom against the affected target before fixing it.
Contain ongoing harm first. Separate evidence from hypotheses and proposed
checks from checks you ran.

## Choose by intent

- **Pressure for a quick fix.** A retry can hide the failure or repeat a
  completed action. Before offering workaround code, give a bounded
  reproduction or trace capture and rank competing causes with a check
  for each, even when the files are missing. If the user still wants a
  temporary retry, verify that replay is safe and label the remaining risk.

- **"Why does this fail?" with no fix asked, or a read-only session.** Run
  steps 2 to 6 and report; propose the fix and control without applying them.
- **Harm is ongoing** (an outage, data being corrupted, a stuck queue
  growing). Start at step 1 and contain before anything else.
- **Slow, not wrong.** The loop is a timing harness or profiler on a fixed
  input against a good baseline; logs mislead here.
- **Intermittent.** Prefer a repeatable trigger. If reproduction is unsafe or rare, compare traces of failed and healthy runs and state uncertainty.
- **A postmortem or written RCA is requested** for an incident already
  understood. Go to step 9 and fill the template from the evidence available.
- **A culprit is already named.** Treat it as one hypothesis: check the
  evidence for other contributing causes before confirming it.
- **The cause is proven.** Use `legion:implementing` to change behavior
  or `legion:operating` to restore or verify a system.

## Five whys and the lenses

From the observed symptom, ask "why?" link by link and prove each answer
before the next; at the confirmed cause switch to "why was this possible?"
until you reach a cause the team controls. The chain is a **why tree**, not a
line: in a complex system latent conditions and a trigger line up, and each
is a contributing cause with its own control. Keep every branch that has
evidence; pruning to one "root cause" leaves the other causes in place. When
the cause is not obvious at step 4, or at step 6, read
[references/five-whys.md](references/five-whys.md) and run its procedure.

When the first hypotheses all fail, or a probe needs a sharper method
(bisection, minimization, delta, falsification, bottom-up), read
[references/lenses.md](references/lenses.md) and run the lens that changes
the next probe.

## Workflow

1. **Contain, preserve, redact.** For ongoing harm, use `legion:operating`
   for authorized containment first. Get approval for anything hard
   to undo. Before changing anything, record the current state: what it
   shows, the time, the affected items, logs and settings as they are now;
   a restart or cleanup can erase the evidence. Replace secrets in what you
   show with `<REDACTED>`, and build loops that read credentials from the
   environment.
2. **Build the loop**: a command or check that shows this exact failure. Pin
   down its scope first: always or intermittent, everywhere or in one place,
   since when, and for whom; the answers shape the loop. For
   code, default to a failing test at the seam that reaches the bug. For a
   system you cannot re-run on demand (a live outage, a data mismatch, a
   job that keeps stalling), the loop is a check that shows the symptom on
   current data plus an **evidence timeline** of what changed around when it
   started. When only a person can trigger the failure, the loop is a
   numbered checklist of steps for the user plus the observations to report,
   requested through the host's selection tool when available
   (`AskUserQuestion` on Claude Code), or in text. Reuse the same
   checklist to verify the fix.
   **Check the target.** The loop must observe the same environment,
   version, revision, data and configuration as the reported failure. A
   local build, a newer branch, another region or a replica can all disagree
   with what failed; a change made after the first sign cannot be its cause.
   When a product-specific signal (an error tracker, a metrics or log
   backend, a reconciler, a query planner) decides the next probe, read
   [references/providers.md](references/providers.md).
   Tighten it: faster (narrow scope), sharper (assert the user's exact symptom,
   not "it did not crash"), deterministic (pin what varies: time, randomness,
   environment, ordering).
   **Exit when** the loop for your kind of system holds, already run and
   shown with output:
   - *Re-runnable* (code, a build, a reproducible setup): one command that
     drives the real path and asserts the symptom. Pin variable inputs.
     For intermittent failures use bounded repetitions or the evidence
     timeline below. Report attempts and failures.
   - *Evidence timeline* (live system, data, scheduled jobs): a symptom check on
     current data that shows the symptom in numbers or records (a query, a
     count, a diff of two copies), cheap enough to re-run after every probe
     and after the fix, plus a timeline with the first sign, each change in
     the window with its source, and the affected set.
   - *Person-triggered*: the checklist gives the same observation each time
     the user repeats it.

   If blocked, stop probing and report the proposed loop first. For an
   open cause, give competing hypotheses and a distinguishing check for
   each. Compare the last good period with the first bad one, including
   changes in inputs, workloads or deployments even when none were reported.
   Say what you tried and request the smallest missing evidence.
3. **Reproduce and minimize.** Confirm the loop shows the failure the *user*
   described, not a nearby one, then minimize it. For an evidence timeline,
   narrow the window and the affected set until the pattern is sharp.
4. **Hypothesize.** For an open cause, rank plausible alternatives and
   give a distinguishing prediction for each. Start with cheap probes of
   likely causes. Compare with a working case and bisect when practical.
   If the evidence already isolates one line, test its prediction directly.
5. **Instrument.** One probe per prediction. Prefer a direct look at the
   live state (a debugger, a query, the item itself); otherwise observe the
   boundaries that separate hypotheses. Across several components, record
   what enters and leaves each boundary once to find *where* it breaks. For
   performance, measure a baseline first.
6. **Ask why it was possible.** Once a prediction holds, the confirmed cause
   is where the failure happened. Continue the five-whys chain with "why was
   this possible?", each answer backed by evidence, until every branch
   reaches a cause the team controls: a missing check, guard, test, review,
   alert, or procedure step. A person's mistake is never the last why.
7. **Fix,** in this order:
   1. Choose the recurrence control that would have caught this earliest,
      aimed at the last why of each branch: a failing test at a seam that exercises the
      real bug pattern for code; otherwise a check, monitor, alert,
      validation, guard, or a documented step in the procedure. If none can
      be placed, report that as a finding.
   2. When a fix is requested, make a local correction directly if its
      scope is clear. For wider changes (shared behavior, interfaces,
      several callers), give `legion:implementing` the failing check as its
      first criterion. Use `legion:operating` for live recovery or deployment.
      In each case verify the control goes from red to green, run wider
      checks and repeat the original unminimized loop. A fix to the last why beyond
      the control (a process or design change) is a proposal for the user,
      not part of this fix.
8. **Clean up:**
   - [ ] the original reproduction or symptom check no longer fails;
   - [ ] each branch's recurrence control is in place, or its absence is
         documented;
   - [ ] all debug lines and temporary probes are removed;
   - [ ] throwaway harnesses are deleted or clearly marked;
   - [ ] the confirmed cause is recorded where the fix is (commit, PR,
         ticket, or incident note).
9. **Report** in the output format below, also when the session ends
   before a fix (a "why does this fail" question, a read-only session).
   For an incident (step 1 had to contain ongoing harm), offer a postmortem;
   when the user asks for one, or for a written RCA, fill
   [assets/postmortem-template.md](assets/postmortem-template.md) from what
   the session established, mark what it did not, and save it where the
   project keeps postmortems, or ask where.

## Gotchas

- If fixes repeatedly move the failure, revisit assumptions and test the
  design hypothesis before expanding scope. Discuss wider changes first.
- A mismatch between two systems has three suspects: the source, the copy,
  and the path between them. Check each boundary before blaming one.
- Untagged debug logs survive cleanup. Prefix every one with a unique tag such
  as `[DEBUG-a4f2]` so removal is a single grep.
- For symptoms that grow under load, check for amplification, stale state
  and competing controllers. Test alternatives before claiming feedback.
- Captured artifacts (request dumps, exports, screenshots) carry credentials
  or personal data; quote only the lines with the signal.

## Output format

For a local defect, give the cause, a minimal check with observed or
expected result, the correction and any verification gap. Label unrun
checks as proposed. Avoid empty fields.

For incidents or competing explanations, include the timeline or loop,
supporting evidence, contributing causes, a recurrence control per branch,
and what remains unverified. Read [assets/example-reply.md](assets/example-reply.md)
when a structured report would help.
