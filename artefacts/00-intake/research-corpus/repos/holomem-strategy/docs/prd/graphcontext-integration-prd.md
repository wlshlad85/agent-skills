# GraphContext Integration PRD

**Status:** Draft — grounded in Holomem V0 published findings (Runs 001–002)
**Date:** 17 March 2026
**Author:** Steve / Pensaer
**Anchor:** Holomem V0 shows that graph-memory compression has an **adaptive compression boundary** whose location depends on the graph being compressed, the salience weighting regime, and the compression strategy used.

---

## Objective

Integrate Holomem's boundary estimation and bridge-aware stubbing into GraphContext as a runtime subsystem, giving memory-dependent agents an **adaptive compression boundary** instead of relying on a fixed compression threshold or a token-budget heuristic alone.

## Problem

Graph-based memory systems currently lack a defensible way to decide how far they can compress before retrieval quality becomes unrecoverable.

Two common failure modes follow:

- **Static thresholds are too rigid.** A fixed threshold assumes all graphs fail at the same point.
- **Token limits are too coarse.** They describe budget pressure, but not whether the graph remains structurally recoverable.

Holomem V0 shows that neither assumption is sufficient. The boundary is measurable, but it is **not fixed**.

## Research basis

The published Holomem V0 outputs establish four product-relevant findings:

1. **The compression boundary is real, but not fixed.** The detected cliff is **θ ≈ 0.55** in the synthetic run and **θ ≈ 0.40** in the real-data run.
2. **Failure ordering is stable.** Across both runs, degradation follows the same sequence: **provenance loss → topological fragmentation → semantic collapse**.
3. **Stub-based compression preserves a recovery window.** Bridge-aware stubs retain topology and provenance references after structural weakening begins, delaying total semantic loss.
4. **The control variables are structural, not purely budgetary.** In V0, thresholding operates over weighted salience (`recency`, `degree`, `edge contribution`), so the effective safe boundary depends on graph structure and the scoring regime, not on a universal token count.

**Epistemic boundary:** The currently published evidence validates two corpora and one reported default weight scheme (**0.4 / 0.3 / 0.3**). GraphContext should therefore expose and estimate the boundary per graph rather than hard-coding a global θ.

## Product strategy shift

### Previous framing
- fixed compression threshold
- static budget guardrail
- threshold chosen once and reused everywhere

### New framing
- adaptive compression boundary
- runtime safety control loop
- boundary estimated from the current graph and weighting regime

This changes the integration goal from "pick the right threshold" to **"estimate the safe region and operate inside it."**

## User value

For GraphContext users and agent developers:

- **Adaptive compression:** Compression decisions respond to the actual graph instead of assuming one universal failure point.
- **Earlier warning:** Component-count changes and provenance loss can be surfaced before full semantic collapse.
- **Recoverability:** Bridge-aware stubs preserve connectivity and provenance paths so compressed memory can still support recovery workflows.
- **Operational visibility:** Developers can inspect how close the system is to the destructive boundary.

## Core feature: Context Safety Controller

GraphContext should add a **Context Safety Controller** that converts the research result into a runtime control mechanism.

### Controller definition

`theta_safe = f(graph, weights)`

Where:

- `graph` captures the current structural state of memory
- `weights` captures the active salience weighting regime

In practice, the controller should also account for the active compression strategy when interpreting the boundary, because bridge-aware stubbing changes recoverability after nodes cross the threshold.

### Controller responsibilities

1. Estimate the current compression boundary for the active graph state.
2. Keep compression below that estimated boundary.
3. Surface the distance from the current operating point to the estimated boundary.

### Controller outputs

The controller must expose:

- **compression level** — the current operating point used by compression
- **estimated cliff** — the current estimate of the destructive boundary
- **safety margin** — the distance between current compression level and estimated cliff

## Integration points

### 1. Boundary estimator

A lightweight runtime component that monitors the graph and estimates proximity to the current compression boundary. Inputs may include current threshold, component count, articulation-point information, stub usage, and sampled retrieval fidelity.

### 2. Bridge-aware compression pipeline

When a node selected for removal is structurally critical, GraphContext should replace it with a stub rather than deleting it outright. Stubs preserve adjacency references and provenance pointers, but not full semantic content.

### 3. Context Safety Controller API

Expose controller state to agent runtimes, developer dashboards, and observability systems. At minimum the API returns:

