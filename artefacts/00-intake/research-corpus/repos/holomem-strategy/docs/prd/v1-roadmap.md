# Holomem V1 — Technical Roadmap PRD

**Date:** 18 March 2026  
**Source:** `holomem-v0/docs/architecture/holomem-v1-spec.md` (approved)  
**Owner:** Pensaer AI Ltd  
**Status:** Execution-ready

---

# 1. Overview

Holomem V1 is a production-oriented calibration and compression engine for graph-structured agent memory. It extends the V0 research harness — which proved that SCC-style compression exhibits a measurable phase transition (the compression cliff) with a stable failure ordering — into a system that can operate on real agent memory graphs at scale with calibrated confidence.

V1 exists because V0, while scientifically valid, has five concrete limitations that block production use: a ~500-node scaling ceiling from naive articulation detection, unrealistic fidelity curves from keyword-overlap retrieval, a provenance metric that measures structural rarity rather than information preservation, single-seed results with no statistical grounding, and manually chosen global thresholds.

V1 makes six targeted changes to address these limitations. It does not redesign the compression mechanism, change the graph data model, or introduce new theoretical constructs. The `HolomemGraph → CompressedGraph` interface contract is preserved. The V0 invariants — measurable compression boundary, stable failure ordering (provenance → topology → semantics), boundary behaviour remaining measurable across topology, salience-weight configurations, and compression strategies even when location shifts, and stub-created semantic recovery window — remain the scientific foundation. Embeddings affect retrieval only; compression and salience scoring remain structurally defined. All V1 changes require re-baselining of cliff behaviour before prior operating claims are carried forward.

For product: V1 enables a deployment to receive a graph, run offline calibration (~30 seconds at current scale), obtain a safe operating threshold, and compress inline with calibrated confidence below the compression boundary. These calibration outputs are the inputs a future `ContextSafetyController` will use to choose and enforce safe compression operating points.

---

# 2. Objectives

1. **Remove the articulation-detection scaling bottleneck.** Replace O(V·(V+E)) naive detection with O(V+E) Tarjan's algorithm, eliminating the ~500-node ceiling that blocked Run 002 on `hce-paper.md` (1150 nodes).

2. **Produce realistic retrieval fidelity curves.** Replace keyword-overlap retrieval with embedding-based similarity so that fidelity measurements reflect real retrieval quality rather than bag-of-words artifacts.

3. **Redesign provenance measurement.** Replace structural provenance coverage (`stub_count / (stub_count + dropped_count)`) with fidelity-weighted provenance coverage that measures information preservation.

4. **Measure cliff stability statistically.** Produce cliff location distributions across multiple seeds and resamples instead of point estimates from single runs.

5. **Validate the compression cliff on real agent memory traces.** Confirm cliff existence, location, and failure ordering on actual agent conversation logs (not just static documents).

6. **Replace manual threshold selection with calibrated adaptive thresholding.** Implement per-graph threshold selection driven by empirical cliff profiles with configurable safety margins.

---

# 3. Scope

## In Scope

The six approved V1 workstreams:

1. **Tarjan articulation detection** — O(V+E) drop-in replacement for naive O(V·(V+E)) algorithm
2. **Semantic retrieval** — embedding-based cosine similarity replacing keyword overlap
3. **Provenance coverage redesign** — fidelity-weighted metric replacing structural ratio
4. **Multi-seed robustness** — cliff distribution estimation across seeds and resamples
5. **Real memory trace validation** — cliff profiles on actual agent conversation corpora
6. **Adaptive thresholding** — percentile-based per-graph threshold selection from cliff profiles

## Out of Scope

Explicitly deferred per the V1 spec:

- **Directed articulation detection** — V0 treats all edges as undirected; V1 preserves this. Deferred to V2.
- **LLM-based reconstruction** — generating text from stubs. Deferred to V2.
- **Online threshold adjustment** — runtime feedback loop for threshold adaptation. Deferred to V2.
- **Per-node-type thresholds** — episodes at one threshold, entities at another. No V0 evidence supports this. Deferred.
- **Analytical cliff prediction** — predicting cliff location from graph properties. Requires theory that does not exist yet. Deferred to V2.
- **Streaming ingestion** — incremental/online graph building. V1 is batch only. Deferred to V2.
- **Production UI** — V1 is calibration/engine work, not a user-facing product.
- **Soft stubs / partial stubs** — deferred to V2.
- **Salience scoring changes** — recency/degree/edge weights remain as-is. Embedding-augmented salience deferred.
- **Hybrid keyword + semantic retrieval** — adds confounding tuning parameters. V1 uses pure embedding retrieval for clean measurement.
- **Query-independent provenance metric** — averaged across representative query distribution. Deferred.

---

