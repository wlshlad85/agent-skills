# The Compression Cliff in Relational Memory Systems

**Authors:** Steve / Pensaer  
**Date:** March 2026  
**Status:** Complete draft for arXiv / technical whitepaper / investor briefing

All quantitative claims in this document are grounded in published artifacts under `data/inputs/`.

---

## Abstract

Holomem V0 shows that graph-memory compression has an observable destructive boundary (“compression cliff”) rather than a universally safe fixed threshold. In published runs, the compression cliff is **θ = 0.55** on the synthetic baseline and **θ = 0.40** on the real-data run.[^r001][^r002] The same three-stage degradation ordering appears in both: **provenance loss (0.05) → topological fragmentation (0.25) → semantic collapse (0.40–0.55)**.[^r001][^r002][^lr]

Run 006 further shows weight sensitivity: across six salience-weight configurations, cliff location spans **[0.45, 0.65]** (mean **0.517**, range **0.20**), with recency weight as the dominant control axis at this grid resolution.[^r006] In Run 001, the cliff event is sharp: fidelity drops from **0.621** to **0.345** in one threshold step, a **27.6 percentage-point** collapse.[^ca]

The resulting product interpretation is operational: compression should be controlled against a graph-specific boundary with explicit safety margin, not treated as token-budget heuristics alone.

---

## 1. Introduction

Long-running agents accumulate structured memory (episodes, entities, relations) that must be compressed to fit finite execution budgets. The central question is not whether to compress, but how far compression can proceed before retrieval quality fails.

Published Holomem V0 outputs establish that this failure boundary is measurable and variable: **0.55** in the synthetic baseline and **0.40** in a real-data run.[^r001][^r002] That spread alone rejects a single global threshold policy.

This paper addresses three questions:

1. Is there a measurable destructive boundary for graph-memory compression?  
2. What fails first as compression increases?  
3. Can that boundary be used as a runtime control signal?

Our contribution is an evidence-grounded framing: compression is a **structural control problem** with measurable headroom.

---

## 2. Background

Graph memory systems represent information as relational structure, not just token sequences. Compression therefore affects both semantic payload and graph connectivity.

Holomem V0 was intentionally scoped as a deterministic structural harness: no embeddings, no LLM generation, and keyword retrieval only.[^as] This isolates structural effects so compression behavior can be measured directly.

The key conceptual model is a phase-transition-like boundary: below it, fidelity degrades gradually; near it, small threshold moves can trigger disproportionate semantic loss.

---

## 3. Holomem V0 System

### 3.1 Salience and thresholding

Compression is driven by a salience threshold over weighted components (`recency`, `degree`, `edge contribution`). Published baseline weights are **0.4 / 0.3 / 0.3**.[^r001][^r002]

### 3.2 Structural protection via stubs

Articulation points can be converted to stubs that preserve adjacency and provenance references. Stub retrieval receives a topology bonus of **0.5×** the strongest retained neighbor score in the published analysis.[^ca]

### 3.3 Measurement scope

V0 reports structural metrics (compression ratio, components, provenance coverage, retrieval fidelity proxy) under deterministic conditions.[^r001][^r002][^as]

---

## 4. Experimental Setup

### 4.1 Run 001 (synthetic baseline)

- Nodes: **102**  
- Edges: **244**  
- Articulation points: **7**  
- Query sets: **5**  
- Threshold steps: **21**  
- Tests passed: **49/49**[^r001]

### 4.2 Run 002 (real data)

- Source line count: **133**  
- Nodes: **344**  
- Edges: **452**  
- Articulation points: **78**  
- Query sets: **5**  
- Threshold steps: **21**[^r002]

### 4.3 Run 006 (control-surface sweep)

- Weight step: **0.2**  
- Configurations tested: **6**  
- Configurations with cliff detected: **6**[^r006]

### 4.4 Published cliff outputs

For each run, published outputs provide three cliff signals: compression, component, and provenance.[^r001][^r002][^r006]

---

## 5. Results

### 5.1 Synthetic baseline (Run 001)

| Metric | Value |
|---|---:|
| Compression cliff | 0.55 |
| Component cliff | 0.25 |
| Provenance cliff | 0.05 |

At the compression cliff event, fidelity falls from **0.621** to **0.345** in one step (**27.6pp** drop).[^ca]

### 5.2 Real-data run (Run 002)