- compression level
- estimated cliff
- safety margin
- component count
- stub count / removed count

### 4. Adaptive boundary enforcement

When budget pressure increases, GraphContext can compress more aggressively only while the controller reports a positive safety margin. If the margin collapses, compression must slow, pause, or fall back to the last known safe operating point.

## Functional requirements

| ID | Requirement | Source |
|----|-------------|--------|
| FR-1 | System must detect structurally critical nodes in the memory graph | V0 stub mechanism |
| FR-2 | System must replace structurally critical nodes below threshold with stubs that preserve adjacency and provenance references | V0 bridge-aware compression |
| FR-3 | System must compute and expose the current compression level | Product requirement derived from requested controller outputs |
| FR-4 | System must estimate an adaptive compression boundary from the current graph state and salience weights | V0 boundary is not fixed |
| FR-5 | System must compute and expose the safety margin between current compression level and estimated cliff | Product requirement derived from adaptive-boundary framing |
| FR-6 | System must surface component-count increase as an early-warning signal | V0 component cliff |
| FR-7 | System must log compression decisions, including threshold, nodes removed, stubs created, estimated cliff, and safety margin | Operational control requirement |
| FR-8 | Articulation / bridge detection must scale beyond V0's current naive limit | V0 limitation in published assumptions |

## Safety and fallback requirements

| ID | Requirement | Rationale |
|----|-------------|-----------|
| SF-1 | If boundary estimation fails or times out, system must fall back to the last known safe operating point | Never compress blind |
| SF-2 | System must not use token limits alone as the compression safety signal | Budget is not the same as recoverability |
| SF-3 | If safety margin reaches zero or below, system must halt further compression unless explicitly overridden | Past the boundary, semantic loss accelerates |
| SF-4 | Stub nodes must be immutable once created | Stubs are the recoverability backbone |
| SF-5 | If component count exceeds configured tolerance, system must raise an alert and stop automatic compression | Topological fragmentation is an early danger signal |

## Metrics

| Metric | Definition | Why it matters |
|--------|-----------|----------------|
| Compression level | Current operating threshold or equivalent compression setting | Required to place the system on the boundary map |
| Estimated cliff | Current estimate of the destructive boundary | Replaces the idea of a universal fixed threshold |
| Safety margin | `estimated_cliff - compression_level` | Shows how much room remains before destructive compression |
| Compression ratio | `original_nodes / retained_nodes` | Structural efficiency measure used in V0 |
| Retrieval fidelity | Overlap between compressed and uncompressed retrieval results | Primary semantic quality signal in V0 |
| Component count | Number of connected components in the compressed graph | Early warning of structural failure |
| Stub ratio | `stub_count / total_removed` | Indicates how much recoverability is being preserved through stubbing |

## Rollout plan

### Phase 1: Offline validation
- Publish the adaptive-boundary framing in the strategy and whitepaper documents.
- Validate the controller outputs against the currently published runs.
- Keep the controller read-only while calibration is incomplete.

### Phase 2: Monitoring-only integration
- Add boundary estimation to GraphContext without changing compression decisions.
- Expose compression level, estimated cliff, and safety margin in dashboards and logs.
- Use component count and stub ratios as observability signals.

### Phase 3: Adaptive compression control
- Enable the Context Safety Controller in the live compression path.
- Gate compression decisions on a positive safety margin.
- Use bridge-aware stubs as the default recoverability mechanism.

### Phase 4: Calibration and refinement
- Expand validation across more graph topologies.
- Map how boundary estimates respond to different salience-weight configurations.
- Improve runtime estimation quality without assuming a universal θ.

## Open questions

1. **Boundary predictability.** How accurately can GraphContext estimate the adaptive boundary from live graph signals without running a full sweep?
2. **Weight sensitivity.** How much does the safe region move as salience weights change from the published default scheme?
3. **Topology variation.** Which graph properties explain why the boundary appears at **0.55** in the synthetic run and **0.40** in the real-data run?
4. **Scale.** Can the same control model remain efficient on much larger graphs once V0's naive articulation detection is replaced?
5. **Recovery workflow quality.** How effectively can stub references support downstream rehydration from colder storage in production latency budgets?

## Non-goals

- Do not assume a universal fixed compression threshold.
- Do not use token count alone as a safety policy.
- Do not assume embeddings, generative reconstruction, or unpublished experimental results.