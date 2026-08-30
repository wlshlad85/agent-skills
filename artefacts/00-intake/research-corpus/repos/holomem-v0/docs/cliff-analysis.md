# Holomem V0 — Cliff Analysis

Three distinct cliffs were detected in the threshold sweep. Each represents a different failure mode as compression increases.

---

## Component Cliff — Threshold 0.25

**What happens:** The connected component count increases from 1 to 2 for the first time.

**Why it happens at 0.25:** At this threshold, a small number of non-articulation nodes have been dropped — roughly 10 of 102 nodes. Among these dropped nodes are episode nodes at the boundary of a cluster whose removal disconnects a trailing subgraph. The bridge nodes (`bridge_0`, `bridge_1`) are still retained at this threshold (they don't become stubs until ~0.10 and the stubs preserve connectivity), but intra-cluster edge chains can fragment when intermediate episodes are removed.

**What it means:** Topological fragmentation begins before semantic degradation. The graph starts splitting into disconnected pieces while retrieval fidelity is still at 1.0. This means component count is an early warning signal — the graph structure is deteriorating even though retrieval hasn't yet been affected.

**Note:** The component count is non-monotonic — it can temporarily decrease as stubs bridge newly-isolated subgraphs back together. At threshold 0.45, components drop back to 1 because stub placement happens to re-bridge a fragmented section.

---

## Compression / Retrieval Cliff — Threshold 0.55

**What happens:** Retrieval fidelity drops from 0.621 (at 0.50) to 0.345 (at 0.55) — a 27.6 percentage point collapse in a single 0.05 step.

**Why it happens at 0.55:** This is the salience threshold where the bulk of semantically relevant episode nodes cross below the cutoff simultaneously. The salience distribution of episode nodes is clustered — most episodes have salience scores in the 0.45–0.60 range due to similar recency and degree properties within clusters. When the threshold sweeps through this dense band, a large fraction of nodes are removed in a single step.

This is the phase transition predicted by SCC theory: there exists a critical threshold where the number of removed nodes transitions from "a few low-value peripherals" to "the core of the semantic content." Below 0.55, the dropped nodes are mostly low-recency, low-degree nodes that don't contribute much to retrieval. Above 0.55, the dropped nodes include the medium-recency, medium-degree nodes that carry the actual episode content matching query terms.

**What it means:** The compression cliff defines the hard boundary of useful compression. Operating above this threshold destroys retrieval quality faster than it can be recovered by any amount of stub placement or provenance tracking.

**Operating points relative to the cliff:**
- Threshold 0.35 (safe): 1.8× compression, 90% fidelity — well below the cliff
- Threshold 0.45 (balanced): 2.8× compression, 76% fidelity — approaching the cliff
- Threshold 0.50 (aggressive): 3.5× compression, 62% fidelity — at the cliff edge
- Threshold 0.55 (destructive): 6.0× compression, 35% fidelity — past the cliff

---

## Provenance Cliff — Threshold 0.05

**What happens:** Provenance coverage drops below 0.80 almost immediately — at the very first compression step.

**Why it happens so early:** Provenance coverage is defined as `stub_count / (stub_count + dropped_count)`. At threshold 0.05, only 4 nodes are removed but only 2 of those are articulation points (the bridge nodes). The other 2 are non-articulation peripherals that get dropped rather than stubbed. This gives coverage of 2/4 = 0.50, already below the 0.80 threshold.

The fundamental issue is that articulation points are structurally rare — only 7 out of 102 nodes (6.9%) are articulation points. At any compression level, the vast majority of removed nodes are non-articulation and therefore dropped without provenance stubs. The metric measures structural rarity, not information preservation quality.

**What it means:** The current provenance coverage metric is not a useful quality signal. It will always be low because most nodes aren't structurally critical (aren't articulation points). A better metric for V1 would weight provenance by fidelity contribution: `sum(fidelity_contribution(stub)) / sum(fidelity_contribution(all_removed))`.

---

## What Bridge Stubs Buy Us

Bridge stubs are the core mechanism that separates Holomem's compression from naive node deletion:

1. **Topological connectivity.** Without stubs, dropping bridge_0 at threshold 0.10 would immediately fragment the graph into 3 disconnected components. With stubs, the graph remains connected — the stub preserves the edges that link clusters even though the node's semantic content is reduced.

2. **Provenance tracking.** Each stub retains a `provenance_ref` pointing to the original node ID and a list of `original_edges`. This means a downstream system can request the full node content from cold storage if needed during reconstruction.

3. **Topology-aware retrieval.** Stubs receive a topology bonus during retrieval (0.5× the score of their highest-scoring retained neighbour). This means stubs can surface in retrieval results when their neighbours are relevant, acting as "pointers" to compressed content rather than dead ends.

4. **Graceful degradation curve.** The fidelity curve degrades smoothly from 1.0 at threshold 0.0 to 0.62 at threshold 0.50 — a span of 50 threshold points losing only 38pp of fidelity. Without stubs, the degradation would be steeper because topological fragmentation would compound the information loss.

**Limitation:** Stubs cannot prevent the compression cliff. They preserve structure but not semantics. Once the threshold passes the dense band of episode salience scores (0.50–0.55), the sheer volume of dropped nodes overwhelms the stub mechanism.
