# Holomem V1 — Architecture Specification

**Author:** Systems Architecture Review  
**Date:** 18 March 2026  
**Grounding:** Holomem V0, Runs 001–005  
**Anchor question:** *What is the minimum architectural change required to make Holomem usable in real systems without losing what makes it scientifically meaningful?*

---

# 1. Executive Summary

**Holomem V1 is a production-oriented calibration and compression engine for graph-structured agent memory.**

It takes V0's validated research harness — which proved that SCC-style compression exhibits a measurable phase transition (the compression cliff) with a stable failure ordering — and makes six targeted changes that address the specific limitations observed across five experimental runs.

**What changes from V0:**
- Articulation detection scales from O(V·(V+E)) to O(V+E) via Tarjan's algorithm, removing the ~500-node ceiling
- Retrieval shifts from keyword overlap to embedding-based similarity, producing realistic fidelity curves
- Provenance coverage is redefined as a fidelity-weighted metric rather than a structural ratio
- Cliff detection is validated across multiple seeds and real corpora, producing distributions rather than point estimates
- Thresholding becomes per-graph adaptive rather than globally fixed

**What remains invariant:**
- A measurable compression boundary exists; its shape may change under improved retrieval
- Failure ordering: provenance → topology → semantics
- The cliff location depends on topology, salience weighting, and bridge strategy
- STUB compression creates the semantic recovery window between the topology cliff and the semantic cliff
- The `HolomemGraph → CompressedGraph` interface contract

**What V1 enables:**
- Compression of real agent memory graphs at larger scale (Tarjan removes the articulation-detection bottleneck; end-to-end practical scale depends on retrieval and calibration costs)
- Per-graph cliff calibration that adapts to the specific topology and content characteristics
- Integration with GraphContext as the compression layer in the retrieval pipeline
- Empirically grounded safety margins for compression in deployment

---

# 2. V0 Invariants (DO NOT BREAK)

These are the empirically confirmed properties that V1 must preserve. Any architectural change that violates these invalidates the scientific foundation.

### Invariant 1: A measurable compression boundary exists
V0 demonstrated a compression boundary — a region of the threshold space where retrieval fidelity degrades sharply. In V0, under keyword-overlap retrieval, this boundary appears as a sharp cliff: synthetic θ=0.55 (fidelity 0.62→0.15 over two steps), real data θ=0.40. Under the current detector, the transition approximates a step function in the fidelity curve.

V1 must preserve a measurable degradation boundary, even if its shape changes under improved retrieval (e.g., embedding-based similarity may smooth the transition from a step to a steep slope). The boundary is the scientifically meaningful property; sharpness is an observed characteristic of the V0 detector, not a required invariant.

*V1 constraint: Every V1 change must be tested against the compression boundary. If no measurable degradation boundary can be detected — under any reasonable detector — the change is invalid. V0 keyword-overlap results are retained as the structural lower-bound reference.*

### Invariant 2: Failure ordering is stable
Across all runs with detectable cliffs: provenance (θ≈0.05) → topology (θ≈0.25) → semantics (θ≈0.40–0.55). The ordering held across synthetic and real data, across different graph sizes, and across the STUB strategy.

*V1 constraint: V1 must continue to decompose failures into these three independent modes. The ordering must be verified after every architectural change.*

### Invariant 3: Cliff location depends on three factors
- **Topology:** Real data (78 articulation points, sparse) cliffs earlier than synthetic (7 articulation points, dense). Edge density ratio: 1.31 vs 2.39.
- **Salience weighting:** Run 004 showed cliff range 0.35–0.80 depending on weight configuration. Recency-heavy pushes the cliff later; degree-heavy eliminates the detectable cliff entirely.
- **Strategy:** Run 005 confirmed STUB is the only strategy that produces a detectable semantic recovery window. DROP and KEEP show gradual decay without a sharp cliff under the current heuristic.

*V1 constraint: V1 must preserve the ability to vary all three factors independently and measure their effect on cliff location.*

### Invariant 4: Stubs create the semantic recovery window
The window between topology cliff (θ=0.25) and semantic cliff (θ=0.40 real, 0.55 synthetic) is 0.15–0.30 wide. This window exists only because stubs preserve topological connectivity after articulation points drop below threshold. Without stubs, topology and semantic cliffs would coincide.

*V1 constraint: Stubs must remain the primary bridge mechanism. Any stub redesign must demonstrate that the recovery window is preserved or widened, never narrowed.*

---

# 3. System Overview (V1)

