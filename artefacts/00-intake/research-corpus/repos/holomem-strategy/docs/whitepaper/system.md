# Holomem V0 System

## 1) Salience and thresholding

Compression is driven by a salience threshold over weighted components (`recency`, `degree`, `edge contribution`). Published baseline weights are **0.4 / 0.3 / 0.3**.

## 2) Structural protection via stubs

Articulation points can be converted into stubs that preserve adjacency and provenance references. Published analysis assigns stubs a topology bonus of **0.5×** their strongest retained neighbor score for retrieval ranking.

## 3) Deterministic measurement scope

V0 reports structural metrics under deterministic settings (compression ratio, components, provenance coverage, retrieval fidelity proxy), without embeddings or generative reconstruction.

## Sources

- `data/inputs/run_001_summary.md`
- `data/inputs/run_002_summary.md`
- `data/inputs/cliff-analysis.md`
- `data/inputs/assumptions.md`
