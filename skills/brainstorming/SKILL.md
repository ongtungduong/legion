---
name: brainstorming
description: >-
  Draws out what the user wants and why on any open-ended topic, generates a
  wide field of options before narrowing to the two or three worth comparing,
  grills open decisions in rounds of questions drawn from thinking lenses, and gets a design doc or decision record
  approved before anything is built. Use whenever the direction of a piece of work is not settled,
  in any domain: something new to build or change (a product, a
  feature, a flow), a strategy, a system, a process, a decision, even when phrased only as "help me think
  this through", "help me shape Y", "brainstorm options for", or "not sure of
  the details yet", or when the user already explained what and why and only
  wants options, approaches, or a recommendation ("what are my options",
  "which would you pick"); also when asked to "grill me", poke holes in or stress-test a
  plan, decision, or idea, or think it through from first principles, by
  inversion, with six thinking hats, systems or second-order thinking, or an
  impact/effort matrix.
license: MIT
metadata:
  author: ongtungduong
---

# Brainstorming

Find out what the user wants and why, then run two methods: a **comparison of
approaches**, generated wide and then narrowed, to choose one, and
**grill-me**, an interview driven by the thinking lenses, to settle every
decision the chosen approach leaves open. The
result is a design doc the user approves, or a decision record when nothing
is to be built.
Your belief about what they want is
usually thinner than it feels; once you know the why, you make the hundred
unstated decisions the way they would.

## Thinking lenses

Use a lens when it changes a question, decision or risk. Read
[references/lenses.md](references/lenses.md) for a requested lens or a
choice that needs deeper analysis.

## Workflow

1. **Pick the entry.** If the user only wants an existing plan, decision, or
   idea stress-tested ("grill me on this"), run the grill-me procedure in
   [references/grill-me.md](references/grill-me.md) on it and stop at the
   confirmed playback; a design doc follows only if something is to be built
   or produced. Otherwise continue with step 2.
2. **Decide whether this applies.** If everything that matters is in the
   request ("rename the flag to `--dry-run`"), skip this skill: do it and say
   what you did. Skip questions the user has already answered.
3. **Read before asking.** Read whatever already exists for the topic: what
   the user pointed at, documents, data, prior decisions, the current process
   or system, code if there is any, and any glossary or decision records in that area,
   until you can explain how things work today. What you read is fact for the
   comparison. Never ask what the material already answers or reopen what the
   user already decided.
4. **Draw out intent.** Ask about the most important missing fact first.
   Until the purpose is clear, use open questions to avoid steering the answer.
   Group related decisions when the user can answer them together.
5. **Check your reading.** Distinguish inferred defaults from user decisions.
   Confirm consequential uncertainty. For advice with enough context,
   compare options in step 7 and answer directly with the decision record
   from step 9. Stop there unless the user wants to build.

6. **Size the work and cut the scope.** Say the size; it sets the
   depth of steps 7 and 8 (table below). Then cut the scope by impact vs.
   effort: propose the first slice, and the rest as non-goals or later steps;
   the user decides. Several independent projects: agree an
   order and brainstorm one at a time. If it grows mid-task, step up a size.
7. **Choose the approach.** Compare credible alternatives, including reuse
   or doing nothing where viable. For costly decisions, widen the search
   before narrowing it. Recommend one based on benefit, cost, failure modes
   and downstream effects. Name the fact that would flip your choice.
   If only one approach is sensible, say why the others fail. When the user
   asks for the Six Thinking Hats, or a project's choice is hard to reverse,
   run the Six thinking hats procedure in
   [references/lenses.md](references/lenses.md) instead.
8. **Grill the design.** Once the user picks an approach, read
   [references/grill-me.md](references/grill-me.md) and resolve the remaining
   design tree in rounds of lens questions until the frontier is empty and
   every section of the design doc can be filled without a guess about what
   the user wants: the spec must be complete enough that planning and
   building it need no further question to the user. Switch to it earlier, at
   any step, when three or more decisions are open at once.
9. **Write the design doc.** Copy [assets/design-doc-template.md](assets/design-doc-template.md)
   to `.legion/specs/YYYY-MM-DD-<topic>-design.md` (unless the user or the
   project prefers another place) and fill it, including the approach
   comparison and the decisions settled in grill-me. When the result is a decision
   rather than something to build or produce (a choice between options, a
   strategy call, a yes or no), write a **decision record** in the reply
   instead: the decision, the options weighed, the deciding points, "Wrong
   if", every default you chose, and the next step. Save it as a file only
   if the user wants it on record.
10. **Builder check (projects only).** Re-read the doc as the person who must
    plan and carry out the work from it, or dispatch a fresh, read-only
    subagent on tier `standard` when delegation is available. For delegated
    work here, use `general-purpose` on Claude Code or disable history
    inheritance on Codex. Answer what the
    conversation already settled, and settle minor gaps yourself, marked as
    your calls. A real decision found here is one the grill missed: put it to
    the user as one more grill-me round, update the doc, and re-check, until
    the builder has nothing left to ask.
11. **Get approval, then** offer the next step. For multi-step work, offer
    to turn the approved design into a plan. When the user accepts, load
    `legion:planning` with the design as input. On Claude Code, call the
    Skill tool with `legion:planning`. On Codex, read its installed
    `SKILL.md` at the location the session lists and follow it. For a single
    action, do it or hand it back as the user prefers.

| Size | Design doc | Approaches | Grill-me |
|---|---|---|---|
| Decision only | None: a decision record in the reply | full trade-offs for the two or three kept | Until the deciding points are settled |
| Small change | Short: a line or two per section | one line of trade-offs per approach kept | Until the spec check passes; often no round, since stated defaults cover what does not change the outcome |
| Project | Full | full trade-offs for each approach kept | Rounds until the frontier is empty |

## The approval gate

Nothing gets built or produced until the user approves the design doc, short
or full, or confirms the decision record. That includes code, deliverables, rollouts, and documents that build
on the direction; reading and exploring are fine. The reason: work built on a
misread intent is the most expensive mistake to undo, and once something
exists the conversation anchors on it.

A request for speed alone leaves consequential choices open. Surface the
choice with a recommendation and ask once. If the user explicitly delegates
the decision or waives review, state the default and proceed within scope.
An agreed throwaway draft or spike can also proceed.

## Gotchas

- "Sounds good" to an idea is not approval of a doc the user has not seen.
- A spec that leaves the planner or builder a question for the user is not
  finished: the question costs more after approval, when work is already
  built on the guess. Ask it now, or state your default so the user can
  reject it.
- Briefs handed over by users are usually incomplete; confirm before building
  on one.
- Offering a menu before you know the why steers the user toward your guesses.
- A default you chose silently is one the user could not reject. Say each one.
- Question what the request assumes, not what is already true: existing
  systems, data, commitments, and contracts are facts, and reusing them is
  often the best answer.
- A scope cut the user did not agree to is a silently dropped requirement.
  Propose it; keep the scope until they say yes. The same holds for a grill-me
  decision you defaulted: it goes in the playback.
- A draft or spike that works is still throwaway. Keeping it is a new request
  that comes back through this skill.
- Neighbouring items the user mentions as context (the other commands, pages,
  or teams that have the same gap) are not scope. Recommend for the thing
  asked, name the rest in one line as a follow-up, and widen only if the user
  says so: a wider change is one they did not ask to review.
- A small change gets a short reply: the recommendation, one line per
  alternative kept, the flip condition. Skip code, a system map, and
  options the stated facts already rule out.
- Process choices (where files go, what to read, how to show something) are
  yours. Decide and say so; do not ask.
