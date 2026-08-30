# Run 002 — Real Data Threshold Sweep

**Date:** 17 March 2026
**Harness:** holomem-v0

---

## Parameters

| Parameter | Value |
|---|---|
| source | /Users/pensaerailtd/.openclaw/workspace-main/papers/HCE-CONSTITUTION.md |
| line_count | 133 |
| nodes | 344 |
| edges | 452 |
| articulation_points | 78 |
| query_sets | 5 |
| threshold_steps | 21 |

## Salience Weights

| Weight | Value |
|---|---|
| recency | 0.4 |
| degree | 0.3 |
| edge_contribution | 0.3 |

## Cliffs Detected

| Cliff Type | Threshold |
|---|---|
| compression_cliff | 0.4 |
| component_cliff | 0.25 |
| provenance_cliff | 0.05 |

## Fidelity at Canonical Thresholds

| θ | Retrieval Fidelity | Compression Ratio |
|---|---|---|
| 0.45 | 0.6967 | 3.5833 |
| 0.55 | 0.56 | — |

## Comparison vs Run 001 (Synthetic Baseline)

| Metric | Run 001 (synthetic) | Run 002 (real) |
|---|---:|---:|
| Nodes | 102 | 344 |
| Edges | 244 | 452 |
| Articulation points | 7 | 78 |
| Compression cliff | 0.55 | 0.4 |
| Component cliff | 0.25 | 0.25 |
| Provenance cliff | 0.05 | 0.05 |
| Fidelity @ θ=0.45 | 0.76 | 0.6967 |
| Fidelity @ θ=0.55 | — | 0.56 |

## Artefacts

- `sweep.csv` — threshold sweep data (21 rows × 8 columns)
- `sweep.png` — 2×2 multi-panel figure (compression ratio, retrieval fidelity, provenance coverage, component count)
