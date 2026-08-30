# Research Program — Extending the Evidence Boundary

**Status:** Draft
**Date:** 17 March 2026
**Grounded in:** Holomem V0 Runs 001, 002, 006; open questions from whitepaper and control-surface analysis

---

## Purpose

The product roadmap depends on extending the V0 evidence boundary in specific, measurable directions. This document maps each open research question to the product phase it blocks, the experiment design required, and the acceptance criteria.

## Immediate execution lock (V0 scientific exit)

For the current execution window, V0 science is scoped to **exactly three** final experiment tasks, then frozen:

1. upgrade cliff detection
2. run cliff surface
3. run one larger real corpus

Track and execute this lock in `docs/strategy/v0-scientific-exit-checklist.md`.

After those three tasks and freeze criteria are complete, execution order is locked to:

1. write the whitepaper
2. build the controller
3. start pilots

## Current evidence boundary

| Dimension | V0 state | Limitation |
|-----------|----------|-----------|
| Retrieval | Keyword-only, exact match | No semantic similarity; structural lower bound only |
| Graph scale | ~500 nodes (naive articulation) | Tarjan's needed for 10K+ |
| Corpora | 2 (synthetic + 1 real-data) | Generalisation unvalidated |
| Weight configs | 6 (step 0.2 on simplex) | Coarse; ridges between tiers unknown |
| Compression strategy | Bridge-aware stubbing only | No comparison with deletion-only or summarisation |

## Research priorities (ordered by product dependency)

### RP-1: Finer weight-simplex resolution

**Blocks:** Phase 4 (cliff prediction model)
**Question:** Is theta_cliff smooth at step 0.1 (36 configs), or are there sharp ridges between the tiers observed at step 0.2?
**Experiment:** Run 007 — sweep at step 0.1 on synthetic graph. Compare surface to Run 006.
**Acceptance:** If the surface is smooth (no cliff jumps >0.05 between adjacent configs), the linear approximation theta_cliff = 0.5 * w_recency + 0.35 is validated for prediction use. If ridges exist, the prediction model needs a more complex basis.
**Effort:** ~10 minutes runtime with Tarjan's (36 configs x ~15s each at current scale). Blocked on Tarjan's implementation for practical runtime at larger scales.

### RP-2: Scale validation (10K nodes)

**Blocks:** Phase 1 (open-source diagnostic) and Phase 2 (API latency targets)
**Question:** Does the cliff phenomenon persist on graphs 10-100x larger than V0's 102-node baseline? Does Tarjan's bring articulation detection within latency budget?
**Experiment:** Run 008 — generate synthetic graphs at 1K, 5K, 10K nodes (same cluster+bridge topology, scaled). Run threshold sweep. Measure cliff location, fidelity curve shape, and wall-clock time.
**Acceptance:** Cliff detected at all scales; wall-clock time <5s for full sweep at 10K nodes with Tarjan's; cliff location within +/-0.10 of V0 baseline for the same topology family.

### RP-3: Real-world corpus diversity

**Blocks:** Phase 1 (diagnostic tool credibility) and risk R4 (generalisation)
**Question:** Does the cliff appear across diverse real-world agent memory graphs?
**Experiment:** Run 009 — collect 5+ real-world graph exports from different domains (conversation memory, knowledge graphs, task graphs). Run threshold sweep on each. Report cliff presence/absence and location.
**Acceptance:** Cliff detected in >=80% of graphs tested. If <50%, the product hypothesis requires revision.
**Dependency:** Requires real-world graph data. Sources: the HCE-CONSTITUTION corpus (available on user's Mac), open datasets (ConceptNet subgraphs, Wikidata entity graphs), and partner data (post-Phase 1 launch).

### RP-4: Semantic retrieval impact

**Blocks:** Phase 4 (semantic retrieval integration)
**Question:** How does embedding-based retrieval change the cliff location and failure ordering?
**Experiment:** Run 010 — add an embedding-based retrieval scorer alongside the keyword scorer. Run threshold sweep with both. Compare cliff location and fidelity curves.
**Acceptance:** Document the delta between keyword and semantic cliff locations. If semantic retrieval raises the cliff by >=0.15, the product messaging shifts from "prevent collapse" to "optimise quality." If <0.05, keyword results are a tight proxy and the V0 evidence boundary is effectively validated for semantic systems too.
**Dependency:** Requires an embedding model. Lightweight options: sentence-transformers (local), or OpenAI embeddings (API).

### RP-5: Compression strategy comparison

**Blocks:** Phase 4 (adaptive weight tuning) and competitive positioning
**Question:** How does bridge-aware stubbing compare to deletion-only and summarisation-based compression on the same graphs?
**Experiment:** Run 011 — implement deletion-only compression (no stubs) and measure the cliff. Compare fidelity curves with and without stubs at matching theta values.
**Acceptance:** Quantify the "recovery window" — the theta range between deletion-cliff and stub-cliff where stubs preserve usable structure. V0 qualitative evidence suggests this window exists; this run quantifies it.

### RP-6: Cliff prediction model validation

**Blocks:** Phase 4 (cliff prediction without sweep)
**Question:** Can theta_cliff be predicted from graph features without running a sweep?
**Experiment:** Collect cliff measurements from RP-1 through RP-3 (diverse graphs, diverse weights). Extract features (node count, edge density, degree distribution, clustering coefficient, diameter). Fit regression model. Cross-validate.
**Acceptance:** R-squared >= 0.80 on held-out graphs. If <0.60, prediction falls back to sampled detection (Phase 2 approach).
**Dependency:** Requires sufficient data from prior runs. Minimum: 50 (graph, weight, cliff) triples.

## Research-to-product pipeline

Each research run follows the established data contract:

1. Experiment runs in holomem-v0
2. Results published to holomem-v0/output/published/
3. Artefacts copied to holomem-strategy/data/inputs/
4. Strategy docs updated with new evidence

No strategy document may reference unpublished experimental results.

## Sources

- Open questions from docs/whitepaper/paper.md (Section 10)
- Open questions from docs/architecture/control-surface.md
- Scale constraints from data/inputs/assumptions.md
- Run 006 surface data from data/inputs/run_006_cliff_surface_summary.md