# 4. Workstreams

---

## Workstream 1: Tarjan Articulation Detection

### Purpose

V0's articulation point detection is O(V·(V+E)). Run 002 could not process `hce-paper.md` (1150 nodes) — it stalls. The ~500-node ceiling blocks all scaling experiments and makes V0 unusable for real agent memory graphs, which routinely reach thousands of nodes.

### Implementation tasks

1. Implement `tarjan_articulation_points()` on `HolomemGraph` in `src/holomem/graph.py`. Single DFS pass, O(V+E) time, O(V) space.
2. Rename existing method to `_naive_articulation_points()` and retain for cross-validation.
3. Update `articulation_points()` to call the Tarjan implementation as primary.
4. Add cross-validation tests: Tarjan output == naive output on all existing test graphs.
5. Add performance test: 1000-node graph completes articulation detection in <1 second.
6. Verify all existing V0 tests pass without modification.

### Dependencies

None. This workstream has no dependencies on other V1 components.

### Acceptance criteria

- `tarjan_articulation_points()` returns identical results to `_naive_articulation_points()` on every graph in the test suite.
- Articulation detection on a 1000-node graph completes in <1 second.
- All existing tests pass without modification.
- No changes to the graph data model (`Node`, `Edge`, `HolomemGraph`).

### Deliverables

- Updated `src/holomem/graph.py` with `tarjan_articulation_points()` and `_naive_articulation_points()`
- Cross-validation test suite in `tests/test_graph.py`
- Performance benchmark test

### Risks

- **Implementation bugs in DFS tracking.** Mitigation: cross-validation against the naive method on all existing test graphs and edge cases (single node, tree graph, fully connected graph, disconnected graph).
- **Risk level:** Low. Tarjan's is a textbook algorithm.

### Validation

- Cross-validation: Tarjan output == naive output on all test fixtures including `tests/fixtures/small_graph.json` and programmatically generated edge cases.
- Re-run Run 001 and Run 002 experiments. Cliff results must be numerically identical.
- Run articulation detection on `hce-paper.md` (1150 nodes) to confirm the ceiling is removed.

---

## Workstream 2: Semantic Retrieval

### Purpose

V0 uses keyword overlap × salience for retrieval. This is a bag-of-words match with no stemming, synonym expansion, or semantic understanding. The V0 report calls this a "structural lower bound" on fidelity. Run 002 showed keyword heterogeneity in real data shifts the cliff earlier (θ=0.40 vs 0.55) partly because diverse vocabulary defeats exact-match retrieval. V0 fidelity curves are artifacts of the retrieval method as much as the compression.

### Implementation tasks

1. Add `sentence-transformers` dependency (pinned version) to `requirements.txt`.
2. Implement embedding computation function in `src/holomem/retrieve.py`: `compute_embedding(text: str) → list[float]` using `all-MiniLM-L6-v2`.
3. Add optional `embedding: list[float] | None` field to `Node` dataclass in `graph.py`.
4. Implement `embedding_similarity(query: str, node: Node) → float` using cosine similarity.
5. Replace `keyword_overlap()` scoring path with `cosine_similarity(query_embedding, node_embedding) × salience`. Preserve topology bonus for stubs: `0.5 × max(neighbour_scores)`.
6. Make the embedding function injectable as a callable `str → list[float]` for testability and model swapping.
7. Implement embedding caching: compute once per node label, store on `Node`.
8. Update `reconstruction_confidence()` to use embedding-based scoring for the ideal set.
9. Retain keyword-overlap scoring as `_keyword_overlap()` for V0 comparison runs.
10. Pin model version in `requirements.txt` and document model identity in output metadata.

### Dependencies

None. Independent of Tarjan's. Can be built in parallel with Workstream 1.

### Acceptance criteria

- Embedding-based retrieval produces fidelity scores for all nodes in test graphs.
- Retrieval is deterministic given fixed model weights.
- Re-running Run 001 and Run 002 with embedding retrieval produces a measurable compression boundary (cliff may shift location and change shape, but must remain detectable).
- V0 keyword-overlap results are retained and reproducible as baseline.
- Embedding computation for 1000 nodes completes in <5 seconds.

### Deliverables

- Updated `src/holomem/retrieve.py` with embedding retrieval path
- Updated `Node` dataclass with optional embedding field
- Updated `requirements.txt` with pinned `sentence-transformers`
- Keyword-overlap retention as `_keyword_overlap()` for regression comparison
- Re-baselined Run 001 and Run 002 results with both retrieval methods documented

### Risks