```
┌─────────────────────────────────────────────────────────────────────┐
│                         CALIBRATION PATH                            │
│                      (offline, per-graph)                           │
│                                                                     │
│  ┌──────────┐    ┌──────────────────┐    ┌────────────────────┐    │
│  │ Tarjan   │───▶│ Multi-seed       │───▶│ Cliff Profile      │    │
│  │ Topology │    │ Sweep            │    │ Calibration        │    │
│  │ [1]      │    │ [4]              │    │ [4]                │    │
│  └──────────┘    └──────────────────┘    └────────┬───────────┘    │
│                                                   │                 │
│                              cliff_profile = {θ_cliff, σ, window}  │
│                                                   │                 │
│  ┌──────────────┐    ┌──────────────┐             │                │
│  │ Provenance   │    │ Real Trace   │             │                │
│  │ Redesign [3] │    │ Validation[5]│─────────────┘                │
│  └──────────────┘    └──────────────┘                              │
└─────────────────────────────────────────────────────────────────────┘
                              │
                    cliff_profile (serialized)
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────────┐
│                         RUNTIME PATH                                │
│                      (per compression call)                         │
│                                                                     │
│  ┌──────────┐    ┌──────────────────┐    ┌────────────────┐        │
│  │ Semantic  │───▶│ Threshold       │───▶│ Stub-aware     │        │
│  │ Retrieval │    │ Selection       │    │ Compression    │        │
│  │ [2]       │    │ [6]             │    │ (V0 preserved) │        │
│  └──────────┘    └──────────────────┘    └────────────────┘        │
└─────────────────────────────────────────────────────────────────────┘
```

**Key architectural decision:** Calibration and runtime are separate paths. Calibration is expensive (multi-seed sweep, cliff detection) and runs offline once per graph topology class. Runtime is cheap (single compression call with a pre-computed cliff profile) and runs inline.

### Where each improvement lives:

| # | Improvement | Path | Dependency |
|---|---|---|---|
| 1 | Tarjan's algorithm | Calibration (enables scale) | None |
| 2 | Semantic retrieval | Runtime (replaces keyword) | None |
| 3 | Provenance redesign | Both (metric change) | 2 |
| 4 | Multi-seed robustness + cliff profile calibration | Calibration (statistical) | 1 |
| 5 | Real trace validation | Calibration (corpus) | 1, 2 |
| 6 | Threshold selection | Both (calibrated offline, applied at runtime) | 1, 4 |

---

# 4. Component Design

---

## 4.1 Tarjan's Algorithm

### Problem (from V0)
V0's articulation point detection is O(V·(V+E)). Run 002 could not process `hce-paper.md` (1150 nodes) — it stalls. The ~500-node ceiling blocks all scaling experiments and makes V0 unusable for real agent memory graphs, which routinely reach thousands of nodes.

### Chosen Approach
Replace the naive per-node removal algorithm (`is_articulation_point` / `articulation_points` in `graph.py`) with Tarjan's bridge-finding algorithm. Single DFS pass. O(V+E) time, O(V) space.

Implementation: Add `tarjan_articulation_points()` as the primary method on `HolomemGraph`. Retain the naive method as `_naive_articulation_points()` for cross-validation in tests. The naive method remains the ground truth for correctness verification on small graphs.

### Why this approach
Tarjan's is the textbook solution. It is deterministic, well-understood, requires no external dependencies, and has been implemented in every graph library. There is no reason to consider alternatives — the V0 code already has the correct interface (`articulation_points() → set[str]`), so this is a drop-in replacement of the internal algorithm.

### Boundaries
- Does NOT change the graph data model (Node, Edge, HolomemGraph)
- Does NOT introduce directed articulation detection (V0 treats all edges as undirected; V1 preserves this)
- Does NOT change what constitutes an articulation point — only how they are found
- Directed articulation detection is deferred to V2

### Interaction with other components
- **Enables [4] Multi-seed robustness:** Without Tarjan's, sweeps on real graphs are too slow for multi-seed runs
- **Enables [5] Real trace validation:** Real agent logs produce graphs with 500–5000 nodes
- **Enables [6] Threshold selection:** Calibration requires many sweeps; O(V+E) makes this feasible
- **Independent of [2] Semantic retrieval** and **[3] Provenance redesign**

### Expected impact
- **On cliff behaviour:** None. The set of articulation points is identical; only detection speed changes.
- **On product system:** Removes the ~500-node ceiling. Tarjan removes the articulation-detection bottleneck and makes larger real-world graphs feasible, but end-to-end practical scale must still be validated after retrieval and calibration costs are included. Sweep time for a 1000-node graph drops from minutes to <1 second.

---

## 4.2 Semantic Retrieval

### Problem (from V0)
V0 uses keyword overlap × salience for retrieval. This is a bag-of-words match with no stemming, no synonym expansion, no semantic understanding. The V0 report explicitly states this produces a "structural lower bound" on fidelity — real retrieval would perform better. However, Run 002 showed that keyword heterogeneity in real data causes the cliff to shift earlier (θ=0.40 vs 0.55), partly because diverse vocabulary defeats exact-match retrieval. The fidelity curves observed in V0 are therefore artifacts of the retrieval method as much as the compression itself.

