# Stage 3 — Recipe PRD

**Reads:** ledger, constitution, inference
**Writes:** `04-recipe-prd/recipe.md`

Turn mechanisms into a component inventory. This is the "recipe list" — the thing Stage 4
researches candidates against, so its granularity determines the quality of that research.

## Granularity

One component = one thing that owns state or performs a transformation, and could plausibly be
swapped for a different implementation without rewriting its neighbours. If two items can never
be swapped independently, they are one component. If a "component" has no state and no
transformation, it is a feature of another one.

## Entry format

```
### R-04 — Attention-budget governor
- **serves:** B-03, B-09          (behaviours this makes possible)
- **obeys:** A-05, A-12           (constitution articles constraining it)
- **owns state:** current tick rate, budget remaining, last-fire reason, escalation history
- **triggered by:** elapsed time, inbound event, or its own escalation decision
- **emits:** a fire decision with a recorded reason
- **interfaces:** reads the event bus; writes to the run log; queries remaining budget
- **needed by:** week 2
- **open question:** what signal justifies raising its own rate? — BAKEOFF-REQUIRED
- **failure mode:** fires constantly and burns budget; or never fires and the system is inert
```

`failure mode` is mandatory. A component whose failure nobody has imagined is one nobody has
designed.

## How it connects — the part that is usually skipped

A list of components is not an architecture. After the inventory, produce:

1. **Trigger graph** — what causes what to run. Mark every cycle; cycles are where the flywheel
   lives and also where runaway loops live. For each cycle, name what damps it.
2. **State ownership table** — every piece of state, its single owning component, who may read
   it, who may write it. Two owners for one piece of state is a bug you are choosing now and
   debugging in month three.
3. **Closed loops** — for each loop Stage 2 identified: what writes back, what decides worth
   keeping, and what stops it degenerating. A loop with no quality gate amplifies its own noise.
4. **Cold-start path** — what exists on day 1 with an empty store, and what the system does
   before it has any accumulated material. Week 1 being "a toy" is a *specified* state, not an
   apology.

## Memory gets decomposed, not listed

Do not write one component called "memory". Decompose by machine properties — addressability,
mutability, write cost, decay policy, ownership, provenance — and let the tiers fall out of
those. Each tier is its own component with its own bakeoff.

Explicitly state, per tier, where a human analogy is used at the *presentation* boundary and
where it is forbidden in the *storage* layer. Human framings ("episodic", "working memory")
describe biological constraints; carried into storage design they get built as features by
accident.

## Refusal condition

Every mechanism in Stage 2 must map to exactly one owning component. If a mechanism has no
owner, the inventory is incomplete. If two components claim it, the boundary is wrong. Fix the
inventory rather than assigning it twice.