- **Cliff disappears under semantic retrieval.** If embedding similarity produces uniformly high retrieval scores, the compression boundary may become unmeasurable. Mitigation: retain keyword-overlap as structural lower bound; if the cliff disappears under embeddings, this is a significant finding that constrains the system's claims.
- **Model version drift.** Different model versions produce different similarity scores. Mitigation: pin model version; document model identity in all results.
- **Embedding model size / download.** `all-MiniLM-L6-v2` is ~80MB. Acceptable for offline calibration; may need consideration for CI.

### Validation

- Re-run Run 001 (synthetic) with embedding retrieval. Record new cliff location, sharpness, failure ordering.
- Re-run Run 002 (HCE-CONSTITUTION.md) with embedding retrieval. Record same.
- Compare embedding vs keyword results side-by-side. Confirm failure ordering (provenance → topology → semantics) is preserved or document violation.
- Confirm compression boundary is measurable under embedding retrieval (Invariant 1).

---

## Workstream 3: Provenance Coverage Redesign

### Purpose

V0's provenance coverage (`stub_count / (stub_count + dropped_count)`) collapses to <0.10 almost immediately because articulation points are structurally rare (7/102 synthetic, 78/344 real). The provenance cliff at θ=0.05 is an artifact of this definition, not a meaningful quality signal. The V0 report explicitly identifies this: "provenance coverage as currently defined is not a useful quality signal."

### Implementation tasks

1. Add `fidelity_provenance_coverage: float` field to `CompressionMetrics` dataclass.
2. Rename existing `provenance_coverage` to `structural_provenance_coverage` for backwards compatibility.
3. Implement fidelity-weighted provenance computation: `Σ fidelity_contribution(stub_i) / Σ fidelity_contribution(all_removed_j)` where `fidelity_contribution(node)` is the retrieval score the node would have received in the uncompressed graph.
4. Integrate computation into `reconstruction_confidence()` since it requires the query set.
5. Update all experiment output to report both metrics.
6. Update existing tests to account for renamed field.

### Dependencies

- **Depends on Workstream 2 (Semantic Retrieval).** Fidelity contribution scores are only meaningful with realistic retrieval. Under keyword overlap, many nodes have zero retrieval contribution, making the weighted metric degenerate.

### Acceptance criteria

- `fidelity_provenance_coverage` produces values in [0, 1] across the threshold sweep.
- The metric produces meaningful signal across the operating window (not just at extremes).
- The provenance cliff shifts later under the new metric compared to V0's structural metric.
- `structural_provenance_coverage` is retained and produces identical results to V0.
- No change to which nodes become stubs or to stub structure.

### Deliverables

- Updated `CompressionMetrics` with both provenance fields
- Updated `reconstruction_confidence()` implementation
- Updated experiment output format
- Test coverage for the new metric

### Risks

- **Metric improves numbers without changing mechanism.** The fidelity-weighted metric may show better provenance scores simply because it weights by retrieval relevance, not because stubs are actually preserving more information. Mitigation: validate that the metric correlates with actual reconstruction quality on held-out queries.
- **Risk level:** Low. This is a measurement change, not a mechanism change.

### Validation

- Run threshold sweep on synthetic graph. Confirm `fidelity_provenance_coverage` produces a later, more informative provenance cliff than `structural_provenance_coverage`.
- Run on HCE-CONSTITUTION.md. Same confirmation.
- Verify `structural_provenance_coverage` matches V0 Run 001 and Run 002 values exactly (regression).

---

## Workstream 4: Multi-Seed Robustness

### Purpose

All V0 results are from single seeds/corpora. Run 001 uses seed=42. Run 002 uses a single real document. There is no statistical confidence in the cliff location — it could be an artifact of the specific topology or vocabulary. Run 004 showed cliff location ranges from 0.35 to 0.80 depending on salience weights. Per-graph calibration requires understanding cliff variance.

### Implementation tasks

1. Create new module `src/holomem/calibrate.py`.
2. Implement `CliffProfile` dataclass containing:
   - `cliff_locations: list[float]` — per-seed cliff locations for each cliff type
   - `cliff_mean: float`, `cliff_std: float`
   - `cliff_sharpness: float` — mean max single-step fidelity drop
   - `cliff_confidence: float` — fraction of seeds where cliff was detected
   - `safe_operating_bound: float` — lowest observed cliff location
   - Raw per-seed data
3. Implement `calibrate_cliff_profile(graph_generator: Callable[[int], HolomemGraph], n_seeds: int = 20, ...) → CliffProfile`.
4. Implement deterministic resampling protocols for real data:
   - Chunk-level bootstrapping (random subsets of log lines with replacement)
   - Segment-level sampling (contiguous session segments or turn windows)
   - Corpus partitioning (document subsets / leave-one-out for multi-file corpora)
   - Corpus-family calibration (multiple related corpora treated as comparable seeds)
