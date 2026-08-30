# Holomem V0 — Design Assumptions

These assumptions scope the V0 research harness. Each represents a deliberate simplification that can be relaxed in future iterations.

---

## Scope Boundary

Holomem V0 is a controlled research harness designed to isolate structural compression dynamics in graph-based memory systems.

It intentionally excludes:
- semantic similarity models
- probabilistic retrieval
- generative reconstruction

The goal is not to maximise retrieval performance, but to measure how far structural compression alone can preserve reconstructability.

---

## 1. No Embeddings or LLMs

V0 uses no neural components. There are no embedding models, no LLM calls, and no vector similarity computations. All scoring is based on structural graph properties (degree, recency, edge weights) and keyword matching. This keeps the harness deterministic, fast, and free of external dependencies — isolating the compression dynamics from retrieval model quality.

**Implication:** Fidelity curves in V0 represent a *structural lower bound* under exact-match retrieval. They do not necessarily bound performance of semantic systems, but provide a baseline for how much information is preserved purely by graph structure.

## 2. Keyword Retrieval Only

Retrieval scores nodes by `keyword_overlap(label, query_terms) × salience`. This is a bag-of-words match against node labels with no stemming, no synonym expansion, and no semantic similarity. Query terms must appear as exact whitespace-delimited tokens in the label (case-insensitive).

**Implication:** Retrieval quality depends heavily on the synthetic label vocabulary. Real agent memory would require richer retrieval (embeddings or hybrid keyword+semantic).

## 3. Deterministic Synthetic Graphs

All experiments use `make_synthetic_graph(n_nodes, seed)` which produces an identical graph for a given seed via a local `random.Random` instance. The graph topology is fixed: 3 episode clusters connected by 2 bridge nodes, with entities and topics partitioned per cluster.

**Implication:** The synthetic graph structure (cluster + bridge topology) is intentionally clean and may bias results toward bridge-aware strategies. Real-world agent memory graphs are expected to exhibit noisier, less separable connectivity, which may shift or soften the observed compression cliff. Results are reproducible but should not be generalised to arbitrary memory topologies without validation.

## 4. Undirected Articulation Detection

Articulation point detection treats the graph as undirected. Directed edge types (`follows`, `mentions`, `categorized`) are all treated as bidirectional for component analysis. The detection algorithm is naive: for each node, remove it and count components — O(V·(V+E)).

**Implication:** This limits practical graph size to ~500 nodes before articulation detection becomes a bottleneck. Tarjan's algorithm (O(V+E)) is the planned V1 replacement. Undirected treatment may also miss directed-only articulation patterns.

## 5. Structured Reconstruction Only

The system performs structured graph operations only — subgraph extraction, stub creation, provenance reference tracking. There is no natural language reconstruction (no LLM rewriting of compressed memories) and no summarisation. A "reconstructed" memory is the original node returned from the compressed graph, or a stub placeholder with a provenance reference back to the original.

**Implication:** Compression quality is measured by which nodes survive, not by whether their content is faithfully summarised. This is graph-level compression, not text-level compression.

## 6. Graphs Under ~500 Nodes

The naive O(V·(V+E)) articulation point algorithm makes the harness impractical for graphs beyond ~500 nodes. The default experiment uses 102 nodes (runs in ~2 seconds). At 500 nodes, expect ~30 seconds; at 1000 nodes, minutes.

**Implication:** Scaling experiments require implementing Tarjan's algorithm first. The V0 results are valid for the synthetic topology but performance characteristics cannot be extrapolated to production-scale memory graphs without algorithmic improvements.

## 7. Failure Modes Are Explicitly Separated

V0 distinguishes three independent failure types:

- **Topology failure:** graph disconnects (component count increases)
- **Semantic failure:** query-relevant nodes are no longer retrievable
- **Provenance failure:** nodes are retrievable but lack traceable origin

**Implication:** The compression cliff can be decomposed into structural, semantic, and provenance-driven degradation, rather than treated as a single failure point. Each failure mode has its own threshold and its own mitigation strategy.

## 8. Bridge Stubs Preserve Topology but Not Content

When articulation points fall below the salience threshold, they are replaced with stub nodes containing:

- node ID
- adjacency references
- provenance reference

Stub nodes do not retain full label content.

**Implication:** The system can preserve connectivity and provenance paths while allowing semantic information to degrade independently. This enables measurement of topology vs semantic collapse as separate phenomena.

## 9. Compression Measured as Node Count Ratio

Compression ratio in V0 is defined as:

    original_node_count / retained_node_count

This is a proxy for memory size, not a direct measurement of token or byte-level compression.

**Implication:** Results should be interpreted as structural compression efficiency, not cost or bandwidth reduction. Token-level measurement is required for production relevance.
