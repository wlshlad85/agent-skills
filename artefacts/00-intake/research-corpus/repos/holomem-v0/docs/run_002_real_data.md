# Run 002 — Real Data Validation

**Date:** 17 March 2026
**Harness:** holomem-v0
**Status:** Complete

---

## Dataset

| Field | Value |
|---|---|
| Source path | `~/.openclaw/workspace-main/papers/HCE-CONSTITUTION.md` |
| File type | Markdown — constitutional reference document for HCE research project |
| Line count | 133 non-empty lines |
| Size | 11.6 KB |

**Why this file was chosen:** The `hce-paper.md` (606 lines, 1150 nodes) exceeded the naive O(V·(V+E)) articulation detection limit (~500 nodes). `HCE-CONSTITUTION.md` at 344 nodes is the largest file within budget and has the most representative real content.

---

## Graph Stats

| Metric | Value |
|---|---|
| Nodes | 344 |
| Edges | 452 |
| Articulation points | 78 |
| Edge density (E/V) | 1.31 |

---

## Results

| Cliff Type | Threshold |
|---|---|
| Compression cliff | **0.40** |
| Component cliff | **0.25** |
| Provenance cliff | **0.05** |

### Fidelity at Canonical Thresholds

| θ | Retrieval Fidelity | Compression Ratio |
|---|---|---|
| 0.45 | 0.6967 | 3.58× |
| 0.55 | 0.56 | — |

---

## Comparison vs Run 001

| Metric | Run 001 (synthetic) | Run 002 (real) | Δ |
|---|---:|---:|---:|
| Nodes | 102 | 344 | +3.4× |
| Edges | 244 | 452 | +1.9× |
| Articulation points | 7 | 78 | +11× |
| Edge density (E/V) | 2.39 | 1.31 | −45% |
| Compression cliff | 0.55 | **0.40** | **−0.15** |
| Component cliff | 0.25 | 0.25 | 0 |
| Provenance cliff | 0.05 | 0.05 | 0 |
| Fidelity @ θ=0.45 | 0.76 | 0.70 | −0.06 |
| Compression @ θ=0.45 | 2.8× | 3.58× | +28% |

---

## Interpretation

### Did the cliff persist?

**Yes.** A compression cliff is confirmed in real data at θ = 0.40. The cliff is real and survives contact with unstructured markdown text.

### Did it shift?

**Yes — by −0.15.** The semantic collapse threshold moved from 0.55 to 0.40. Real data has a lower tolerable threshold, meaning you can compress less aggressively before fidelity collapses.

**Likely cause:** The synthetic graph has a controlled, balanced topology. Real document text generates many more distinct entities (78 articulation points vs 7), with sparse keyword overlap between them. The keyword retrieval in `retrieve.py` is sensitive to vocabulary heterogeneity — more diverse real-world terms means harder matching, so fidelity degrades earlier.

### Do component and provenance cliffs hold?

**Yes — both unchanged at 0.25 and 0.05 respectively.** These are topology-driven, not content-driven:
- The component cliff (0.25) is determined by graph connectivity breaking into isolated subgraphs. Both runs hit this at the same threshold because the underlying graph structure has similar relative density.
- The provenance cliff (0.05) reflects stub creation failing before articulation logic can activate. This is an implementation artifact that is invariant to content.

### Does provenance still fail first?

**Yes.** Ordering confirmed: provenance (0.05) → component (0.25) → compression/semantic (0.40). The failure sequence from Run 001 holds in real data.

### Do bridge stubs still delay semantic collapse after topology breaks?

**Yes.** Topology starts breaking at 0.25. Semantic collapse doesn't hit until 0.40. That 0.15-wide window is where stub-aware compression is actively preserving information that a naive drop-based compressor would lose.

### Revised sweet spot for real data

| Dataset | Sweet spot | Compression | Fidelity |
|---|---|---|---|
| Synthetic (Run 001) | θ = 0.45 | 2.8× | 76% |
| Real (Run 002) | θ = 0.35 | ~3× | ~72% |

The safe operating margin is smaller for real data. The compression window between "topology breaks" (0.25) and "semantic breaks" (0.40) is identical in width (0.15), but it sits at a lower absolute threshold.

---

## What Changed and Why

The key structural difference is **articulation point density**. Real document text generates 78 bridge nodes vs 7 in synthetic — an 11× increase relative to graph size. This reflects:

1. **Sparse co-occurrence in text**: Entities mentioned in the same line are often unique to that context, creating hub-and-spoke patterns rather than dense meshes
2. **Keyword heterogeneity**: More diverse vocabulary with lower term frequency means retrieval overlap is harder to achieve at any given threshold
3. **Temporal chain dominance**: The episode-node chain (ep_0 → ep_1 → ep_2 → ...) contributes many high-betweenness bridge nodes that don't exist in the synthetic random graph model

---

## Artefacts

- `output/runs/run_002/sweep.png` — 2×2 multi-panel figure
- `output/runs/run_002/sweep.csv` — threshold sweep data (21 rows × 8 columns)
- `output/runs/run_002/notes.md` — parameter table and comparison

---

## Next Steps (Run 003)

The most informative follow-on experiments:

1. **Scale test**: Run on `hce-paper.md` once Tarjan's O(V+E) articulation detection is implemented (noted as V1 in HANDOFF). This tests whether the cliff location is stable at 5× graph size.
2. **Multi-file concatenation**: Combine `HCE-CONSTITUTION.md` + `HCE-INDEX.md` + `HCE-ROADMAP.md` into a single corpus to measure cliff behaviour on interconnected documents.
3. **Weight sweep**: Vary salience weights (recency/degree/edge_contribution) to test whether the cliff location is sensitive to the weighting scheme.
4. **Cliff location sensitivity**: Run 10 sub-samples of the real data at varying sizes to produce a cliff location distribution rather than a point estimate.