5. Ensure the `graph_generator` callable abstraction works for both synthetic seeds and real-data resamples.
6. Add serialization for `CliffProfile` (JSON export for downstream consumption).

### Dependencies

- **Depends on Workstream 1 (Tarjan).** Multi-seed sweeps on real-scale graphs require O(V+E) articulation detection. 20 seeds × 21 threshold steps = 420 sweep points — infeasible without Tarjan's.

### Acceptance criteria

- `calibrate_cliff_profile()` produces a `CliffProfile` for the synthetic graph (seed variation).
- 20-seed calibration on 500-node synthetic graphs completes in <30 seconds.
- `CliffProfile` reports mean, std, confidence, and conservative bound for each cliff type.
- Real trace robustness is implemented via deterministic resampling: chunk-level bootstrapping, segment-level sampling, and corpus partitioning.
- Resampling protocols produce valid variant subgraphs from real corpora.
- All statistics are simple descriptive (no Bayesian estimation, no confidence interval narrowing).

### Deliverables

- `src/holomem/calibrate.py` with `CliffProfile` and `calibrate_cliff_profile()`
- Resampling protocol implementations
- Unit tests for calibration module
- JSON serialization for `CliffProfile`
- 20-seed synthetic calibration results documented

### Risks

- **High cliff variance.** If cliff location std > 0.10, per-graph calibration is essential but adaptive thresholding becomes less actionable (wide distribution → conservative threshold → compressed headroom wasted). Mitigation: the percentile-based threshold method (Workstream 6) mitigates double-counting relative to min-minus-sigma, but does not eliminate the tension.
- **Resampling artifacts.** Bootstrap resampling on small corpora may produce degenerate subgraphs. Mitigation: set minimum subgraph size thresholds.

### Validation

- Run 20-seed calibration on synthetic graphs. Report cliff location distribution. Characterize: if std > 0.10, cliff is highly topology-sensitive; if std < 0.03, fixed thresholds per graph class are viable.
- Run chunk-level bootstrap on HCE-CONSTITUTION.md. Report resampled cliff distribution.
- Confirm `CliffProfile` serialization round-trips correctly.

---

## Workstream 5: Real Memory Trace Validation

### Purpose

V0's synthetic graphs have controlled cluster-bridge topology that may bias results. Run 002 validated the cliff on one real document (344 nodes), but the assumptions doc warns results should not be generalised. Run 003 showed smaller corpora don't always trigger the cliff heuristic. The cliff's existence in real agent conversation memory is unconfirmed.

### Implementation tasks