### Chosen Approach
Replace `keyword_overlap()` in `retrieve.py` with cosine similarity on sentence embeddings. Use a lightweight, local embedding model (e.g., `all-MiniLM-L6-v2` via `sentence-transformers`, ~80MB). Embeddings are computed once per node label and cached on the `Node` dataclass as an optional `embedding: list[float] | None` field.

Retrieval scoring becomes: `cosine_similarity(query_embedding, node_embedding) × salience`. The topology bonus for stubs is preserved: `0.5 × max(neighbour_scores)`.

Reconstruction confidence uses the same formula as V0 but with embedding-based scoring for the ideal set.

### Why this approach
- V0's fidelity curves are confounded by keyword limitations. Embedding-based retrieval isolates the compression effect from the retrieval method effect.
- `all-MiniLM-L6-v2` runs locally, requires no API calls, is deterministic (given fixed model weights), and adds ~200ms per 1000 nodes for embedding computation (one-time cost).
- The alternative — hybrid keyword + semantic — adds complexity without scientific benefit. V1 needs clean fidelity curves; hybrid retrieval would introduce tuning parameters that confound the measurement.
- Full LLM-based retrieval is rejected: non-deterministic, expensive, and would make sweep experiments impractical.

### Boundaries
- Does NOT change the compression algorithm. Compression still operates on salience scores derived from structural properties (recency, degree, edge contribution). Embeddings are used only for retrieval scoring.
- Does NOT make the system dependent on a specific model. The embedding function is injected as a callable; the default is `all-MiniLM-L6-v2` but any function `str → list[float]` works.
- Does NOT add online learning or fine-tuning. Embeddings are static.
- LLM-based reconstruction (generating text from stubs) is deferred to V2.

### Interaction with other components
- **Impacts [3] Provenance redesign:** The new fidelity-weighted provenance metric depends on retrieval quality. Semantic retrieval makes fidelity scores more meaningful.
- **Impacts [5] Real trace validation:** Semantic retrieval will produce different cliff locations on real data. Validation must be re-run with embedding-based retrieval.
- **Independent of [1] Tarjan's** and **[4] Multi-seed robustness**
- **Potential conflict with determinism:** Embedding models are deterministic given fixed weights, but model version changes could shift results. Mitigation: pin model version in `requirements.txt`.

### Expected impact
- **On cliff behaviour:** The cliff will likely shift. Semantic retrieval will recover more relevant nodes at moderate thresholds (higher fidelity pre-cliff), but the compression boundary should still exist because it is fundamentally a structural phenomenon (mass node removal in the salience dense band). The boundary location, shape, and sharpness must be re-measured. Embedding similarity is continuous and may smooth the transition from a step to a steep slope — this changes the operating point strategy but not the existence of the boundary.
- **On product system:** Fidelity curves become representative of real retrieval quality, making the operating point recommendations directly applicable to production systems.

---

## 4.3 Provenance Coverage Redesign

### Problem (from V0)
Provenance coverage is defined as `stub_count / (stub_count + dropped_count)`. This metric collapses to <0.10 almost immediately because articulation points are structurally rare (7/102 = 6.9% in synthetic, 78/344 = 22.7% in real). The provenance cliff at θ=0.05 is an artifact of this definition, not a meaningful quality signal. The V0 report explicitly calls this out: "provenance coverage as currently defined is not a useful quality signal — it measures structural rarity, not information preservation."

### Chosen Approach
Replace the metric with **fidelity-weighted provenance coverage**:

```
fidelity_provenance = Σ fidelity_contribution(stub_i) / Σ fidelity_contribution(all_removed_j)
```

Where `fidelity_contribution(node)` is the retrieval score that node would have received in the uncompressed graph for the current query set. This measures: *of the retrievable information that was removed, how much is still accessible via stubs?*

Implementation:
- `CompressionMetrics` gains a new field: `fidelity_provenance_coverage: float`
- The existing `provenance_coverage` field is retained as `structural_provenance_coverage` for backwards compatibility and continued measurement
- `fidelity_provenance_coverage` is computed during `reconstruction_confidence()` since it requires the query set

### Why this approach
- Directly addresses the V0 observation: the metric should measure information preservation, not structural rarity
- Uses the existing retrieval scoring infrastructure — no new computation beyond what `reconstruction_confidence()` already performs
- The alternative — expanding stub creation to non-articulation nodes — would change compression behavior and potentially invalidate the cliff. The metric redesign isolates the measurement problem from the compression mechanism.

### Boundaries
- Does NOT change which nodes become stubs (still only articulation points below threshold)
- Does NOT change stub structure (still: id + original_edges + provenance_ref)
- Does NOT create "soft stubs" or "partial stubs" — deferred to V2
- The metric is query-dependent; a query-independent variant (averaged across a representative query distribution) is deferred

