# Repo pass — findings against the ledger

Four repos cloned and their docs extracted (65,446 words) on 2026-08-30, chosen because the
Stage 0 ledger's largest gap — *the talk specifies the library and never the librarian* — is
exactly where prior work was most likely to already exist.

**It does.** Substantially, and with measurements.

Evidence labels: `observed` = read in the repo · `documented` = the repo asserts it ·
`design` = specified but status says design, not built.

---

## The headline

The talk names four things as requirements and gives a mechanism for none of them: provenance
on every fact, contradiction checks, hot/cold promotion, and pruning. **Prior work here has a
worked mechanism for the first two and an empirically measured criterion for the third.**

Writing Stage 1 without reading this would have tagged as `ours` several positions already
reasoned out in March 2026, and would have missed a quantitative result that changes what the
memory articles should say.

---

## L-52 — provenance and contradiction had no mechanism · **ANSWERED**

`recall` is a working API over an engine it calls HCE (Holographic Context Engine), with JS
source present, a changelog, benchmarks and deployment docs — `observed`.

Its own comparison against RAG claims, for provenance, a full chain back to the source message
rather than "this chunk matched"; and for contradictions, that they are **detected and flagged**
rather than both retrieved. It frames the distinction as storing a structured world model
instead of text chunks, and as answering *what does this agent know and where did it learn it*
rather than *what documents are relevant*. `documented`.

That maps directly onto ledger rows L-08, L-31, L-46 — and onto L-31 in particular, where the
talk's example skill file says to *flag* a contradiction rather than overwrite. Prior work
already treats that as an engine property rather than per-file discretion, which is the
position I recommended in the Stage 3 prompt before knowing this existed.

Two further repos, `hce` and `hce-middleware`, are named as the engine underneath and were
**not** cloned in this pass. They are the obvious next target.

## L-51 — hot/cold promotion had no criterion · **ANSWERED, WITH NUMBERS**

`holomem-v0` (31 Python files, run outputs) and `holomem-strategy` (whitepaper, PRDs) document
a measured result: graph-memory compression has an observable destructive boundary — a
**"compression cliff"** — rather than a universally safe fixed threshold. `observed` as
published run summaries; the underlying runs are `documented`.

Reported figures: cliff at θ=0.55 on a synthetic baseline and θ=0.40 on real data. Across six
salience-weight configurations, cliff location spans [0.45, 0.65], mean 0.517, with recency
weight the dominant control axis at that grid resolution. One run records fidelity dropping
0.621 → 0.345 in a single threshold step — a 27.6-point collapse.

The stated product interpretation is that compression should be controlled against a
graph-specific boundary with an explicit safety margin, not against token-budget heuristics.

**This is the promotion criterion the talk never supplies** — not as an opinion, as a measured
boundary with a known shape.

### The finding that should change Stage 1

The degradation ordering is stable across synthetic and real data, across graph sizes, and
across strategies:

> **provenance (θ≈0.05) → topology (θ≈0.25) → semantics (θ≈0.40–0.55)**

**Provenance breaks first, and it breaks an order of magnitude earlier than meaning does.**

A system can therefore be losing its ability to say *why it believes something* while still
answering fluently and correctly — the failure is silent at exactly the point the talk warns
about ("a very confident agent that is wrong in ways nobody can trace", L-45).

That is an empirical argument for making provenance a hard invariant rather than a quality
goal, and it did not come from the transcript. It should appear in the constitution as
`derived`, citing this measurement rather than the talk.

## L-50 — the librarian was never specified · **PARTIALLY ANSWERED**

`graphcontext-evals` holds real retrieval evaluations against four open-source codebases
(express, fastapi, react, langchain), eight queries, each scored `good` or `partial` with
notes — `observed`.

Verdicts run 5 good / 3 partial. The recorded failure mode is consistent and useful: the
right file is found, but competing material crowds the result — tutorial and docs files against
core implementation, lint-plugin files against runtime files, memory logic split across several
classes with no dominant file.

So retrieval works and its weakness is **ranking under competition**, not recall. That is a far
more specific problem statement than the talk's open question, and it is measured rather than
assumed.

Still unanswered: what *promotes* material into the working set on a given turn. The evals
score retrieval quality; they do not describe the selection policy at runtime.

## L-55 — pruning authority · **PARTIALLY ANSWERED**

A V1 architecture spec describes a four-component closed loop — cliff detector, safety scorer,
compression controller, stub manager — with the boundary exposed to the agent runtime as a
first-class signal via a "Safety Meter" API. Status is **`design`**, dated 17–18 March 2026,
not built.

Notably it records that STUB compression opens a *semantic recovery window* between the
topology cliff and the semantic cliff — i.e. there is a band where structure is already
degraded but meaning is still recoverable. That is a real answer to "what may be deleted and
is it recoverable", and it is more nuanced than delete/keep.

## L-53 — triggering beyond the clock · **STILL OPEN, but closer**

The Safety Meter exposes a continuous signal about the memory's own condition to the agent
runtime. That is the nearest thing found to a system observing its own state and acting on it.

It is **not** a scheduler and not an attention-budget governor. Nothing found in this pass
decides *when* the system acts or how often. The heartbeat concept remains entirely `ours` and
Stage 1 must still tag it that way.

## L-54 — no evaluation of skill quality · **METHOD FOUND, NOT THE THING ITSELF**

`graphcontext-evals` is a usable eval *pattern* — fixed query set, top hit, verdict, notes —
and Stage 4 should adopt its shape. But it evaluates retrieval, not skills. Nothing found
evaluates whether a skill file encodes a good process.

---

## A caution about reuse

The V1 spec contains a section of "V0 invariants — do not break", including that a measurable
compression boundary exists, that the failure ordering holds, and that cliff location depends
on topology, salience weighting and bridge strategy. These read as constitution articles
already written.

They should be **adopted deliberately, not absorbed**. Two reasons:

1. They are invariants of *a compression engine*, not of a personal AGI. Some generalise
   (provenance fragility); some are local to graph compression (articulation-point counts).
2. The V1 spec is `design` status. Its invariants are grounded in V0 runs, but V1's own claims
   are untested. Adopting an untested spec's invariants as constitutional law would smuggle a
   research position in as settled fact — the precise failure the provenance tags exist to catch.

Recommended: cite the V0 *measurements* as `derived` evidence; treat the V1 *design* as a
Stage 4 bakeoff candidate, not as constitutional input.

---

## Not cloned in this pass

`hce` and `hce-middleware` — named as the engine under `recall`, and now the highest-value
remaining target. Also outstanding from `REPO-INDEX.md`: `graphcontext` itself,
`graphcontext-experiments`, `context-lens*`, `atom-store`, `viable-subgraph-experiment`,
`mvg-*`, the loops cluster (`meridian-loop`, `failure-loop`, `llm-control-plane`), the agent
cluster (`folders-as-agents`, `myagent`, `founderos`), and the spec tooling
(`spec-kit-Better`, `QuickSpec`).

The loops cluster matters most for L-53, which is the gap this pass did **not** close.