1. Extend `src/holomem/ingest.py` with `build_graph_from_messages(messages: list[dict]) → HolomemGraph` for JSON message arrays (OpenClaw format).
2. Extend `src/holomem/ingest.py` with `build_graph_from_tool_calls(calls: list[dict]) → HolomemGraph` for JSONL tool call logs.
3. Build ingestion for target corpora:
   - `hce-paper.md` — 1150 nodes (requires Tarjan's)
   - Multi-file concatenation: `HCE-CONSTITUTION.md` + `HCE-INDEX.md` + `HCE-ROADMAP.md`
   - OpenClaw session logs: `phase0-messages.json` (130KB agent conversation)
   - MCP tool call logs: `context-lens/test-real.jsonl`
4. Implement resampling protocol selection logic per corpus type:
   - Single-document → chunk-level bootstrapping (default)
   - Session trace → segment-level sampling
   - Multi-file → corpus partitioning
   - Corpus family → corpus-family calibration
5. Run `calibrate_cliff_profile()` on each corpus to produce cliff profiles.
6. Compare profiles across corpus types to assess cliff generalisation.
7. Document whether failure ordering (provenance → topology → semantics) holds for each corpus.

### Dependencies

- **Depends on Workstream 1 (Tarjan).** The 1150-node corpus requires O(V+E).
- **Depends on Workstream 2 (Semantic Retrieval).** Cliff profiles on real data are only meaningful with realistic retrieval.
- **Uses Workstream 4 (Multi-Seed Robustness).** Cliff profiles rather than point estimates; resampling protocols feed the `CliffProfile` pipeline.

### Acceptance criteria

- Cliff profiles produced for at least 3 corpus types.
- Each profile includes cliff location distribution, sharpness, confidence, and failure ordering assessment.
- Failure ordering is confirmed or documented as violated for each corpus.
- Ingestion parsers handle JSON message arrays and JSONL tool call logs without errors.
- Real trace robustness is explicitly defined through deterministic resampling: chunk-level bootstrapping, segment-level sampling, and corpus partitioning.
- All resampling is deterministic given fixed random state.

### Deliverables

- Extended `src/holomem/ingest.py` with JSON/JSONL parsers
- Cliff profiles for each target corpus (serialized JSON)
- Validation report documenting cliff existence, location, and failure ordering per corpus type
- Resampling protocol implementation integrated with calibration pipeline

### Risks

- **Real agent conversations may not exhibit an abrupt cliff-like transition.** Agent conversations may have different topology characteristics (more temporal chains, fewer entity hubs) producing smoother degradation curves where the detectable degradation boundary is gradual rather than abrupt. Mitigation: extend cliff detection with gradient detector (gradient window, cumulative drop threshold) already prototyped in V0's `detect_cliff()`. If no boundary is detectable under any reasonable detector, document this as a constraint on applicability.
- **Corpus availability.** Target corpora must be accessible at the documented paths. Mitigation: verify corpus availability before starting; document any substitutions.
- **Cliff heuristic insufficiency.** The current heuristic (single-step drop >0.15) may miss gradual decay patterns. Run 005 already showed this with DROP and KEEP strategies. Mitigation: use the multi-detector approach (step, gradient, cumulative).

### Validation

- Produce cliff profiles for each corpus. Compare cliff location distributions across corpus types.
- Confirm or refute: does the cliff exist in real agent conversations?
- Confirm or refute: is the failure ordering preserved across corpus types?
- If the cliff does not exist in some corpus types, document the topological characteristics that differentiate them.

---

## Workstream 6: Adaptive Thresholding

### Purpose

V0 uses a single global threshold manually chosen (θ=0.45 synthetic, θ=0.35 real). Run 004 showed cliff location ranges from 0.35 to 0.80 depending on salience weights alone. A fixed threshold cannot be safe across different graphs.

### Implementation tasks

1. Implement `select_threshold(cliff_profile: CliffProfile, method: str, percentile: float, safety_margin: float) → float` in `src/holomem/calibrate.py` (or a new `src/holomem/threshold.py`).
2. Implement percentile-based method (default, production): `theta_safe = percentile(cliff_distribution, p)`.
3. Implement sigma-based method (optional, research): `theta_safe = mean_cliff - safety_margin * cliff_std`.
4. Define deployment profiles:
   - Conservative (percentile=5): critical agent memory
   - Balanced (percentile=10): default
   - Aggressive (percentile=25): memory-constrained deployments
5. Integrate with `safety.py`: ensure `SafetyZone` classifier reports SAFE or APPROACHING (never DANGER or CRITICAL) at the selected threshold.
6. Store pre-computed threshold with graph metadata for runtime use.

### Dependencies

- **Depends on Workstream 1 (Tarjan).** Calibration sweeps need to run fast.
- **Depends on Workstream 4 (Multi-Seed Robustness).** The cliff profile is the input.
- **Uses Workstream 5 (Real Trace Validation).** Cliff profiles from real data provide calibration data. Workstream 6 cannot be fully validated without Workstream 5 results.

### Acceptance criteria

- `select_threshold()` returns a threshold below the cliff for all tested corpora and deployment profiles.
- `SafetyZone` classifier reports SAFE or APPROACHING (never DANGER or CRITICAL) at the selected threshold across all test corpora.
- Threshold is computed once during calibration (not per-call).
- Percentile and sigma methods both produce valid thresholds.
- Default balanced profile (percentile=10) is validated on synthetic and real data.

### Deliverables

- `select_threshold()` implementation
- Deployment profile configurations
- Integration with `SafetyZone` classifier
- Validation results: threshold vs cliff location for each corpus and profile

### Risks

- **Over-conservative thresholding.** If cliff variance is high, the 10th percentile may be so low that most compression headroom is wasted. Mitigation: provide the aggressive profile (percentile=25) as an option; document the tradeoff between safety and compression efficiency.
- **Percentile instability at small N.** With N=20 seeds, the 5th percentile is the single minimum value. Mitigation: recommend N≥20 for production calibration; document sensitivity.

### Validation

- For each corpus: select threshold with balanced profile, then run compression at that threshold. Verify fidelity is above the cliff.
- For each corpus: verify `SafetyZone` classification at the selected threshold.
- Compare: selected threshold vs manually chosen V0 threshold (θ=0.45 synthetic, θ=0.35 real). Confirm the adaptive method produces a safer or equivalent operating point.

---

# 5. Phase Plan

## Phase 1: Foundation

**Included workstreams:** [1] Tarjan Articulation Detection, [2] Semantic Retrieval

**Rationale:** These two workstreams are independent of each other and have no dependencies on other V1 components. They can be built in parallel. Both are prerequisites for later phases — Tarjan enables all workstreams requiring graphs >500 nodes (Workstreams 4, 5, 6); Semantic Retrieval enables meaningful fidelity measurement (Workstreams 3, 5).

**Exit criteria:**
- Tarjan cross-validated against naive method on all test graphs.
- Tarjan processes 1000+ node graphs in <1 second.
- Embedding retrieval produces fidelity scores for all test graphs.
- Run 001 and Run 002 re-baselined with both keyword and embedding retrieval.
- Compression boundary confirmed as measurable under embedding retrieval.
- Failure ordering assessed under embedding retrieval.
- Cliff behaviour re-baselined before any downstream operating claims are accepted.
- All existing V0 tests pass.

## Phase 2: Measurement

**Included workstreams:** [3] Provenance Coverage Redesign, [4] Multi-Seed Robustness

**Rationale:** Both can be built in parallel. Workstream 3 depends on Workstream 2 (Phase 1); Workstream 4 depends on Workstream 1 (Phase 1). Both produce the measurement infrastructure needed for Phase 3 — the fidelity-weighted provenance metric and cliff distribution estimation.

**Exit criteria:**
- `fidelity_provenance_coverage` produces meaningful signal across the operating window.
- `structural_provenance_coverage` matches V0 values exactly (regression).
- 20-seed synthetic calibration completed with cliff distribution reported.
- `CliffProfile` dataclass and serialization functional.
- Real-data resampling protocols implemented and tested on HCE-CONSTITUTION.md.

## Phase 3: Deployment Readiness

**Included workstreams:** [5] Real Trace Validation, [6] Adaptive Thresholding

**Rationale:** Workstream 5 depends on Workstreams 1, 2, and 4. Workstream 6 depends on Workstreams 1 and 4, and cannot be validated without Workstream 5 results. Workstreams 5 and 6 can be partially parallelised — adaptive threshold logic can be built while validation runs are in progress — but Workstream 6 cannot be fully validated until Workstream 5 produces real-data cliff profiles.

**Exit criteria:**
- Cliff profiles produced for at least 3 real corpus types.
- Failure ordering confirmed or documented as violated for each corpus type.
- `select_threshold()` produces safe thresholds validated against cliff profiles.
- `SafetyZone` classifier reports SAFE or APPROACHING at all selected thresholds.
- End-to-end pipeline: graph → calibration → threshold → compression demonstrated on real data.

---

# 6. Metrics and Success Criteria

### Runtime Performance

- **What it measures:** Articulation detection time as a function of graph size.
- **Why it matters:** V0's O(V·(V+E)) algorithm blocks processing of real agent memory graphs. Tarjan's must remove this ceiling.
- **Target:** Articulation detection in <1 second for 1000-node graphs. Full calibration (20-seed sweep) in <30 seconds for 500-node graphs.

### Graph Size Support

- **What it measures:** Maximum graph size that can be processed end-to-end (ingestion → calibration → compression).
- **Why it matters:** Real agent memory graphs reach thousands of nodes. V0 ceiling was ~500 nodes.
- **Target:** 1150-node graphs (hce-paper.md) processable. 5000-node graphs feasible for articulation detection; end-to-end scale validated after retrieval and calibration costs included.

### Cliff Detectability

- **What it measures:** Whether a measurable compression boundary exists under embedding-based retrieval across corpus types.
- **Why it matters:** The compression boundary is the scientifically meaningful property. If it cannot be detected, V1's operating point recommendations are not grounded.
- **Evaluation rule:** A compression boundary is detected if any reasonable detector (step, gradient, cumulative) identifies a region where fidelity degrades significantly. The detectable degradation boundary may be sharp or gradual. The V0 keyword-overlap cliff is the structural lower-bound reference.

### Cliff Stability / Variance

- **What it measures:** Standard deviation of cliff location across seeds and resamples.
- **Why it matters:** High variance means per-graph calibration is essential. Low variance means fixed thresholds per graph class are viable. Determines how much compression headroom is available after safety margin is applied.
- **Evaluation rule:** Report std for each cliff type. Characterize: std < 0.03 = stable (fixed thresholds viable); std 0.03–0.10 = moderate (per-class calibration needed); std > 0.10 = high (per-graph calibration essential).

### Retrieval Fidelity

- **What it measures:** Quality of retrieval scores under embedding similarity vs keyword overlap.
- **Why it matters:** Fidelity curves must be representative of real retrieval quality for operating point recommendations to be applicable to production systems.
- **Evaluation rule:** Compare fidelity curves (keyword vs embedding) side-by-side for each corpus. Embedding fidelity pre-cliff should be higher than keyword fidelity pre-cliff (reflecting more realistic retrieval). The gap narrows or inverts post-cliff.

### Provenance Quality

- **What it measures:** Whether `fidelity_provenance_coverage` provides a meaningful quality signal across the operating window.
- **Why it matters:** V0's structural metric collapses immediately and is not actionable.
- **Evaluation rule:** The new metric should produce values > 0.10 across a meaningful portion of the operating window (not just at θ < 0.05). It should correlate with actual information preservation (stubs at bridge nodes have higher fidelity contribution).

### Threshold Safety Margin Usefulness

- **What it measures:** The gap between the selected safe threshold and the actual cliff location, and the resulting compression efficiency.
- **Why it matters:** If the safety margin is too large, compression headroom is wasted. If too small, the system operates dangerously close to the cliff.
- **Evaluation rule:** For each corpus and deployment profile, report: selected threshold, cliff location, gap, and compression ratio at the selected threshold. The balanced profile should achieve ≥50% of the compression ratio achievable at the cliff location while remaining safely below it.

---

# 7. Testing Plan

### Unit Tests

- Tarjan articulation detection: correctness on empty graph, single node, tree, cycle, complete graph, disconnected components, existing test fixtures.
- Embedding computation: deterministic output for fixed input, cosine similarity properties.
- Fidelity-weighted provenance: edge cases (no stubs, all stubs, single node removed).
- Cliff profile: statistics computation, serialization round-trip.
- Threshold selection: percentile and sigma methods, edge cases (zero variance, all seeds cliff at same point, no cliff detected).
- Ingestion parsers: JSON message array, JSONL tool call log, malformed input handling.

### Regression Tests Against V0

V1 must not silently invalidate V0. All V1 changes require re-baselining of cliff behaviour against V0 before product claims are carried forward. The following regressions ensure continuity:

- `_naive_articulation_points()` output unchanged on all existing test graphs.
- Tarjan output == naive output on all test graphs (cross-validation).
- `structural_provenance_coverage` matches V0 values for Run 001 and Run 002.
- Keyword-overlap retrieval path (`_keyword_overlap()`) produces unchanged results.
- All existing V0 tests pass without modification.
- Run 001 and Run 002 reproducible with keyword overlap, producing identical cliff locations to V0.

### Calibration Tests

- `calibrate_cliff_profile()` on synthetic graph: 20 seeds, verify statistics are plausible.
- Resampling protocols: verify deterministic output given fixed random state.
- Cliff detection: verify detector identifies known cliffs in controlled test cases.

### Real-Trace Validation Tests

- Each target corpus ingests without error.
- Each corpus produces a graph with expected approximate node count.
- Cliff profile produced for each corpus with documented results.
- Failure ordering assessed and documented for each corpus.

### Performance Tests

- Tarjan on 1000-node graph: <1 second.
- Full 20-seed calibration on 500-node graph: <30 seconds.
- Embedding computation for 1000 nodes: <5 seconds.

---

# 8. Deployment / Integration Plan

### What remains in holomem-v0

All V1 implementation work occurs in the `holomem-v0` codebase (`src/holomem/`). V1 is an extension of the existing research harness, not a separate system. The following modules are modified or added:

- `src/holomem/graph.py` — Tarjan articulation detection added
- `src/holomem/retrieve.py` — embedding retrieval added
- `src/holomem/calibrate.py` — new module for cliff profile calibration and threshold selection
- `src/holomem/ingest.py` — extended with JSON/JSONL parsers
- `CompressionMetrics` — extended with fidelity-weighted provenance field
- `requirements.txt` — `sentence-transformers` added

### What informs holomem-strategy

This PRD and the resulting validation outputs (cliff profiles, corpus comparison reports, threshold validation results) are stored in `holomem-strategy/docs/`. They inform product decisions about:

- Whether compression is safe for specific corpus types
- What compression ratios are achievable with calibrated safety margins
- Which deployment profile (conservative / balanced / aggressive) is appropriate for each use case

### What later integrates into ContextSafetyController and GraphContext

V1 produces the calibration engine and cliff profiles. Future integration with `ContextSafetyController` and GraphContext involves:

- Exposing `calibrate_cliff_profile()` and `select_threshold()` as a calibration API
- Letting `ContextSafetyController` consume `cliff_profile`, `select_threshold()`, and `SafetyZone` outputs to choose and enforce a safe compression operating point
- Using the pre-computed threshold in the GraphContext compression pipeline
- Monitoring `fidelity_provenance_coverage` at runtime to trigger cold-storage retrieval

This integration is **not in V1 scope**. V1 is calibration and engine work. GraphContext integration is a product engineering task that consumes V1 outputs.

---

# 9. Risks and Mitigations

### Semantic retrieval changes boundary shape

**Risk:** Embedding similarity is continuous and may smooth the detectable degradation boundary from an abrupt drop to a gradual slope, making operating point selection less precise and potentially making the boundary undetectable by the current heuristic.

**Mitigation:** Extend cliff detection with the gradient detector and cumulative drop threshold already prototyped in V0's `detect_cliff()`. The boundary must remain measurable; its shape is allowed to change (per Invariant 1). V0 keyword-overlap results retained as structural lower-bound reference. If no boundary is detectable under any reasonable detector, this is a significant finding that constrains the system's claims.

### Real traces may show gradual degradation boundaries

**Risk:** Agent conversations may have different topology characteristics (more temporal chains, fewer entity hubs) that produce smoother degradation curves where the detectable degradation boundary is gradual rather than abrupt. Run 003 showed smaller corpora don't trigger the cliff heuristic.

**Mitigation:** Use multi-detector approach (step, gradient, cumulative). Test across multiple corpus types. If certain corpus types genuinely don't exhibit a boundary, document this as a constraint on applicability — compression recommendations only apply to corpus types with confirmed cliffs.

### Variance may be high across seeds / resamples

**Risk:** If cliff location standard deviation is >0.10, the cliff is highly sensitive to topology/content variation. This makes per-graph calibration essential but produces conservative thresholds that waste compression headroom.

**Mitigation:** The percentile-based threshold method mitigates double-counting conservatism relative to the min-minus-sigma approach. Provide multiple deployment profiles (conservative/balanced/aggressive) so deployments can choose their risk tolerance. Report compression efficiency alongside safety margin so the tradeoff is explicit.

### Thresholding may become over-conservative

**Risk:** The 10th percentile of a wide cliff distribution may produce a threshold so low that compression provides minimal space savings, making the system commercially impractical.

**Mitigation:** Provide the aggressive profile (percentile=25) as an option. Document the compression ratio achievable at each profile. If balanced thresholding achieves <50% of the theoretically available compression, flag this in validation results.

### Provenance redesign may improve metrics without changing mechanism

**Risk:** Fidelity-weighted provenance coverage may show better numbers simply because it weights by retrieval relevance, creating an illusion of improvement without actual information preservation improvement.

**Mitigation:** Validate the metric against actual reconstruction quality: for held-out queries, compare reconstruction accuracy with and without stub access. If the metric doesn't correlate with actual reconstruction improvement, it's not a useful signal regardless of its value.

---

# 10. Milestones

### M1: Tarjan Complete and Cross-Validated
Tarjan articulation detection implemented, cross-validated against naive method on all test graphs, performance-tested on 1000+ node graphs. All existing tests pass.

### M2: Semantic Retrieval Re-Baseline Complete
Embedding-based retrieval implemented. Run 001 and Run 002 re-baselined with both keyword and embedding retrieval. Compression boundary confirmed as measurable under embeddings. Failure ordering assessed.

### M3: Provenance Metric Replacement Validated
Fidelity-weighted provenance coverage implemented. Metric produces meaningful signal across operating window. Structural provenance retained for regression. Tested on synthetic and real data.

### M4: Cliff Profile Calibration Implemented
`calibrate_cliff_profile()` functional. 20-seed synthetic calibration completed. Cliff distribution statistics reported. Resampling protocols implemented and tested on at least one real corpus.

### M5: Real Trace Validation Completed
Cliff profiles produced for at least 3 real corpus types. Failure ordering confirmed or documented as violated. Cliff existence in real agent conversations confirmed or constrained.

### M6: Adaptive Thresholding Integrated and Tested
`select_threshold()` implemented with percentile and sigma methods. Deployment profiles defined. Validated against cliff profiles from all tested corpora. `SafetyZone` classifier confirmed safe at selected thresholds. End-to-end pipeline demonstrated: graph → calibration → threshold → compression.

---

# 11. Final Summary

Holomem V1 delivers six targeted improvements over V0, each grounded in a specific experimental observation:

- **Scalable calibration.** Tarjan's algorithm removes the ~500-node articulation-detection bottleneck, making real agent memory graphs processable.
- **Realistic retrieval measurement.** Embedding-based similarity replaces keyword overlap, producing fidelity curves representative of real retrieval quality.
- **Meaningful provenance metric.** Fidelity-weighted provenance coverage measures information preservation rather than structural rarity.
- **Statistically grounded cliff profile.** Multi-seed calibration produces cliff location distributions with confidence measures instead of single-seed point estimates.
- **Real-trace validation.** Cliff existence and failure ordering confirmed (or constrained) across actual agent conversation corpora.
- **Calibrated safe threshold for production use.** Per-graph adaptive thresholding with configurable deployment profiles eliminates manual threshold selection.

V1 preserves the V0 invariants: a measurable compression boundary exists, failure ordering is stable, stubs create the semantic recovery window, and the boundary depends on topology, salience, and strategy. These are the properties that make Holomem scientifically grounded rather than another compression heuristic.

All V1 changes are re-baselined against cliff behaviour before product use, and the resulting cliff profiles and thresholds are designed to feed a future `ContextSafetyController`.