| Metric | Value |
|---|---:|
| Compression cliff | 0.40 |
| Component cliff | 0.25 |
| Provenance cliff | 0.05 |

Canonical operating points published for Run 002:

- At **θ = 0.45**: fidelity **0.6967**, compression ratio **3.5833**  
- At **θ = 0.55**: fidelity **0.56**[^r002]

### 5.3 Failure-ordering stability

Across published runs, ordering is stable: provenance first (**0.05**), topology next (**0.25**), semantics last (**0.40–0.55**).[^r001][^r002][^lr]

### 5.4 Control-surface evidence (Run 006)

| Recency | Degree | Edge | Compression cliff |
|---:|---:|---:|---:|
| 0.20 | 0.20 | 0.60 | 0.45 |
| 0.20 | 0.40 | 0.40 | 0.45 |
| 0.20 | 0.60 | 0.20 | 0.45 |
| 0.40 | 0.20 | 0.40 | 0.55 |
| 0.40 | 0.40 | 0.20 | 0.55 |
| 0.60 | 0.20 | 0.20 | 0.65 |

Summary statistics: min **0.45**, max **0.65**, mean **0.517**, range **0.20**.[^r006]

### 5.5 Bridge-stub recovery window

Published analysis reports that with bridge stubs the graph can remain connected where naive deletion would fragment earlier (example: dropping `bridge_0` around **θ = 0.10** would split into **3** components without stubs).[^ca]

Reported operating points (Run 001 analysis):[^ca]

- **θ = 0.35**: **1.8×** compression, **90%** fidelity  
- **θ = 0.45**: **2.8×** compression, **76%** fidelity  
- **θ = 0.50**: **3.5×** compression, **62%** fidelity  
- **θ = 0.55**: **6.0×** compression, **35%** fidelity

---

## 6. Analysis

Three findings are robust in the published evidence set:

1. **Boundary existence:** compression cliffs are observed in all reported runs.[^r001][^r002][^r006]  
2. **Boundary movement:** cliff location shifts with graph/run configuration and salience weights (0.40 to 0.65 across published outputs).[^r001][^r002][^r006]  
3. **Boundary semantics:** stage ordering is stable even when absolute cliff location moves.[^lr]

This supports a control interpretation: safe operation depends on **distance to this graph’s cliff**, not distance to a universal threshold.

---

## 7. Implications

For product systems, the boundary should be exposed as runtime state:

- current compression threshold  
- estimated cliff location  
- safety margin (headroom)

The Run 006 sweep indicates this is tunable through weights; the Run 001/002 gap indicates topology/data regime matters materially.[^r001][^r002][^r006]

Operationally, topological fragmentation at the component cliff is the earliest actionable warning before semantic collapse.[^r001][^r002][^lr]

---

## 8. Limitations

The evidence boundary is explicit:

- No embeddings, no LLM generation, keyword retrieval only.[^as]  
- Deterministic harness assumptions; structural lower-bound framing.[^as]  
- Naive articulation detection complexity limits practical V0 scale to roughly **~500 nodes** before becoming a bottleneck.[^as]  
- Current published control-surface map is **6** configurations at step **0.2**.[^r006]

These constraints narrow interpretation but increase reproducibility.

---

## 9. Future Work

- Replace naive articulation detection with linear-time graph algorithms for larger production graphs.  
- Extend validation to additional real corpora and topology classes.  
- Run finer weight-grid sweeps and validate whether recency dominance persists.  
- Evaluate end-to-end reconstruction quality/latency from provenance-based cold storage.

---

## 10. Conclusion

Published Holomem V0 evidence supports a clear thesis: graph-memory compression has a measurable destructive boundary, that boundary is not fixed, and its proximity can be used as a runtime control signal.[^r001][^r002][^r006]

The stable stage ordering (provenance → topology → semantics) provides a practical warning ladder, while weight sensitivity provides a practical control lever.[^lr][^r006] The product consequence is straightforward: operate against measured safety headroom, not a single hard-coded threshold.

---

## Sources

[^r001]: `data/inputs/run_001_summary.md`
[^r002]: `data/inputs/run_002_summary.md`
[^r006]: `data/inputs/run_006_cliff_surface_summary.md`
[^lr]: `data/inputs/latest_result.md`
[^ca]: `data/inputs/cliff-analysis.md`
[^as]: `data/inputs/assumptions.md`
