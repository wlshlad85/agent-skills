# Whitepaper Outline

## Title
The Compression Cliff in Relational Memory Systems

## Abstract
Compression cliff detection, three-stage failure ordering, control surface, bridge-aware stub recovery window.

## 1. Introduction
Problem: context limits. Existing approaches (RAG, summarisation). Missing concept: compression boundary. Contributions: cliff detection, failure decomposition, control surface.

## 2. Background
Graph memory in AI agents. Information bottleneck. Sparsification and phase transition intuition.

## 3. Holomem V0 System
Graph model. Salience function (recency, degree, edge contribution). Compression mechanism (threshold + stubs). Retrieval and confidence scoring.

## 4. Experimental Setup
Synthetic dataset (Run 001, 102 nodes). Real-world dataset (Run 002, 344 nodes, US Constitution). Control surface experiment (Run 006, 6 weight configurations). Metrics. Cliff detection methods.

## 5. Results
5.1 Synthetic: cliff at 0.55, 27.6pp collapse
5.2 Real data: cliff at 0.40, earlier onset
5.3 Failure ordering stability: provenance → topology → semantics (invariant)
5.4 Weight sensitivity: cliff ∈ [0.45, 0.65], recency-dominant
5.5 Bridge strategies: STUB vs DROP vs KEEP

## 6. Analysis
6.1 Compression cliff as phase transition
6.2 Failure ordering as invariant (key claim)
6.3 Control surface: cliff as function of weights
6.4 Role of stubs: delayed semantic collapse

## 7. Implications
Memory ≠ tokens. Structure defines recoverability. Compression is controllable.

## 8. Limitations
No embeddings. Keyword retrieval only. Synthetic bias. Small scale. Limited weight exploration. No reconstruction evaluation.

## 9. Future Work
Tarjan's algorithm. Semantic retrieval. Finer control surface. Multi-corpus validation. Adaptive weighting. Reconstruction quality.

## 10. Conclusion
Memory compression has a measurable, controllable boundary governed by structure and selection policy.