### Interaction with other components
- **Depends on [2] Semantic retrieval:** The fidelity contribution scores are only meaningful with realistic retrieval. Under keyword overlap, many nodes have zero retrieval contribution, making the weighted metric degenerate.
- **Independent of [1] Tarjan's**, **[4] Multi-seed**, **[6] Threshold selection**
- **Interacts with [5] Real trace validation:** The new metric must be validated on real data to confirm it produces meaningful signals

### Expected impact
- **On cliff behaviour:** Does not change the cliff (it's a measurement change, not a mechanism change). However, the provenance cliff will likely shift later — the fidelity-weighted metric should show meaningful stub coverage well into the operating window, since stubs at bridge nodes have high fidelity contribution.
- **On product system:** Provides an actionable quality signal. A system can monitor fidelity-weighted provenance coverage and trigger cold-storage retrieval when it drops below a configured threshold.

---

## 4.4 Multi-Seed Robustness

### Problem (from V0)
All V0 results are from single seeds/corpora. Run 001 uses seed=42. Run 002 uses a single real document. Run 003 showed that smaller corpora don't always exhibit a detectable cliff, and Run 004 showed the cliff location is weight-sensitive. There is no statistical confidence in the cliff location — it could be an artifact of the specific topology generated by seed 42, or the specific vocabulary of HCE-CONSTITUTION.md.

### Chosen Approach
Implement a **cliff distribution estimator** that runs N sweeps (default N=20) across varied seeds and reports:

- `cliff_location`: mean ± std for each cliff type (semantic, topology, provenance)
- `cliff_sharpness`: mean max single-step fidelity drop across seeds
- `cliff_confidence`: fraction of seeds where a cliff was detected at all
- `safe_operating_bound`: the lowest cliff location observed across all seeds (conservative bound)

Output is a `CliffProfile` dataclass containing these statistics plus the raw per-seed data.

Implementation: A new function `calibrate_cliff_profile(graph_generator, n_seeds, ...)` in a new module `src/holomem/calibrate.py`. The generator is a callable `(seed: int) → HolomemGraph` — for synthetic graphs, this is `make_synthetic_graph`; for real data, this is a parameterized ingest function.

### Synthetic seeds vs real-corpus resamples

Multi-seed robustness has two distinct modes depending on the data source:

- **Synthetic graphs:** The seed parameter controls random graph generation. Each seed produces a different topology. This directly measures cliff sensitivity to topology variation.
- **Real corpora:** Real traces do not have seeds — a given corpus produces a single deterministic graph. For real corpora, multi-seed robustness is approximated via **deterministic resampling protocols**: chunk-level bootstraps (random subsets of log lines with replacement), segmented subgraph sampling (contiguous session segments), or document-subset resampling (for multi-file corpora). These resamples measure cliff sensitivity to corpus composition rather than topology generation.

The `calibrate_cliff_profile()` function accepts a `graph_generator` callable. For synthetic data, this callable wraps `make_synthetic_graph(seed=n)`. For real data, it wraps a resampling function that produces variant subgraphs from the same corpus. The `CliffProfile` output is agnostic to the generation method.

### Why this approach
- Directly addresses the single-seed limitation
- Produces a conservative operating bound (the lowest observed cliff) which is the correct input for production safety margins
- The alternative — analytical cliff prediction from graph properties — requires theory that doesn't exist yet. Empirical measurement is the honest approach given the current state of knowledge.
- 20 seeds × 21 threshold steps = 420 sweep points. With Tarjan's algorithm, this runs in <30 seconds for 500-node graphs.

### Boundaries
- Does NOT predict cliff location from graph properties (empirical only)
- Does NOT model cliff sensitivity analytically
- Does NOT perform Bayesian estimation or confidence interval narrowing — simple descriptive statistics only
- Analytical cliff prediction is deferred to V2 once enough empirical data exists

### Interaction with other components
- **Depends on [1] Tarjan's:** Multi-seed sweeps on real-scale graphs require O(V+E) articulation detection
- **Feeds into [6] Threshold selection:** The cliff profile is the calibration input for adaptive threshold selection
- **Independent of [2] Semantic retrieval** (can run with either keyword or embedding retrieval)
- **Independent of [3] Provenance redesign** (measures all cliff types independently)

### Expected impact
- **On cliff behaviour:** Quantifies cliff stability. If the cliff location has high variance across seeds, this tells us the cliff is topology-sensitive and per-graph calibration is essential. If variance is low, a fixed threshold per graph class is sufficient.
- **On product system:** Provides the statistical foundation for setting safety margins. A production system can say "compress up to θ=X with 95% confidence that fidelity stays above Y" based on the cliff distribution.

---

## 4.5 Real Memory Trace Validation

### Problem (from V0)
V0's synthetic graphs have a controlled cluster-bridge topology that may bias results toward bridge-aware strategies. Run 002 validated the cliff on one real document (HCE-CONSTITUTION.md, 344 nodes), but the assumptions doc warns: "results should not be generalised to arbitrary memory topologies without validation." Run 003 showed smaller corpora don't always trigger the cliff heuristic. The cliff's existence and location in real agent conversation memory (not static documents) is unconfirmed.

### Chosen Approach
Build a **real trace ingestion pipeline** that processes actual agent conversation logs into HolomemGraphs, then runs the multi-seed calibration to produce cliff profiles for each corpus type.

Target corpora (from HANDOFF.md):
1. `hce-paper.md` — 1150 nodes (requires Tarjan's)
2. Multi-file concatenation: `HCE-CONSTITUTION.md` + `HCE-INDEX.md` + `HCE-ROADMAP.md`
3. OpenClaw session logs: `phase0-messages.json` (130KB agent conversation)
4. MCP tool call logs: `context-lens/test-real.jsonl`

Implementation: Extend `ingest.py` with parsers for JSON message arrays (OpenClaw format) and JSONL tool call logs. The existing `build_graph_from_logs()` handles plain text; new functions `build_graph_from_messages(messages)` and `build_graph_from_tool_calls(calls)` handle structured formats.

Each corpus produces a cliff profile via `calibrate_cliff_profile()`. The profiles are compared to establish whether cliff behaviour generalises across corpus types.

### Real-data resampling protocol

Real corpora do not naturally have seeds. To produce cliff distributions from a single real corpus, the following deterministic resampling protocols are supported:

1. **Chunk-level bootstrap:** Sample N subsets of log lines (with replacement), build a graph from each subset, run a threshold sweep on each. Measures sensitivity to corpus composition.
2. **Segmented subgraph sampling:** Divide the corpus into contiguous session segments (e.g., by time gap or turn boundary), build subgraphs from segment combinations, sweep each. Measures sensitivity to session coverage.
3. **Document-subset resampling:** For multi-file corpora, build graphs from document subsets (leave-one-out, random subsets). Measures sensitivity to document mix.
4. **Corpus-family calibration:** When multiple related corpora exist (e.g., several OpenClaw sessions), treat each corpus as one "seed" in the cliff distribution. Measures cross-corpus generalisability.

The chosen protocol depends on corpus structure. For single-document corpora (e.g., `hce-paper.md`), chunk-level bootstrap is the default. For multi-file corpora, document-subset resampling is preferred. For corpus families, corpus-family calibration is preferred.

All resampling is deterministic given a fixed random state, preserving reproducibility.

### Why this approach
- Uses data that already exists in the project's ecosystem (no synthetic generation)
- Tests the specific failure mode V0 couldn't address: does the cliff exist in real agent conversations, not just static documents?
- The alternative — using public datasets (e.g., MultiWOZ, PersonaChat) — would test a different domain. The goal is to validate for Pensaer's actual use case.

### Boundaries
- Does NOT define a universal cliff location. The goal is to confirm cliff existence and measure per-corpus variation.
- Does NOT handle streaming/incremental ingestion (batch only)
- Does NOT validate against production GraphContext graphs (requires integration work beyond V1)
- Streaming ingestion is deferred to V2

### Interaction with other components
- **Depends on [1] Tarjan's:** The 1150-node corpus requires O(V+E)
- **Depends on [2] Semantic retrieval:** Cliff profiles on real data are only meaningful with realistic retrieval
- **Uses [4] Multi-seed robustness:** Cliff profiles rather than point estimates; real-data resampling feeds the same `CliffProfile` pipeline as synthetic multi-seed
- **Independent of [3] Provenance redesign** and **[6] Threshold selection** (those consume the output but don't affect validation)

### Expected impact
- **On cliff behaviour:** Confirms or refutes the generalisation hypothesis. If the cliff exists across all corpus types with consistent failure ordering, V1 has strong empirical grounding. If some corpus types don't exhibit a cliff, that constrains the system's applicability.
- **On product system:** Produces the corpus-specific cliff profiles that drive adaptive thresholding in production.

---

## 4.6 Adaptive Thresholding

### Problem (from V0)
V0 uses a single global threshold for all compression decisions. The "sweet spot" (θ=0.45 synthetic, θ=0.35 real) is manually chosen. Run 004 showed the cliff location ranges from 0.35 to 0.80 depending on salience weights alone. A fixed threshold cannot be safe across different graphs.

### Chosen Approach
Implement **per-graph adaptive threshold selection** using the cliff profile from [4].

The default method uses a **conservative percentile** of the observed cliff distribution:

```python
def select_threshold(cliff_profile: CliffProfile, 
                     method: str = "percentile",
                     percentile: float = 10.0,
                     safety_margin: float = 2.0) -> float:
    """Select the highest safe threshold for this graph.
    
    Two modes:
    - "percentile" (default, recommended for production):
        Uses the p-th percentile of observed cliff locations.
        theta_safe = percentile(cliff_distribution, 10)
        
    - "sigma" (optional, for research analysis):
        Uses mean minus safety_margin standard deviations.
        theta_safe = mean_cliff - safety_margin * cliff_std
    """
    if method == "percentile":
        return max(np.percentile(cliff_profile.cliff_locations, percentile), 0.0)
    elif method == "sigma":
        return max(cliff_profile.cliff_mean - safety_margin * cliff_profile.cliff_std, 0.0)
```

**Why percentile-based (default):** The previous formulation (`safe_operating_bound - safety_margin * cliff_std`) subtracted sigma from the *minimum* observed cliff, double-counting conservatism. The minimum is already an extreme value; subtracting multiple sigmas from it can produce a threshold that is unnecessarily small and commercially useless. The 10th percentile is a single, interpretable, conservative bound that does not double-count.

**Why sigma-based (optional):** Mean-minus-sigma is useful for research analysis where explicit confidence interval reasoning is needed. It should not be the production default because it depends on distributional assumptions (approximate normality) that may not hold for cliff distributions.

Deployment profiles using the percentile method:
- **Conservative** (percentile=5): for critical agent memory
- **Balanced** (percentile=10): default
- **Aggressive** (percentile=25): for memory-constrained deployments

The threshold is computed once during calibration and stored with the graph. Runtime compression uses this pre-computed threshold — no per-call computation.

### Why this approach
- Directly uses the empirical cliff profile rather than heuristic rules
- The percentile method is easy to explain in product terms: "we compress up to the point where 90% of observed cliff locations are above our threshold"
- The alternative — per-node-type thresholds (episodes at one threshold, entities at another) — is tempting but V0 provides no evidence that node-type-specific thresholds improve cliff behaviour. This is deferred until empirical evidence exists.
- The alternative — online threshold adjustment based on fidelity monitoring — adds runtime complexity and feedback loop instability. Offline calibration with a fixed threshold is simpler and more predictable.

### Boundaries
- Does NOT implement per-node-type thresholds
- Does NOT implement online threshold adjustment
- Does NOT change the salience scoring formula (recency/degree/edge weights remain as-is)
- Per-node-type thresholds and online adjustment are deferred to V2

### Interaction with other components
- **Depends on [1] Tarjan's:** Calibration sweeps need to run fast
- **Depends on [4] Multi-seed robustness:** The cliff profile is the input
- **Uses [5] Real trace validation:** Cliff profiles from real data provide the calibration data
- **Interacts with V0 safety.py:** The existing `SafetyZone` classifier (`classify_safety()`) already uses σ-relative zones. The sigma-based research mode produces the σ estimate that feeds the safety classifier; the percentile-based production mode provides a direct safe threshold.
- **Independent of [2] Semantic retrieval** and **[3] Provenance redesign** (those improve measurement quality but don't change the threshold selection mechanism)

### Expected impact
- **On cliff behaviour:** Does not change the cliff (it's a selection mechanism, not a compression mechanism). Ensures the system operates below the cliff with calibrated confidence.
- **On product system:** Eliminates manual threshold tuning. A production system receives a graph, runs calibration (once, offline), and gets a safe operating threshold. Compression is then a single function call with the pre-computed threshold.

---

# 5. Interaction Matrix

|  | 1. Tarjan | 2. Semantic | 3. Provenance | 4. Multi-seed | 5. Real Trace | 6. Adaptive |
|---|---|---|---|---|---|---|
| **1. Tarjan** | — | Independent | Independent | **Enables** | **Enables** | **Enables** |
| **2. Semantic** | Independent | — | **Reinforcing** | Independent | **Reinforcing** | Independent |
| **3. Provenance** | Independent | **Depends on** | — | Independent | Reinforcing | Independent |
| **4. Multi-seed** | **Requires** | Independent | Independent | — | Reinforcing | **Feeds into** |
| **5. Real Trace** | **Requires** | **Requires** | Independent | **Uses** | — | Feeds into |
| **6. Adaptive** | **Requires** | Independent | Independent | **Requires** | Uses | — |

### Key relationships:
- **Tarjan [1] is the enabler.** It has no dependencies and enables [4], [5], [6]. It must be built first.
- **Semantic retrieval [2] and Provenance [3] are a reinforcing pair.** Provenance redesign is only meaningful with realistic retrieval scores; semantic retrieval makes fidelity-weighted provenance meaningful.
- **Multi-seed [4] → Adaptive [6] is a pipeline.** Multi-seed produces cliff profiles; adaptive thresholding consumes them.
- **Real trace [5] is the validation gate.** It depends on [1] and [2] and uses [4]. It must run before [6] can be deployed with confidence.

### Measurement tensions:
No hard architectural conflicts, but there are measurement tensions that require re-baselining:

**a) Semantic Retrieval vs V0 Comparability.** Embedding retrieval improves realism but changes cliff sharpness, failure ordering, and comparability to V0 numbers. V1 cliff locations under embedding retrieval will not be directly comparable to V0 keyword-overlap cliff locations. Both must be reported; V0 keyword results are retained as the structural lower bound.

**b) Adaptive Thresholding vs Statistical Variance.** If multi-seed variance is high, adaptive thresholding becomes less actionable — a wide cliff distribution produces a very conservative (low) safe threshold that may waste most of the compression headroom. The percentile-based approach mitigates this relative to min-minus-sigma, but does not eliminate the fundamental tension between safety and utility when cliff variance is large.

---

# 6. Execution Order

### Phase 1: Foundation (must build first)

**[1] Tarjan's Algorithm**
- *Scientific dependency:* None. Pure algorithm replacement.
- *Product dependency:* Blocks everything that requires graphs >500 nodes.
- *Effort:* Small. ~100 lines of code + cross-validation tests.
- *Validation:* Output must be identical to naive method on all existing test graphs.

**[2] Semantic Retrieval**
- *Scientific dependency:* None (improves measurement quality but doesn't depend on other changes).
- *Product dependency:* Fidelity curves with keyword overlap are not representative of real systems.
- *Effort:* Medium. New dependency (`sentence-transformers`), embedding caching, scoring rewrite.
- *Validation:* Re-run Run 001 and Run 002 with embedding retrieval. Confirm cliff still exists. Record new cliff locations.

**Rationale:** [1] and [2] are independent of each other and have no dependencies. They can be built in parallel. Both are prerequisites for later phases.

### Phase 2: Measurement

**[3] Provenance Coverage Redesign**
- *Scientific dependency:* [2] (fidelity-weighted metric needs realistic retrieval scores).
- *Product dependency:* Current metric is misleading; must fix before publishing operating recommendations.
- *Effort:* Small. Metric computation change + new field on `CompressionMetrics`.
- *Validation:* Provenance cliff should shift later. Verify the new metric produces meaningful signal across the operating window (not just at extremes).

**[4] Multi-Seed Robustness**
- *Scientific dependency:* [1] (multi-seed sweeps must be fast).
- *Product dependency:* Single-seed results cannot support production safety claims.
- *Effort:* Medium. New `calibrate.py` module, `CliffProfile` dataclass, statistical summary, resampling protocols for real data.
- *Validation:* Run 20-seed calibration on synthetic graphs. Report cliff location distribution. If std > 0.10, cliff is highly topology-sensitive; if std < 0.03, fixed thresholds per graph class are viable.

**Rationale:** [3] and [4] can be built in parallel. [3] depends on [2]; [4] depends on [1]. Both are needed before Phase 3.

### Phase 3: Deployment Readiness

**[5] Real Trace Validation**
- *Scientific dependency:* [1] (scale), [2] (realistic retrieval), [4] (statistical rigour + resampling protocols).
- *Product dependency:* Cliff must be confirmed in actual agent conversations before production use.
- *Effort:* Medium. JSON/JSONL parsers + corpus-specific calibration runs + resampling protocol implementation.
- *Validation:* Cliff profiles for 3+ corpus types. Failure ordering confirmed or documented as violated.

**[6] Adaptive Thresholding**
- *Scientific dependency:* [4] (cliff profiles), [5] (real data profiles).
- *Product dependency:* Manual threshold selection is not viable in production.
- *Effort:* Small. `select_threshold()` is ~15 lines; integration with safety classifier is straightforward.
- *Validation:* Selected threshold must be below the cliff for all tested corpora. Safety zone classifier must report SAFE or APPROACHING (never DANGER or CRITICAL) at the selected threshold.

**Rationale:** [5] and [6] can be partially parallelised (adaptive threshold logic can be built while validation runs are in progress), but [6] cannot be validated without [5]'s results.

---

# 7. Risk Analysis

### [1] Tarjan's Algorithm
- **Could invalidate V0?** No. The algorithm produces the same set of articulation points. Only speed changes.
- **Instability risk:** Low. Tarjan's is well-understood. The only risk is implementation bugs, mitigated by cross-validation against the naive method.
- **Re-measurement required:** No. Cliff results are unchanged.

### [2] Semantic Retrieval
- **Could invalidate V0?** Partially. Fidelity curves will change. The cliff might move, soften, or (unlikely) disappear. V0's specific numbers (θ=0.55 synthetic, θ=0.40 real) will no longer apply.
- **Instability risk:** Medium. Embedding model choice affects results. Different models produce different similarity scores, which could shift the cliff location. Mitigation: pin model version; report model identity in all results.
- **Re-measurement required:** Yes. All cliff locations must be re-measured with embedding retrieval. V0 keyword results should be retained as the structural lower bound.

### [3] Provenance Coverage Redesign
- **Could invalidate V0?** No. The compression mechanism is unchanged; only the measurement is redefined.
- **Instability risk:** Low. The metric is a straightforward computation.
- **Re-measurement required:** Yes (the provenance cliff will shift). But this is expected and desired.

### [4] Multi-Seed Robustness
- **Could invalidate V0?** Yes, if the cliff location variance is very high. If the cliff location varies by ±0.15 across seeds, then V0's point estimates (0.55, 0.40) are within noise rather than signal. This would not invalidate the cliff's existence but would undermine specific operating point recommendations.
- **Instability risk:** Low. Descriptive statistics are straightforward.
- **Re-measurement required:** This IS the re-measurement.

### [5] Real Trace Validation
- **Could invalidate V0?** Yes, if real agent conversations don't exhibit a cliff. Run 002 and 003 suggest the cliff exists in static documents but may be undetectable in smaller corpora. Agent conversations may have different topology characteristics (more temporal chains, fewer entities) that produce smoother degradation curves.
- **Instability risk:** Medium. Different corpus types may require different cliff detection heuristics. Run 005 already showed that DROP and KEEP strategies produce gradual decay that the current heuristic misses.
- **Re-measurement required:** This IS the measurement. The cliff heuristic (currently: single-step drop >0.15) may need to be extended with the gradient detector already implemented in V0's `detect_cliff()` (gradient window, cumulative drop threshold).

### [6] Adaptive Thresholding
- **Could invalidate V0?** No. It's a selection mechanism, not a compression change.
- **Instability risk:** Low, assuming cliff profiles are reliable. Risk: if cliff profiles have high variance ([4]) or don't generalise across corpora ([5]), the adaptive threshold may be either too conservative (wasting compression headroom) or too aggressive (operating near the cliff).
- **Re-measurement required:** Validation runs on each corpus type.

---

# 8. Open Questions

1. **Does the cliff exist in real agent conversation memory?** Run 002 confirmed it in a static document. Agent conversations have different topology (more sequential, fewer entity hubs). This is the highest-priority empirical question and must be answered in Phase 3.

2. **How does embedding-based retrieval affect cliff sharpness?** V0's keyword retrieval may exaggerate cliff sharpness because it has binary hit/miss behaviour. Embedding similarity is continuous and may smooth the transition. If the cliff becomes a gradual slope rather than a step, the operating point strategy changes fundamentally. This is acknowledged in Invariant 1: the compression boundary must remain measurable, but its shape may change.

3. **Is the failure ordering (provenance → topology → semantics) preserved under semantic retrieval?** The ordering was confirmed under keyword retrieval. Embedding-based scoring may change which nodes are "retrievable," potentially shifting the semantic cliff relative to the topology cliff.

4. **What is the minimum graph size for cliff detection?** Run 003 showed that smaller corpora (150–252 nodes) don't trigger the cliff heuristic. Is this because the cliff genuinely doesn't exist at small scale, or because the heuristic is too conservative? The gradient cliff detector may resolve this.

5. **Should salience scoring incorporate embeddings?** V1 preserves V0's structural salience (recency/degree/edge). But if embeddings are available, semantic importance could augment salience scoring. This is tempting but would conflate retrieval quality with compression policy. Deferred pending empirical evidence.

---

# 9. Final Architecture Summary

**Holomem V1 is a calibrated compression engine for graph-structured agent memory.**

It differs from V0 in three essential ways:

1. **It scales.** Tarjan's algorithm removes the ~500-node ceiling and the articulation-detection bottleneck. Larger real-world graphs become feasible, but end-to-end practical scale must still be validated after retrieval and calibration costs are included.

2. **It measures accurately.** Embedding-based retrieval produces realistic fidelity curves. Fidelity-weighted provenance coverage measures information preservation, not structural rarity. Multi-seed calibration produces confidence intervals, not point estimates.

3. **It self-calibrates.** Per-graph cliff profiles drive adaptive threshold selection with configurable safety margins. No manual threshold tuning.

What makes V1 scientifically meaningful is that every change is grounded in a specific V0 observation:
- Tarjan's addresses the scale limitation observed in Run 002
- Semantic retrieval addresses the keyword confound noted in the assumptions doc
- Provenance redesign addresses the metric failure identified in the V0 report
- Multi-seed addresses the single-topology limitation
- Real trace validation addresses the synthetic bias concern
- Adaptive thresholding addresses the weight-sensitivity demonstrated in Run 004

What V1 preserves from V0 is more important than what it changes: a measurable compression boundary exists, failure ordering is stable, stubs create the recovery window, and the boundary depends on topology, salience, and strategy. These are the invariants that make the system scientifically useful rather than just another compression heuristic.

**In production:** A deployment receives a graph, runs offline calibration (once, ~30 seconds for current-scale graphs), gets a safe threshold, and compresses inline. The compressed graph preserves topological connectivity, retains provenance references for stub reconstruction, and operates with calibrated confidence below the compression boundary.