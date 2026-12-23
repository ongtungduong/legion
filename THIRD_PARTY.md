# Third-party notices

Legion adapts material from the projects below. Each is MIT licensed unless
the table says otherwise; their notices are reproduced in full as the license
requires. Content was rewritten
and condensed, not copied wholesale, except where the table says a file was
copied; the table says what came from where.

| Legion file(s) | Adapted from |
|---|---|
| `skills/brainstorming` | superpowers `brainstorming`; addy `spec-driven-development` (spec sections, boundaries) |
| `skills/brainstorming/references/grill-me.md` | mattpocock `grilling` and `grill-me` (design tree, rounds over the frontier, facts looked up rather than asked, non-blocking lookups, confirmation before acting) |
| `skills/planning/references/unattended.md` | mattpocock AFK workflow: the day shift / night shift split (people plan and approve, agents implement unattended) from Matt Pocock's post https://x.com/mattpocockuk/status/2048159313357598989 (read via search summary 2026-11-30), `skills/engineering/to-tickets/SKILL.md` (agent-grabbable tickets with blocking edges, sized to one context) and `sandcastle` `docs/guide/iterations.md` (a loop that ends on a completion signal), read 2026-11-30; rewritten as a plan mode where every mid-run decision is made before approval |
| `skills/planning` | superpowers `writing-plans`; addy `planning-and-task-breakdown` (read-only planning, dependency graph, vertical slices, file-count sizing and split rules, checkpoints every few steps, never overwriting an unfinished plan, tracker as task target, parallelization) and its `shared/definition-of-done.md` (the project's standing bar, read from the repo rather than restated) |
| `evals/plugin/` | addy `evals/plugin` (case layout and grader patterns) |
| `.github/workflows/ci.yml` | addy `.github/workflows/test-plugin-install.yml` (reduced to `npm test` and shellcheck) |
| `skills/writing-code` (formerly `implementing-stdd`) | addy `spec-driven-development` (criteria before work, boundaries, Deferred list, delta specs, keeping the spec alive); addy `test-driven-development` (red-green-refactor, discovering the project's commands, test levels, real over mocks, anti-patterns). Merged and rewritten around the Unchanged and My-call criteria that baseline runs missed. superpowers `test-driven-development` and its `writing-good-tests.md` (name the break, mutation pass, change detectors, stand-in rules, hard-to-test as a design signal), `verification-before-completion` (revert to prove a check, every failure reported), `subagent-driven-development/task-reviewer-prompt.md` (Missing, Extra, Misunderstood). Later: mattpocock `tdd` and its `tests.md` (vertical slices in place of writing every test first, verifying through the caller's interface rather than a side channel); addy `spec-driven-development` (one spec per independently testable capability, ending the turn for spec approval) and `incremental-implementation/references/shared/definition-of-done.md` with superpowers `test-driven-development` (the other merge gates and clean output count in the final run) |
| `skills/writing-code/references/specs.md`, `skills/writing-code/assets/living-spec-template.md`, `skills/writing-code/assets/spec-template.md` (delta sections) | OpenSpec `README.md` and its `spec-driven` schema docs (https://openspec.dev/docs/quickstart, https://openspec.dev/docs/schemas/spec-driven, read 2026-11-30): living specs as the system as built and change deltas against them, `Requirement:` / `Scenario:` with WHEN/THEN, SHALL wording, ADDED/MODIFIED/REMOVED/RENAMED with the full block in MODIFIED and Reason plus Migration in REMOVED, capability names for durable behavior, folding on archive. spec-kit `spec-driven.md`, `templates/spec-template.md`, `templates/commands/analyze.md` and `clarify.md`: the project's standing rules as a constitution whose musts are blockers, behavior-only specs, numbered requirements, the cross-artifact consistency check before building, few high-impact clarification questions with a recommendation. Format only; wording is Legion's own, and the specify / plan / tasks phases stay with `brainstorming` and `planning` |
| `skills/writing-code/references/providers.md` | [Reviewed upstream revisions](upstream/writing-code.sources). Superpowers supplies failure evidence, Addy Osmani supplies spec boundaries and increments, Matt Pocock supplies tests through the caller interface and Agent Rules Books supplies legacy characterization. The guide summarizes these choices locally. |
| `skills/writing-code` (regression checks), `skills/writing-code/references/writing-checks.md` ("A bug fix") | superpowers `test-driven-development` `SKILL.md` @ `22f0b463e7a5`: a bug fix starts from a failing reproduction. For an existing patch, Legion checks the original behavior in isolation |
| `skills/writing-code/references/coding-standards.md` | agent-rules-books `*.mini.md` rule files (A Philosophy of Software Design, Refactoring, Refactoring.Guru, Working Effectively with Legacy Code, Clean Code, Code Complete, Release It!, Designing Data-Intensive Applications, The Pragmatic Programmer, PoEAA) and `docs/COMPATIBILITY.md`: the trigger rules an agent breaks most, condensed and rewritten, with Legion's own defaults where the books pull against each other |
| `skills/debugging` | mattpocock `diagnosing-bugs`; superpowers `systematic-debugging` |
| `skills/debugging/assets/postmortem-template.md` | Google SRE Book, "Example Postmortem" (Appendix D): section structure only, wording Legion's own (the book is CC BY-NC-ND 4.0, so no text is copied) |
| `skills/creating-skills` | Same author: `duongot-skills/skill-creator` (MIT, ongtungduong), `name` renamed to match its directory, then aligned with Legion conventions: folded description, Gotchas, the Claude Code 20,000-byte limit (also a validator warning), and a baseline-first measurement step with `references/measuring.md` |
| Security audit files in `skills/operating`, `tests/scripts/operating/` | Cloudflare `security-audit`: bundled with adaptations. Upstream `SKILL.md` moved to `references/security-audit.md` and restructured for Legion (Delegation with model tiers in place of the agent-neutral platform terms, Gotchas, Output format, default output directory `~/.legion/security-audit/`), the cost-budget section moved to `references/budget.md`, and the full-audit setup and planning sections (setup values, write isolation, coverage and prior runs, run profiles, the budget pointer) to `references/full-audit-setup.md`, the prior-run rules condensed to point at `references/reconnaissance.md`, and the promotion list replaced by a pointer to its identical fenced block in `references/hunting.md`. Reference files renamed to lowercase under `references/` (block identifiers follow: `attack-classes.md#Access control`), `(subagent_type: ...)` renamed `(role: ...)`, validators moved to `scripts/` and the schema to `assets/`, their tests to `tests/scripts/operating/` with paths updated |
| `skills/writing-code/references/trust-boundaries.md`; in the security audit in `skills/operating`: "Advisory and scanner triage" and "Dependency install-time execution" in `references/supply-chain-and-release.md`, the destructive-derived-path and secret-handling lines in `references/attack-classes.md`, the in-memory limiter line in `references/resource-exhaustion-and-availability.md`, Gotcha 12 | addy `security-and-hardening` and its `hardening-patterns.md` and `shared/security-checklist.md`: threat model first with STRIDE and abuse cases, "Ask first" changes, destructive operations on derived paths, SSRF with DNS rebinding, shared-store rate limiting, LLM output handling, names-only secret check and rotate-first, install-script gate, reachability triage of audit findings. Rewritten and condensed: the checklists and code patterns the model already knows were left out, and advisory severity was recast as a ceiling under the audit's evidence bar |
| `skills/orchestrating-subagents` and its `references/`, `assets/` | Anthropic, "Which Claude model should you build with? Fable, Opus, Sonnet, or Haiku" (https://claude.dev/blog/which-claude-model-should-you-build-with/, 2026-11-09, read 2026-11-25): model by task, prices and defaults, effort and verification trade-offs, the escalation order, subagent, lead-and-workers, advisor, and model-switching patterns, Claude Code settings, measuring a setup; summarized in Legion's own words, figures attributed. Anthropic, "Building effective agents" (https://www.anthropic.com/research/building-effective-agents, 2024-12-19, read 2026-11-26): simplest solution first, the workflow patterns and their conditions, poka-yoke tools; Kim et al., "Towards a Science of Scaling Agent Systems" (arXiv 2512.08296) and Cemri et al., "Why Do Multi-Agent LLM Systems Fail?" (arXiv 2503.13657): findings cited with attribution in `references/evidence.md`. superpowers `dispatching-parallel-agents` (independent domains, one message for parallel dispatch, focused self-contained briefs) and `subagent-driven-development` (an explicit model on every dispatch, turn count beating token price, artifacts passed as files, no pasted history, no subagents started by workers, never pre-judging a reviewer, a ledger that survives compaction); addy `doubt-driven-development/references/shared/orchestration-patterns.md` (research isolation, fan-out checklist, depth of one, router and paraphrasing-orchestrator anti-patterns, agent teams for competing hypotheses); mattpocock `implement-spec` (context pointers, shared exploration notes, the task-graph frontier, a worktree per implementer) |
| `scripts/validate-spec.mjs` | Wraps `skills/creating-skills/scripts/validate_skill.py` |
| `scripts/validate.mjs`, `tests/` | superpowers `tests/skill-size`, `tests/skill-layout`; addy `scripts/validate-skills.js` |
| `scripts/trigger-evals.mjs`, `evals/triggers/` | addy `scripts/run-evals.js` (Tier 2 lexical routing) |

The [operations provider guide](skills/operating/references/providers.md)
covers 25 optional first-party collections and the bundled Cloudflare audit.
[Reviewed versions and licenses](upstream/operating.sources) track all 26
sources. The optional skills remain external. Sentry declares Apache-2.0
in its README. The maintenance notes and Sentry debugging checks are
Legion's own wording.

Source revisions used:

- superpowers: https://github.com/obra/superpowers @ `22f0b463e7a5` (2026-11-03, v7.0.2)
- addyosmani/agent-skills: https://github.com/addyosmani/agent-skills @ `301b02b12bff` (2026-11-01); `skills/incremental-implementation/references/shared/definition-of-done.md` @ `e997ac5` (2026-11-23); `skills/doubt-driven-development/references/shared/orchestration-patterns.md` @ `e997ac5` (2026-11-23)
- mattpocock/skills: https://github.com/mattpocock/skills @ `4ae2317ddb22` (2026-10-31); `skills/engineering/implement-spec/SKILL.md` @ `d653911` (2026-11-24)
- cloudflare/security-audit-skill: https://github.com/cloudflare/security-audit-skill @ `c1c8a8c14710` (2026-09-14), with the final ledger and findings fingerprint comparison adapted from `validate-coverage-ledger.cjs` @ `ff8913ca9000`. Legion keeps strict file opening and its own host-specific workflows. The newer standalone CI, delegation and review runners are not bundled.
- Fission-AI/OpenSpec: https://github.com/Fission-AI/OpenSpec @ `bf31e0b5d18a` (2026-11-29)
- github/spec-kit: https://github.com/github/spec-kit @ `f2010547121b` (2026-11-25)
- ciembor/agent-rules-books: https://github.com/ciembor/agent-rules-books @ `893a88a6fce3` (2026-09-10, v0.6)

---

## superpowers

```
MIT License

Copyright (c) 2025 Jesse Vincent

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## addyosmani/agent-skills

```
MIT License

Copyright (c) 2025 Addy Osmani

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## mattpocock/skills

```
MIT License

Copyright (c) 2026 Matt Pocock

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## cloudflare/security-audit-skill

```
MIT License

Copyright (c) 2025-2026 Cloudflare, Inc.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## Fission-AI/OpenSpec

```
MIT License

Copyright (c) 2025 FISSION AI INC

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## github/spec-kit

```
MIT License

Copyright GitHub, Inc.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## ciembor/agent-rules-books

```
MIT License

Copyright (c) 2026 Maciej Ciemborowicz

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

The native Codex manifest and repository-root marketplace layout follow the [Superpowers packaging example](https://github.com/obra/superpowers/tree/main/.codex-plugin).
