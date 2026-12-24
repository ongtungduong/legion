# Optional implementation guidance

Use the project’s commands and conventions first. When a specific decision
is still unclear, use the matching row. The last column works on its own.

| Source and installed skills | When useful | Decision |
|---|---|---|
| [Superpowers](https://github.com/obra/superpowers) · `test-driven-development`, `verification-before-completion` | A test passes too early or the final result is ambiguous | Demonstrate the regression on the original behavior in isolation. Check fresh output, failed assertions and exit status before claiming success. |
| [Addy Osmani](https://github.com/addyosmani/agent-skills) · `spec-driven-development`, `incremental-implementation`, `test-driven-development` | A feature spans independently shippable changes | Keep the accepted boundary. Finish one observable path through the affected layers before starting the next. |
| [Matt Pocock](https://github.com/mattpocock/skills) · `tdd`, `implement-spec` | A test couples to a helper or an approved ticket has several outcomes | Exercise the interface a real caller uses. Let the first working example inform the next test. Use the ticket workflow only when explicitly requested. |
| [Agent Rules Books](https://github.com/ciembor/agent-rules-books) · `working-effectively-with-legacy-code`, `refactoring`, `a-philosophy-of-software-design` | A shared dependency is hard to exercise or a new layer is proposed | Characterize an unaffected caller first. Isolate only what blocks observation. Keep an abstraction when it hides complexity from current callers. |

Check the publisher and session name before using a skill. Two sources
publish the same TDD name. On Claude Code invoke the qualified Skill tool
entry. On Codex read the session-listed file. Respect explicit-only skills.
Skip unavailable or conflicting guidance. These links authorize no installs.
