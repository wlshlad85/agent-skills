# Run 001 — Baseline Threshold Sweep

**Date:** 17 March 2026
**Harness:** holomem-v0

---

## Parameters

| Parameter | Value |
|---|---|
| seed | 42 |
| nodes | 102 |
| edges | 244 |
| articulation_points | bridge_0, episode_0_22, episode_1_22, episode_1_0, bridge_1, episode_2_0, entity_18 |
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
| compression_cliff | 0.55 |
| component_cliff | 0.25 |
| provenance_cliff | 0.05 |

## Test Status

| Metric | Value |
|---|---|
| tests_passed | 49/49 |

## Artefacts

- `sweep.csv` — threshold sweep data (21 rows × 8 columns)
- `sweep.png` — 2×2 multi-panel figure (compression ratio, retrieval fidelity, provenance coverage, component count)
