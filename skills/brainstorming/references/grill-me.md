# Grill me

Interview the user relentlessly until you share one understanding of the plan,
decision, or design, with nothing left silently assumed. Model the topic as a
**design tree**: every decision branches into the decisions that hang off it.
The six thinking lenses generate the questions: each node of the tree exists
because a lens question turned up a decision whose answer could change the
outcome. Each question is a selection with your recommendation first, so the
user settles it with one pick instead of typing an answer.

## Lens questions

Run every lens over the plan and over each node you add. A lens question
becomes a node only when its answer could change the plan; otherwise drop it
silently.

| Lens | Question it puts to each node | What it adds to the tree |
|---|---|---|
| First principles | What is the goal without solution words? What forces this "given"? | The goal and deciding criteria; one node per unforced assumption: keep it, drop it, or name what forces it |
| Inversion | How would this fail fastest? What would make the recommendation wrong? | A prevention node per failure the plan walks into; the "Wrong if" of every option |
| Six hats | White: what is known vs. assumed? Red: how does it sit with you? Black: what breaks? Yellow: what does it buy? Green: is there an option nobody named? | White becomes a lookup, not a question. Red is a one-line gut check only the user can give. Black, Yellow, and Green shape the options of a node, or add a new option to it |
| Systems | Who and what else does this touch, and who must change for it to hold? | Nodes for stakeholders, handoffs, data, and dependencies, and for loops that amplify |
| Second-order | And then what, in a week, in six months? | Child nodes for the effects a choice sets off, until the chain stops changing the choice |
| Impact vs. effort | Is this worth it at all? What is the smallest slice that delivers most of it? | Cut nodes (drop, defer, split); the order of the frontier |

## Procedure

1. **Collect facts yourself.** Finding facts is your job; the decisions are
   the user's. Never ask what you can look up (White-hat questions are
   lookups). When delegation is available, dispatch a fresh, read-only
   subagent on tier `cheap` for slow lookups (`general-purpose` on Claude
   Code, history inheritance off on Codex). Ask independent questions
   while it works. If working alone, do the lookup yourself.
2. **Build the tree by running the lenses** (table above) over the plan, then
   over each node you add. Record the lens that raised each node; it frames
   the question.
3. **Compute the frontier:** every open decision whose prerequisites are
   settled. Order it by leverage, with the impact vs. effort cut: first what
   closes the most branches or is hardest to reverse. A decision whose answer
   would not change the outcome gets your default instead of a question.
4. **Turn each frontier decision into 2-4 options**, each a real choice with
   what it trades off (Yellow and Black), plus any option Green turned up. A
   decision you cannot name options for is not ready: look up what is
   missing, or split it.
5. **Ask the round as one selection call**, in the format below. Use the
   active host's selection tool when available (`AskUserQuestion` on Claude
   Code). Fit the highest-leverage decisions within the tool's question and
   option limits and carry the rest. Before the call, state in one line any
   decisions you defaulted, so the user can reject them.
6. **Read the picks, then recompute the frontier.** Run the lenses over each
   settled answer: a pick often raises a systems or second-order child. An
   "Other" answer is a new fact: re-check the decisions it touches. A
   question that depends on one still open belongs to a later round.
7. **Use the project's vocabulary.** Phrase questions in the terms of its
   glossary, if one exists. When a term the design depends on is fuzzy or
   contested (one word for two concepts, two words for one), settle it in a
   round: recommend one term, with a concrete scenario that forces the
   boundary.
8. **Check the frontier against the spec, not only the tree.** An empty
   frontier only means the tree you built is settled; the tree can miss
   nodes. When something is to be built or produced, walk every section of
   the design doc template, `assets/design-doc-template.md` (for a
   decision, every field of the decision record) and ask: can I fill this
   from what the user said or confirmed, from facts I looked up, or from a
   default I stated? Any part that would need a guess about what the user
   wants becomes a node, raised by the lens that names it (an unchecked
   success criterion is Inversion, a party nobody asked is Systems, an
   unbounded scope is Impact vs. effort), and goes into the next round.
   The test: a planner reading only the spec could break it into tasks and
   finish them without asking the user anything.
9. **Finish when the frontier is empty and the spec check passes.** First
   invert the settled tree as a whole: how would the settled design fail
   fastest? A failure no answer prevents becomes one more round. Then play
   the tree back in a short summary: the goal, each decision with its lens
   and "Wrong if", every default and assumption so it can be rejected. Do
   not act on it until the user confirms it (a selection: confirm, or change
   something). When a design doc follows, write the doc from the playback
   and ask for one approval of both: a confirm of the tree followed at once
   by an approval of the doc asks the user the same thing twice.

## Output format

One question per open decision in the selection call, written in the
language of the conversation (question, header, and options), not in the
language of this skill:

- **question**: self-contained, since the dialog may hide earlier text. Open
  with the lens that raised it ("Inversion: ...", "Systems: ..."), then the
  decision, the context it needs, and what it sets off downstream. Word it so
  that picking the recommended option accepts it.
- **header**: a 1-3 word label of 12 characters or fewer.
- **options**: your recommendation first, its label ending in
  "(Recommended)"; its description gives the reason and "Wrong if: <the fact
  that would flip it>". Every other option's description says what it trades
  off. A yes/no decision is two options. Do not add your own "Other".
- **multiSelect**: use it for independent picks if the tool supports it,
  otherwise ask for those picks as lettered text.

Without a selection tool (another harness, a non-interactive run, or the call
fails), write the round as text the user can answer in a few characters
("1A, 2B"):

```
**Q1 - <lens>: <title>**: <question>
A. <recommended option> (Recommended): <reason>. Wrong if: <fact>
B. <option>: <trade-off>
Sets off: <downstream decisions or effects, if any>

Defaulted (no effect on the outcome): <decision> -> <default>
```

## Gotchas

- The lenses produce questions, not headings. A round that walks all six
  lenses in order is a ritual; ask only the nodes that can change the plan,
  whichever lenses they came from.
- A lens question with no decision behind it ("have you thought about
  scale?") is a lecture, not a grill. Turn it into a decision with options,
  or drop it.
- Red-hat answers come only from the user. Never fill in how they feel; ask
  for a one-line gut reaction when it would break a tie.
- Questions that depend on each other in the same round force the user to
  guess; keep dependent questions for the next round.
- Options that are not real (a straw man next to the recommendation) turn the
  pick into a rubber stamp. Each option is one you would defend in some
  situation.
- A recommendation the user has not accepted is still open, however obvious
  it seems.
- "Wrong if" names a checkable fact, not a vague risk. If you cannot name one,
  the recommendation is a guess: say so or look the fact up first.
