# Stage 2 — Behaviour Inference

**Reads:** `01-ledger/ledger.md`, `02-constitution/constitution.md`
**Writes:** `03-behaviour-inference/inference.md`

This is the load-bearing stage. Garry describes **behaviour over time** without describing
mechanism. Work backwards: if the system behaves like this by then, what must exist for that to
be possible?

This is reasoning, and it is kept in its own document so it can be *audited as reasoning* —
separately from the requirements it later produces.

## The chain

For every `PHENOMENOLOGY` and `TIMELINE` row:

```
### B-12 — "answers before you finish asking" (week 12)
- **cites:** L-088
- **observed:** responses arrive with the user's context already applied, without the user
  supplying it in the prompt
- **therefore capable of:** retrieving relevant prior context from a partial or truncated signal
- **therefore mechanism:** (a) an index over accumulated material, (b) retrieval triggered on
  partial input, (c) enough accumulated material for a hit to be likely
- **must exist by:** week 8 — the behaviour is *observed* at 12, so the mechanism precedes it
  and needs weeks of accumulation to become dense enough to fire
- **confidence:** medium
- **falsified if:** the same behaviour is reproducible with no accumulated store — which would
  mean the model's own context window is doing the work, not our library
- **constitution:** A-07 (provenance), A-11 (locality)
```

## The reasoning that matters

**Behaviour implies accumulated state, and state implies time.** A behaviour observed at week 12
needs its mechanism *earlier* — plus however long the mechanism takes to accumulate enough
material to work. Mechanism dates are always earlier than behaviour dates. Say how much earlier
and why.

**Behaviours compound.** Week 4's "the flywheel catches" is not a bigger version of week 1 — it
is the point where output starts feeding input. That is a **closed loop**, and a loop needs
something week 1 did not have: a write path from output back into the store, and something that
decides what is worth keeping. Name the loop-closing mechanism explicitly; it is the single most
important thing this stage produces.

**Feelings are evidence.** "You're fixing more than you're saving" (week 1) is a claim about the
*ratio of correction to benefit* — it tells you the early system is high-touch and that the
correction path is a first-class feature, not a rough edge to polish later.

**Absence is evidence.** If a behaviour never appears in the talk that our build clearly needs,
that is a gap in *his* method or a divergence in ours. Say which.

## Confidence discipline

`high` — the mechanism is near-forced; no plausible alternative produces this behaviour.
`medium` — a small number of mechanisms could produce it; name the alternatives.
`low` — we are largely guessing; this is a research target for Stage 4, flag it loudly.

Every row needs `falsified if`. An inference with no falsifier is a story.

## Refusal condition

If a behaviour could be produced by three or more materially different mechanisms, do **not**
pick one. Emit all of them as a `low` confidence row and mark it `BAKEOFF-REQUIRED`. Premature
convergence here is what makes a spec that cannot be questioned later.

## Done when

Every `PHENOMENOLOGY` row from the ledger is consumed, and every week anchor has at least one
mechanism dated before it.
