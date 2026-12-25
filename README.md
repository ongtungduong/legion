# Legion

A plugin of working skills for Codex and Claude Code, also installable as
plain skills on Antigravity. Legion gives the agent a
method for the kinds of work that go wrong when improvised: deciding what to
do, laying out how to get it done, building it checks first, finding why
something broke, maintaining live systems, and auditing its security. Four skills are general-purpose
and fit any kind of work: `brainstorming`, `planning`,
`creating-skills`, and `orchestrating`. The others serve engineering work: software,
infrastructure, data, and security.

Based on [superpowers](https://github.com/obra/superpowers), with material from
[addyosmani/agent-skills](https://github.com/addyosmani/agent-skills) and
[mattpocock/skills](https://github.com/mattpocock/skills), and the security audit
from [cloudflare/security-audit-skill](https://github.com/cloudflare/security-audit-skill). Origins:
[THIRD_PARTY.md](THIRD_PARTY.md), [docs/architecture.md](docs/architecture.md).

## What it does differently

- **Skills, not a pipeline.** Each skill's description says when it applies;
  skills are used alone or chained only when the work calls for it.
- **Brainstorming in two methods:** compare approaches, then grill the design
  in rounds, for any open-ended topic, through six thinking lenses.
- **Planning, then orchestration.** `planning` breaks a settled goal, in any
  domain, into small concrete tasks: each with what it produces, its inputs,
  what it depends on, what may run beside it, and a checkable done line,
  worked back from the done state with a pre-mortem. For software it reads
  the repo (commands, real paths, deploy style) and keeps every step green
  with staged rollouts. `orchestrating` then decides how those
  tasks run: inline or on subagents, on which tier and effort, in which
  parallel group, with every result verified.
- **Implementation, spec-first and test-first.** `implementing` protects existing
  callers, proves each new behavior with a failing check and builds one slice
  at a time. It loads [specialized guidance](skills/implementing/references/providers.md)
  only when needed. All four external collections are optional.
- **Diagnosis starts from a loop that shows the failure** (a reproduction, or
  an evidence timeline for a system you cannot re-run) before any hypothesis,
  and ends with a control against recurrence.
- **Operations and security reviews.** `operating` checks dependencies and
  verifies changes against live state. Inventory and advice stop when the
  evidence is sufficient. Codex uses a [defensive source review](skills/operating/references/security-review.md).
  Claude Code uses the [Cloudflare workflow](skills/operating/references/security-audit.md)
  for focused guidance or explicit audits.
- **A floor, not a ceiling.** Subagent dispatches name a tier (`cheap`,
  `standard`, `session`, `top`) that never resolves below your session's model
  for work you rely on; every hard rule states its reason.
- **A Claude Code guard hook** asks before a tool touches `.env`, keys, or certificates or
  scans `dist` or `build` broadly, and blocks whole-folder scans of
  `node_modules`. A convenience, not a security boundary; start Claude Code with
  `LEGION_GUARD=off` to disable it.
- **Measured, and honest about it.** Trigger evals run in CI; behavioral evals
  (`claude plugin eval`) and what they do not show are described in
  [docs/evals.md](docs/evals.md).

## Installation

### Codex CLI

Add the Legion marketplace and install the native plugin. Start a fresh Codex session.

```bash
codex plugin marketplace add ongtungduong/legion
codex plugin add legion@legion-codex
codex plugin list --marketplace legion-codex --json
```

The installed entry should show `legion@legion-codex` enabled. Invoke a skill with
`$legion:brainstorming`. To try a local checkout, pass its absolute path to
the marketplace add command. No Claude installation or import is required.

```bash
codex plugin marketplace upgrade legion-codex   # refresh the Git marketplace
codex plugin add legion@legion-codex            # install the refreshed version
codex plugin remove legion@legion-codex         # uninstall the native plugin
```

Start a fresh session after changing the installed version. The guard hook and
full audit pipeline are specific to Claude Code. On Codex, the audit skill
reviews source evidence, proposes fixes and flags findings awaiting verification.

For an explicit maintenance review, use `$legion:operating`. If Codex
regularly skips checks in a project, this optional line in that project's
`AGENTS.md` can help it choose the skill.

> For maintenance decisions that depend on hidden consumers, controller drift or recovery evidence, consult legion:operating. Answer simple lookups directly.

#### Switching from a Claude import

Install the native plugin first. In your Codex config, find the existing
entry for the imported Legion copy and set its `enabled` value to `false`.
For example, an older install uses this entry:

```toml
[plugins."legion@legion-dev"]
enabled = false
```

Use the marketplace ID of your imported copy if it differs. Restart Codex
and check `codex plugin list --json`: the native entry should be enabled
and the imported one disabled. Other imports can stay enabled. To revert,
remove the native plugin and re-enable the imported entry.

### Claude Code

```
/plugin marketplace add ongtungduong/legion
/plugin install legion@legion-claude
```

Or from a shell: `claude plugin marketplace add ongtungduong/legion`, then
`claude plugin install legion@legion-claude`. Start a new session (or `/clear`):
the skills appear as `legion:<name>`.

```bash
claude plugin marketplace update legion-claude   # fetch the latest commit
claude plugin update legion@legion-claude        # install it, then restart
claude plugin uninstall legion@legion-claude
claude --plugin-dir /path/to/legion           # try a local checkout
```

A new copy is installed only when `version` in `plugin.json` changes, so every
release bumps it. If superpowers is enabled, disable it
(`claude plugin disable superpowers@claude-plugins-official`): both share
skill names.

### Antigravity (App and CLI)

Antigravity has no Legion plugin; install the skills with
[`npx skills`](https://github.com/vercel-labs/skills) into
`~/.gemini/config/skills/`, which both the App and the CLI read:

```bash
npx skills add ongtungduong/legion -g -a antigravity --skill '*' -y
npx skills update -g -y                                  # fetch the latest skills
npx skills remove -g -a antigravity --skill '*' -y       # uninstall
```

Start a new conversation (in the CLI, `/skills reload`). The skills appear
without the `legion:` prefix, so invoke one as `/brainstorming`.

- Keep `-g` and `-a antigravity`. Without `-a`, the CLI may also select Claude
  Code or Codex and load every skill twice beside the plugin; without `-g`, it
  writes `.agents/skills/` in the project, which Codex reads too.
- The guard hook is specific to Claude Code.

**Codex users: do not add other agents with `npx skills`.** Some of them,
OpenCode included, install into `~/.agents/skills/`, which Codex also reads,
so every skill loads twice beside the `legion:` plugin skills. Point those agents at the Antigravity copy instead, if they can read
an extra skills folder; other agents are untested.

### OpenCode

Install for Antigravity as above, then add its skills folder to
`~/.config/opencode/opencode.json`:

```json
{ "skills": ["~/.gemini/config/skills"] }
```

One copy serves both hosts, and `npx skills update -g -y` updates it. If
OpenCode does not expand `~`, use the absolute path. Untested on a live
OpenCode install.

**Upgrading from 4.x** — Update explicit skill calls and saved prompts.
There are no aliases for the old names.

| Before | Now |
|---|---|
| `debugging` | `legion:diagnosing` |
| `writing-code` | `legion:implementing` |
| `orchestrating-subagents` | `legion:orchestrating` |

**Upgrading from 2.x:** 3.0.0 removes `finding-skills` and the SessionStart hook;
the subagent tier table now lives in `orchestrating`.

**Upgrading from 0.x:** 1.0.0 renames `using-legion` to `finding-skills`,
`writing-plans` to `planning`, and `systematic-debugging` to `debugging`, and
removes `executing-plans`, `code-review`, and `principles`. See
[CHANGELOG.md](CHANGELOG.md).

## Documents

| Document | Location |
|---|---|
| Design doc | `.legion/specs/YYYY-MM-DD-<topic>-design.md` |
| Plan | `.legion/plans/YYYY-MM-DD-<topic>.md` |
| Spec (one change) | `.legion/specs/YYYY-MM-DD-<topic>-spec.md` |
| Living spec (one capability, as built) | `.legion/specs/<capability>/spec.md` |

In your repo `specs/` and `plans/` are committed and the rest of `.legion/` is
gitignored. Legion's own repo ignores all of it.

## Skills

| Skill | Purpose | Use for |
|---|---|---|
| `brainstorming` | General-purpose | Any open-ended topic: intent, approaches, grill-me driven by thinking lenses, design doc |
| `planning` | General-purpose | A settled goal to small concrete tasks in dependency order, each with inputs, dependencies, and a done check, worked back from the done state, pre-mortem; for software, read from the repo with each step green and staged rollouts |
| `creating-skills` | General-purpose | Creating and validating skills against agentskills.io |
| `orchestrating` | General-purpose | Run dependent or independent tasks inline or with subagents, verify each result and check the combined outcome |
| `diagnosing` | Engineering | Prove why a system failed, identify contributing causes and recommend controls against recurrence |
| `implementing` | Engineering | Build and test changes to code, configuration, infrastructure definitions and data transformations |
| `operating` | Engineering | Inspect and maintain systems, verify live changes, review security and triage risk with optional [first-party skills](skills/operating/references/providers.md) |

For a migration, use `implementing` to write it, `operating` to apply it
and verify the target, and `diagnosing` to investigate an unexpected failure.
Use only the steps the request needs.

## Development

The [source registries](upstream/README.md) track optional upstream guidance.
Run `npm run check:upstream` for `operating` or add `-- implementing` or
`-- diagnosing` for the other engineering skills. These network checks run
separately from the offline tests.

```bash
npm test                 # validate + validate:spec + trigger evals + hook, script, and shellcheck tests
npm run validate         # repo structure: links, README, manifests, versions
npm run validate:spec    # skills against agentskills.io (needs python3)
npm run evals:triggers   # vocabulary routing (TF-IDF)
npm run evals:inventory  # suite counts and source fingerprints
npm run bench:guard      # local Bash hook latency
claude plugin validate . --strict
claude plugin eval . --no-publish --model sonnet --case diagnosing-fires-on-what-broke  # paid smoke test
```

Contributor rules: [AGENTS.md](AGENTS.md). Open work: [docs/roadmap.md](docs/roadmap.md).

## License

MIT. See [LICENSE](LICENSE) and [THIRD_PARTY.md](THIRD_PARTY.md).
