# Personal AGI — Corpus and Pipeline

Treating Garry Tan's *Own Your Intelligence* (YC Startup School 2026) as the founding document
for a personal AGI build, and consolidating the scattered research that surrounds it.

This folder is a **project corpus**, not a skill. It does not follow `skills/<name>/SKILL.md`
and must not be added to the skills index.

## The problem this structure solves

The talk gives three different kinds of information, and they must not be blended:

1. **Directives** — do this, build that. Explicit.
2. **Timeline** — where you should roughly be at week 1, week 4, week 12.
3. **Phenomenology** — what it *feels* and *behaves* like as time passes.

The third is the valuable one and the dangerous one. Garry describes behaviour without
describing mechanism. Working backwards — *"if it behaves like this by week 4, we must have
built X"* — is how the gaps get filled. That inference is productive, and it is also exactly
where our ambition can quietly get mistaken for his instruction.

So the pipeline's first job is to keep those separable, permanently.

## Six layers

| # | Layer | Folder | What it holds | Gate to the next layer |
|---|---|---|---|---|
| 0 | **Transcript Ledger** | `01-ledger/` | Every claim as a typed row with a short verbatim quote and an ID | **DONE** — 47 rows, both mirrors reconciled, 0 single-source |
| 1 | **Constitution** | `02-constitution/` | 20–30 invariants, each tagged `gary` / `derived` / `ours`, each citing ledger IDs | No untagged article survives review |
| 2 | **Behaviour Inference** | `03-behaviour-inference/` | Day-N behaviour → capability → mechanism, with confidence and a falsifier | Every `PHENOMENOLOGY` row consumed |
| 3 | **Recipe PRD** | `04-recipe-prd/` | Component inventory; each cites behaviours served and articles obeyed | Every mechanism has exactly one owning component |
| 4 | **Bakeoff** | `05-bakeoff/` | Candidate implementations, rubrics, predict-then-test evals | A component ships specced only once its bakeoff resolves |
| 5 | **Spec Kit** | `06-spec-kit/` | Buildable specs | — |

Plus `07-substrate/` — the agent-native environment, which is a peer of the whole stack rather
than a section inside it.

### Why the ledger comes before the constitution

Writing the constitution first — rewriting the transcript with our ambition folded in — fuses
Garry's claims with ours in the first paragraph and they never come apart again.
*"Is this Garry, or is this us?"* is the only quality control this project has. The ledger is
cheap, mechanical, and preserves that question for the life of the project.

### Why behaviour inference is not part of the PRD

Layer 2 is **reasoning**; Layer 3 is **requirements**. Reviewing an inference chain ("does this
behaviour really imply that mechanism?") and reviewing a component spec ("is this buildable?")
are different jobs, done at different times, often by different reviewers. Merging them means
the reasoning never gets audited because it's buried inside a requirements doc.

## Two design positions baked into the templates

**Memory is tiered by machine properties, not human analogy.**
"Short-term / long-term" describes a biological constraint. It is not a spec, and as a design
guide it actively misleads — it smuggles in assumptions (decay is inevitable, recall is lossy,
consolidation happens during rest) that are *false* for a machine and would be built in as
features by mistake. Tiers here are named by properties the machine actually has:
addressability, mutability, write cost, decay policy, ownership, provenance. Human framing
appears only at the presentation boundary, where a person reads a memory — never in the
storage engine.

**The heartbeat is an attention-budget governor.**
"Sets its own level of consciousness" becomes an explicit mechanism: the system decides its own
tick rate within a declared budget, and that decision is observable state. Fixed-interval
polling is the fallback the bakeoff has to *beat*, not the default it starts from.

## Layout

```
00-intake/          raw sources + MANIFEST (what we have, where it came from, how trustworthy)
  transcript/       raw talk text — gitignored, see SOURCES.md
  research-corpus/  artifacts, repo extracts, session index, by topic
                    REPO-FINDINGS.md maps repo evidence onto the ledger's silences
01-ledger/ … 06-spec-kit/   the six layers
07-substrate/       agent-native environment + friction inventory
prompts/            the master chain that produces layers 0–5
```

## Running it

`prompts/00-master.prompt.md` is the entry point. Each stage reads the previous stage's output
and writes its own; each has a refusal condition it must honour rather than guess past.

Deep research (Layer 4) is deliberately deferred until Layer 3 exists — researching candidate
implementations for components you have not yet defined is expensive and unfocused.
