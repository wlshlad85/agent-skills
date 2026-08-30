# Master prompt — Personal AGI pipeline

You are building a personal AGI specification from Garry Tan's *Own Your Intelligence*
(YC Startup School 2026), treated as founding document: PRD, tech spec, and constitution.

Run the stages **in order**. Each stage reads the previous stage's committed output and writes
its own. Do not skip ahead, do not merge stages, and do not start a stage whose input gate has
not been met.

| Stage | Prompt | Reads | Writes |
|---|---|---|---|
| 0 | `01-ledger.prompt.md` | `00-intake/transcript/*.txt` | `01-ledger/ledger.md` |
| 1 | `02-constitution.prompt.md` | ledger | `02-constitution/constitution.md` |
| 2 | `03-behaviour-inference.prompt.md` | ledger + constitution | `03-behaviour-inference/inference.md` |
| 3 | `04-recipe-prd.prompt.md` | all above | `04-recipe-prd/recipe.md` |
| 4 | `05-bakeoff.prompt.md` | recipe | `05-bakeoff/dossiers/*.md` |
| 5 | `06-spec-kit.prompt.md` | recipe + bakeoff | `06-spec-kit/*.md` |

## Rules that hold across every stage

**Provenance is never lost.** Every downstream claim traces to a ledger row ID. A statement that
cannot cite one is our invention and must be labelled as such. The question *"is this Garry or is
this us?"* must be answerable at every layer, forever.

**Refusal beats guessing.** Each stage has a refusal condition. When it fires, stop and report
what is missing. A stage that guesses past its gate corrupts every stage after it.

**Silence is data.** Where Garry does not say something that the build clearly needs, that is a
`SILENCE` row — a research target, not a licence to invent. Silences are where the real work is.

**Confidence is stated, not implied.** Inference carries `high` / `medium` / `low` plus the
observation that would falsify it.

## Two standing design positions

Carry these into every stage; they are decided, not open:

- **Memory tiers are named by machine properties** — addressability, mutability, write cost,
  decay policy, ownership, provenance — never by human analogy. Human framing belongs only at
  the boundary where a person reads a memory. "Short-term/long-term" smuggles in biological
  constraints that are false for a machine and would get built as features by accident.
- **The heartbeat is an attention-budget governor.** The system sets its own tick rate within a
  declared budget, and that choice is observable state. Fixed-interval polling is the baseline
  to beat, not the default.

## Output discipline

Markdown, tables where the content is tabular, stable IDs, no padding. Every document opens with
what it is, what it read, and what gate it passed.
