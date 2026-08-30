# Holomem V0 — Research Notes

---

## Relationship to GraphContext

Holomem is the **compression layer** for GraphContext — Pensaer's graph-structured agent memory system. GraphContext manages the full lifecycle of agent memory: ingestion, graph construction, retrieval, and context assembly. Holomem's role is to determine *what can be safely forgotten* (or compressed) without breaking the agent's ability to retrieve and reconstruct relevant context.

The separation is deliberate:
- **GraphContext** owns the graph schema, ingestion pipeline, and retrieval API.
- **Holomem** owns the compression policy: salience scoring, stub-aware compression, cliff detection, and provenance tracking.
- The interface between them is a `HolomemGraph` (nodes + edges) in, and a `CompressedGraph` (retained nodes + stubs + provenance refs) out.

Holomem V0 exists as a standalone harness so that compression dynamics can be studied independently of GraphContext's retrieval infrastructure. The synthetic graph generator replaces GraphContext's real ingestion, and keyword overlap replaces embedding-based retrieval. This isolation lets us answer the core question — *does SCC-style compression have a cliff?* — without confounding it with retrieval model quality.

---

## Why Holomem V0 Exists as a Research Harness

The SCC (Structured Context Compressibility) programme hypothesises that graph-structured context has a phase transition under compression: there exists a threshold below which compression is "free" (fidelity stays high) and above which information loss is catastrophic. This is analogous to percolation thresholds in network theory.

Before building compression into GraphContext proper, we needed to:

1. **Confirm the cliff exists** for agent-memory-style graphs (episode/entity/topic structure with temporal chains).
2. **Characterise the cliff** — where it occurs, how sharp the transition is, and what signals predict it.
3. **Test stub-aware compression** — whether preserving articulation points as lightweight stubs can extend the useful compression range.
4. **Identify the right metrics** — which combination of compression ratio, retrieval fidelity, provenance coverage, and component count gives the best operational signal.

V0 answers all four questions with a minimal, deterministic, fully-tested codebase. The results are now the empirical foundation for designing GraphContext's production compression module.

---

## What Was Learned from the First Sweep

### 1. The cliff is real and sharp
Retrieval fidelity drops from 0.62 to 0.15 between thresholds 0.50 and 0.60. The transition is a phase change, not a gradual slope. This validates the SCC hypothesis for this graph topology.

### 2. The sweet spot is threshold 0.45
At 2.8× compression with 76% fidelity, this is the best balance between memory density and retrieval quality. Pushing to 0.50 gains marginal compression (3.5×) but costs 13pp of fidelity — diminishing returns approaching the cliff.

### 3. Stub compression works but has limits
Bridge stubs successfully prevent topological fragmentation. The component cliff at 0.25 is caused by intra-cluster drops, not by stub failures. However, stubs cannot prevent the semantic cliff — they preserve structure but not content.

### 4. Provenance coverage needs redesign
The current metric (stub_count / total_removed) measures structural rarity, not information quality. It collapses to <0.10 almost immediately because articulation points are inherently rare (7/102 = 6.9%). A fidelity-weighted variant is needed.

### 5. The salience distribution matters more than the threshold
The cliff location (0.55) is determined by where the bulk of episode salience scores cluster. If the salience distribution were more spread out, the cliff would be gentler. This suggests that salience weight tuning could shift the cliff location.

---

## Next Experiments

### Real Agent Logs
Replace the synthetic graph generator with actual agent conversation transcripts from GraphContext. Key questions:
- Does the cluster-bridge topology appear naturally in real conversations?
- Where does the cliff fall for real salience distributions?
- Are there node types (entities vs episodes) that should have type-specific thresholds?

### Weight Sweep
Systematically vary the salience weights (recency, degree, edge_contribution) and measure how the cliff location shifts. The current weights (0.4, 0.3, 0.3) are a heuristic — there may be a weight configuration that pushes the cliff higher (more compression before degradation).

Script: `experiments/weight_sweep.py`

### Bridge Strategy Comparison
Compare three strategies for handling low-salience articulation points:
1. **Stub** (current) — replace with lightweight placeholder
2. **Merge** — collapse into the highest-salience neighbour
3. **Promote** — artificially boost salience to retain the full node

Each strategy has different fidelity/compression/provenance tradeoffs. The comparison should measure all three cliff types under each strategy.

Script: `experiments/bridge_strategies.py`

### Token-Level Measurement
Current metrics operate at the graph level (node counts, retrieval recall). For integration with GraphContext, we need token-level metrics:
- How many tokens are saved by compression?
- What is the token-level fidelity (overlap between compressed context window and ideal context window)?
- Where is the token-level cliff relative to the graph-level cliff?

This bridges the gap between Holomem's graph compression and the LLM's context window constraint.

### Multi-Seed Robustness
Run the sweep across 20+ seeds and report:
- Mean ± std for cliff location
- Confidence intervals for fidelity at each threshold
- Whether the cliff is a universal feature of the topology or an artefact of seed 42

Script: `experiments/baseline.py` (multi-seed variant)

### Scaling Tests
Measure how compression dynamics change with graph size (50, 100, 200, 500, 1000 nodes):
- Does the cliff location shift with scale?
- Does the number of articulation points scale linearly?
- Where does the naive O(V·(V+E)) algorithm become impractical?

Script: `experiments/scaling_tests.py`
