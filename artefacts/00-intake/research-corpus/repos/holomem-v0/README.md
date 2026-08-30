 all githuyb repo# Holomem V0

**SCC-style graph compression for agent memory — minimal research harness.**

Holomem V0 tests whether Structured Context Compressibility (SCC) graph compression can be applied to agent memory graphs while preserving retrieval fidelity. A synthetic memory graph is constructed with episode clusters connected by bridge nodes, then a salience threshold is swept to measure compression ratio, retrieval fidelity, provenance coverage, and topological fragmentation.

## Key Result

A **compression cliff at threshold 0.55** where retrieval fidelity collapses from 0.62 → 0.15 in a single step (76% drop). Below the cliff, the system achieves **2.8× compression at 76% fidelity** (threshold 0.45) — the recommended operating point.

See [`docs/holomem-v0-experiment-report.md`](docs/holomem-v0-experiment-report.md) for the full write-up.

## Quickstart

```bash
# Clone and set up
cd ~/Dev/holomem-v0
python -m venv .venv
source .venv/bin/activate
pip install -e .

# Run tests (49 tests)
pytest tests/

# Run the experiment (generates output/sweep.png + output/sweep.csv)
python -m holomem.experiment
```

## Project Structure

```
src/holomem/
  graph.py        — Node, Edge, HolomemGraph (adjacency, components, articulation points)
  compress.py     — Salience scoring, stub-aware compression
  retrieve.py     — Keyword retrieval, reconstruction confidence, provenance fallback
  experiment.py   — Threshold sweep, cliff detection, 2×2 plot generation
  fixtures.py     — Synthetic graph generator with guaranteed articulation points
  metrics.py      — (reserved for extracted metrics in future iterations)
  utils.py        — (reserved for shared utilities in future iterations)

tests/            — 49 unit + integration + e2e tests
experiments/      — Scripts for future experiment variants
docs/             — Architecture docs and experiment reports
diagrams/         — Mermaid diagrams (to be populated)
data/             — Real and synthetic data sets (to be populated)
notebooks/        — Jupyter notebooks (to be populated)
output/           — Generated sweep results (PNG + CSV)
```

## How It Works

1. **Graph construction** — A 102-node synthetic memory graph with 3 episode clusters, 20 entities, 10 topics, and 2 bridge nodes forming guaranteed articulation points.

2. **Salience scoring** — Each node scores on recency (0.4), degree centrality (0.3), and edge contribution (0.3). Bridge nodes get low timestamps → low salience → natural compression candidates.

3. **Stub-aware compression** — Nodes below the salience threshold are removed, but articulation points become lightweight stubs preserving topology and provenance references.

4. **Retrieval** — Keyword overlap × salience, with a topology bonus for stubs connected to high-scoring neighbours.

5. **Cliff detection** — The threshold sweep identifies compression, component, and provenance cliffs automatically.

## Operating Points

| Profile | Threshold | Compression | Fidelity |
|---|---|---|---|
| High fidelity | 0.35 | 1.8× | >90% |
| **Balanced** | **0.45** | **2.8×** | **76%** |
| Aggressive | 0.50 | 3.5× | 62% |

## Dependencies

- Python ≥ 3.11
- pandas
- matplotlib
- pytest (dev)

## Licence

MIT — see [LICENSE](LICENSE).

---

*Pensaer AI Ltd — SCC Research Programme*
