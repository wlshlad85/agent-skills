# Run 006 — Cliff Surface Experiment

**Date:** 17 March 2026
**Harness:** holomem-v0

---

## Purpose

Map the compression cliff across the full salience weight simplex to determine whether the cliff is a tunable control surface or a fixed structural property.

---

## Parameters

| Parameter | Value |
|---|---|
| source | HCE-CONSTITUTION.md |
| weight_step | 0.2 |
| configurations_tested | 6 |
| configurations_with_cliff | 6 |
| configurations_without_cliff | 0 |

---

## Summary

| Metric | Value |
|---|---|
| Min cliff | 0.45 |
| Max cliff | 0.65 |
| Mean cliff | 0.517 |
| Range | 0.2 |

---

## Full Results

| Recency | Degree | Edge | Compression Cliff | Component Cliff | Provenance Cliff |
|---:|---:|---:|---:|---:|---:|
| 0.20 | 0.20 | 0.60 | 0.45 | 0.3 | 0.05 |
| 0.20 | 0.40 | 0.40 | 0.45 | 0.3 | 0.05 |
| 0.20 | 0.60 | 0.20 | 0.45 | 0.3 | 0.05 |
| 0.40 | 0.20 | 0.40 | 0.55 | 0.25 | 0.05 |
| 0.40 | 0.40 | 0.20 | 0.55 | 0.25 | 0.05 |
| 0.60 | 0.20 | 0.20 | 0.65 | 0.3 | 0.05 |

---

## Interpretation

The compression cliff location spans [0.45, 0.65] across the weight simplex, a range of 0.2 threshold points.

This is a wide range (> 0.10), confirming that the cliff location is weight-sensitive. The compression cliff is not a fixed structural constant — it is a function of how salience is computed. This means the cliff can be shifted by adjusting weights, making it a controllable parameter.

---

## Artefacts

- `cliff_surface.csv` — full sweep data
- `cliff_surface_heatmap.png` — heatmap slices at edge weights 0.2, 0.4, 0.6
- `cliff_surface_3d.png` — 3D triangulated surface
