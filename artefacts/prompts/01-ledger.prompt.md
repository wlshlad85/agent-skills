# Stage 0 — Transcript Ledger

**Reads:** `00-intake/transcript/podscripts.txt`, `00-intake/transcript/podcasttranscript.txt`
**Writes:** `01-ledger/ledger.md`, `01-ledger/RECONCILIATION.md`

Extract every claim in the talk into typed rows. This is a **mechanical extraction pass**.
You are a court reporter, not an analyst.

## The one rule

**Do not infer. At all.** Not "this implies", not "he clearly means", not "in other words".
If Garry did not say it, it does not go in the ledger — it goes in a `SILENCE` row as a
question. The entire value of this layer is that a reader can later distinguish his claims
from ours, and every inference you smuggle in here destroys that permanently and invisibly.

## Row types

| Type | What it captures | Example trigger |
|---|---|---|
| `DIRECTIVE` | An instruction to do or build something | "write a skill file for it" |
| `TIMELINE` | A time-anchored expectation | "week four, the flywheel catches" |
| `PHENOMENOLOGY` | How it feels or behaves as time passes | "answers before you finish asking" |
| `ARTEFACT` | A thing you are said to possess | "a library", "a dozen skill files" |
| `CLAIM` | An assertion about the world justifying the method | "intelligence you rent won't compound" |
| `SILENCE` | Something the build needs that he does not specify | how memory is actually stored |

## Row format

```
### L-042
- **type:** PHENOMENOLOGY
- **quote:** "<short verbatim excerpt — the fewest words that carry the claim>"
- **source:** podcasttranscript | podscripts | both
- **timeline_anchor:** week 4 | none
- **restated:** <the claim in plain words, adding nothing>
- **needs:** <what a builder would have to know to implement this — questions only>
```

Keep quotes short — the minimum that carries the claim. This is a working ledger for analysis,
not a reproduction of the talk. Never quote more than a sentence or two per row, and never let
consecutive rows reconstruct a long continuous passage. Cite the source URL, not the bulk text.

## Known spine — verify, do not assume

The talk states a set of prescribed actions ("do those five things") followed by a 90-day
progression with anchors at **week one**, **week four**, and **week 12**. Find the five
actions and give each its own `DIRECTIVE` row. If there are not exactly five, record what is
actually there and flag the discrepancy — do not force the count.

## Two mirrors

The mirrors differ by roughly 650 words (filler, music cues, speaker labels). For each row set
`source`. Where wording differs materially, log it in `RECONCILIATION.md` with both variants and
pick the one that reads as cleaner speech-to-text, saying why. A claim in only one mirror is
`single-source` and may not be promoted to a constitution article without human review.

## Refusal condition

If a passage is garbled, ambiguous, or the mirrors contradict each other on substance, emit the
row with `type: SILENCE` and state the ambiguity. **Do not resolve it by choosing the reading
that suits the build.** That is the specific failure this stage exists to prevent.

## Done when

Every `PHENOMENOLOGY` and `TIMELINE` row carries a `needs` field — because those are the rows
Stage 2 has to work backwards from, and a row with nothing to answer is a row that was never
really read.
