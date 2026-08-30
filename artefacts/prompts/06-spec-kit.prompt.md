# Stage 5 — Spec Kit

**Reads:** `04-recipe-prd/recipe.md`, `05-bakeoff/dossiers/*.md`
**Writes:** `06-spec-kit/<component>.spec.md`

Buildable specs — **only** for components whose bakeoff resolved to adopt, adapt, or build.
A component still marked `defer` or `BAKEOFF-REQUIRED` does not get a spec. Writing one anyway
converts an open question into a settled-looking decision, which is worse than leaving it open.

## Per spec

- **Traceability header** — behaviours served (B-), articles obeyed (A-), recipe entry (R-),
  bakeoff decision. A spec that cannot say why it exists should not be built.
- **Interface** — inputs, outputs, errors. Exact types.
- **State owned** — and the single component that owns it.
- **Triggers** — what causes it to run, including self-triggering.
- **Acceptance criteria** — verifiable, each mapped to a behaviour it makes possible.
- **Test plan** — including the failure mode named in the recipe entry.
- **Week target** — from the inference timeline.
- **Rollback** — how to remove this without breaking the loop it participates in.

## Sequencing

Order specs by the inference timeline's `must exist by`, not by how interesting they are. Then
check the trigger graph: a component cannot ship before what it depends on. Where the timeline
and the dependency graph disagree, the dependency graph wins and the timeline gets revised —
say so explicitly rather than silently reordering.

## Refusal condition

If a spec cannot state its acceptance criteria in verifiable terms, the recipe entry is too
vague. Send it back to Stage 3 rather than writing a spec that cannot be checked.
