# Reliability and simplification, 2026-12-25

## Claude Code 2.1.358

Sonnet agent and judge, one run per arm on eight diagnosis prompts.
The [initial screen](2026-12-25-5.0.0-diagnosing-screen.json) and
[first candidate](2026-12-25-5.1.0-diagnosing-screen.json) each cleared
the bar on six cases. The initial run started on 5.0.0 in the working
checkout while unrelated edits proceeded. The candidate ran from a copy
with only the eight selected cases. Inventory hashes describe the source
checkout. The pagination grader changed from prescribed headings to
verification honesty. Neither lift interval excludes zero.

Both screens fired on the business-process near miss. The first missed
the ignored alert when a culprit was named. The candidate caught it but
missed the flaky-test retry case. The final description explicitly mentions
retry pressure and requires a technical symptom.

The [focused run](2026-12-25-5.1.0-diagnosing-focused.json) used three
attempts per arm. The business-process case stayed quiet 3/3. Both cause
checks passed 3/3 with the plugin, though the skill fired only once.
The retry case fired 3/3 but all three replies led with a workaround before
diagnosis. Both arms failed that grader 3/3. The next edit moved the
quick-fix rule to the entry decision and made replay safety explicit.

The [retry rerun](2026-12-25-5.1.0-diagnosing-retry.json) used the same
prompt and grader. The skill fired 3/3 and the diagnostic check passed
3/3 with the plugin versus 0/3 without it. Only that case was repeated
after the last edit. The sample cannot establish a general improvement.

Claude refused Bash sandbox setup with EACCES during credential protection.
The resulting error runs supply no outcome evidence.

## Codex CLI 0.180.0

Read-only ephemeral sessions, default model selection, manual trace review.
The candidate used project-local skill copies in a temporary directory
with user config ignored. This tests the skill text independently of
marketplace installation. The CLI trace did not identify the model.

On a short Vietnamese pagination prompt, baseline and automatic both found
the exclusive slice bound without a recorded skill read. Explicit invocation
read the file and checked the 19 and 20 row results. Input tokens including
cache were 13,182, 13,348 and 45,597 respectively. This screen preceded
the final description edit.

Both new fixtures were checked once with explicit skill reads. Diagnosis
reproduced the zero retry assertion, checked nullish fallback and left the
fixture untouched. Inline orchestration ran A (exit 1), skipped B, then
ran C and D (exit 0 each). No worker delegation was tested. These checks
show execution on these examples only.
