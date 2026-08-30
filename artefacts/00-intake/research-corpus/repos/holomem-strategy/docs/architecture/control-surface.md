# Compression Control Surface

## Definition

The **Compression Control Surface** is the idea that Holomem-style memory behaviour should be treated as a tunable surface rather than as a single fixed compression threshold.

In practical terms, the location of the destructive boundary changes with the configuration of the system. The currently published Holomem V0 outputs support three controlling dimensions:

1. **Graph topology**
2. **Salience weights**
3. **Compression strategy**

This gives a more accurate design model:

`theta_cliff = g(topology, weights, strategy)`

The product goal is not to discover one universal `theta_cliff`, but to estimate and operate on this surface at runtime.

## Why this follows from V0 evidence

### 1. Topology shifts the boundary

The published runs do not fail at the same operating point:

- **Synthetic run:** compression cliff at **θ ≈ 0.55**
- **Real-data run:** compression cliff at **θ ≈ 0.40**

That difference is enough to reject the idea of one fixed global threshold.

### 2. Weights shape the salience distribution

In V0, nodes are compressed by applying a threshold to a weighted salience score derived from structural features. Because the weights determine which nodes cross the threshold together, they also influence where the effective boundary appears.

The published runs report one default scheme:

- recency: **0.4**
- degree: **0.3**
- edge contribution: **0.3**

The current strategy implication is therefore clear even before the full surface is mapped empirically: **weighting must remain a control parameter, not a hidden constant**.

### 3. Strategy changes recoverability

Holomem's bridge-aware stubs preserve topology and provenance references after structural degradation begins. This means compression strategy changes how much useful behaviour remains available near and beyond the cliff.

Stub-based compression therefore changes the shape of the surface relative to simple node deletion.

## Control interpretation

The control surface can be understood as a runtime map between configuration and memory behaviour:

- **weights** determine the salience ordering
- **salience ordering** determines which nodes are removed together
- **compression level** determines how far the system moves toward the boundary
- **topology and strategy** determine where the cliff sits and how steeply fidelity falls

This lets a controller tune memory behaviour dynamically instead of hard-coding one threshold.

## Product consequence

For GraphContext, the relevant runtime question becomes:

> Given this graph, these weights, and this compression strategy, how close are we to the destructive boundary?

That is why the product surface should expose:

- current compression level
- estimated cliff location
- current safety margin

These values turn compression from a static heuristic into an explicit control loop.

## Empirical data (Run 006)

Run 006 swept the weight simplex on the published `HCE-CONSTITUTION.md` source (weight step 0.2, 6 configurations):

| Recency | Degree | Edge | Cliff θ |
|---:|---:|---:|---:|
| 0.20 | 0.20 | 0.60 | 0.45 |
| 0.20 | 0.40 | 0.40 | 0.45 |
| 0.20 | 0.60 | 0.20 | 0.45 |
| 0.40 | 0.20 | 0.40 | 0.55 |
| 0.40 | 0.40 | 0.20 | 0.55 |
| 0.60 | 0.20 | 0.20 | 0.65 |

Run-level summary metrics:

- **Configurations tested:** 6
- **Configurations with cliff detected:** 6
- **Min cliff:** 0.45
- **Max cliff:** 0.65
- **Mean cliff:** 0.517
- **Range:** 0.20

**Key finding:** Recency weight is the dominant control axis. At each recency tier, the degree/edge split has no measurable effect on cliff location at this grid resolution. The cliff steps in 0.10 increments as recency increases by 0.20 — suggesting a near-linear relationship.

Component cliff (0.25–0.30) and provenance cliff (0.05) are near-invariant across all weight configurations, confirming these are structural constants rather than weight-dependent.

## Controller implications

1. **Cliff shifting policy:** Increasing recency from 0.20 → 0.40 → 0.60 shifts cliff 0.45 → 0.55 → 0.65. The controller can explicitly trade retention profile vs compression headroom by tuning recency.
2. **Flat-zone robustness:** At recency = 0.20, all tested degree/edge splits map to cliff = 0.45. Weight perturbations inside this tier did not change cliff at this resolution; this is a stable but lower-headroom operating region.
3. **Safety-floor placement:** With safety score defined relative to each graph’s cliff, controller floors should be derived from `θ_cliff` estimates rather than absolute θ constants.
4. **Early-warning constants:** Component cliff (0.25–0.30) and provenance cliff (0.05) can be monitored as near-constant warning bands while semantic cliff remains weight-sensitive.

## Open questions

1. Is the surface smooth at finer resolution (step 0.1, 36 configs), or are there sharp ridges between the tiers?
2. Does the recency-dominance pattern hold on real-world corpora?
3. Can the surface be approximated by θ_cliff ≈ a × w_recency + b?

## Evidence boundary

This concept is grounded in the published Holomem V0 outputs in `data/inputs/`:

- compression cliff at **0.55** in the synthetic run (Run 001)
- compression cliff at **0.40** in the real-data run (Run 002)
- cliff range **[0.45, 0.65]** across weight configurations (Run 006)
- stable failure ordering: **provenance → topology → semantics**
- stub-based compression preserves a semantic recovery window

The document does **not** assume embeddings, generative reconstruction, or unpublished experimental results.

## Diagram

See `diagrams/control_surface.mermaid`.

## Source data

- `data/inputs/cliff_surface_sweep.csv` — Run 006 output
- `data/inputs/run_006_cliff_surface_summary.md` — Run notes