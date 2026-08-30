# Holomem V0 — Agent Handoff

**Date:** 17 March 2026
**Owner:** Richard Woodman, Pensaer AI Ltd
**Repo:** `https://github.com/wlshlad85/holomem-v0` (private)
**Local:** `~/Dev/holomem-v0`
**Latest commit:** `2763da7` on `main`

---

## What This Is

Holomem V0 is a **minimal research harness** that tests SCC-style (Structured Context Compressibility) graph compression on agent memory. It answers the question: *"Is there a compression cliff — a threshold below which compression is free and above which fidelity collapses?"*

**Answer: Yes.** Synthetic data shows a cliff at threshold 0.55; real data (default weights) shows a cliff at 0.40. Below the cliff, compression is efficient; above it, fidelity collapses or degrades sharply.

## Current State

### ✅ What's done
- **Full implementation** — graph model, salience scoring, stub-aware compression, keyword retrieval, threshold sweep, cliff detection, 2×2 plot generation
- **71 tests passing** — graph topology, compression, retrieval, experiment, ingest, e2e pipeline
- **Experiment report** — `docs/holomem-v0-experiment-report.md` (full write-up with data tables)
- **Run 001** — synthetic graph baseline (102 nodes, 244 edges, seed=42) in `output/runs/run_001/`
- **Run 002** — real data validation (HCE-CONSTITUTION.md, 344 nodes, 452 edges) in `output/runs/run_002/`
- **Run 003** — stability test across corpus sizes in `output/runs/run_003/` (no drift observed where a cliff is detectable)
- **Run 004** — salience weight sweep in `output/runs/run_004/` (cliff location is weight-sensitive)
- **Run 005** — bridge strategy comparison in `output/runs/run_005/` (STUB creates the only detectable semantic recovery window)
- **Real data adapter** — `src/holomem/ingest.py` with `build_graph_from_logs(log_lines)` that converts raw log lines → HolomemGraph using regex entity extraction (no NLP)
- **Documentation** — assumptions, cliff analysis, research notes, Mermaid diagrams, `docs/result.md`, `docs/implications.md`, `docs/run_002_real_data.md`
- **Experiment scripts** — `experiments/real_data_test.py`, `experiments/scaling_tests.py`, `experiments/weight_sweep.py`, `experiments/bridge_strategies.py`
- **Runs index** — `output/runs/index.md`

### � V1 Architecture Source of Truth
- **`docs/architecture/holomem-v1-spec.md`** — the finalized V1 architecture specification. All V1 implementation decisions, component designs, invariants, execution order, and risk analysis are defined there. Treat it as the single source of truth for V1 scope and constraints.

### 🔜 What's next (V1 roadmap — see spec for details)
1. **[1] Tarjan's O(V+E) articulation detection** — removes ~500-node ceiling, enables all downstream components
2. **[2] Semantic retrieval** — embedding-based fidelity curves replacing keyword overlap
3. **[3] Provenance coverage redesign** — fidelity-weighted metric replacing structural ratio
4. **[4] Multi-seed robustness** — cliff distributions instead of point estimates; includes real-data resampling protocols
5. **[5] Real trace validation** — cliff profiles across real agent conversation corpora
6. **[6] Adaptive thresholding** — percentile-based per-graph threshold selection

## Project Structure

```
src/holomem/
  graph.py        — Node, Edge, HolomemGraph (adjacency, components, articulation points)
  compress.py     — Salience scoring, stub-aware compression
  retrieve.py     — Keyword retrieval, reconstruction confidence, provenance fallback
  experiment.py   — Threshold sweep, cliff detection, plot generation
  fixtures.py     — Synthetic graph generator (make_synthetic_graph)
  ingest.py       — Real data adapter (build_graph_from_logs)  ← NEW
  metrics.py      — (empty, reserved)
  utils.py        — (empty, reserved)

tests/            — 71 tests (test_graph, test_compress, test_retrieve, test_experiment, test_e2e, test_ingest)
docs/             — Experiment report, assumptions, cliff analysis, research notes
experiments/      — real_data_test.py (Run 002), scaling_tests.py (Run 003), weight_sweep.py (Run 004), bridge_strategies.py (Run 005)
docs/             — Experiment report, assumptions, cliff analysis, research notes, result.md, implications.md
diagrams/         — 3 Mermaid diagrams (topology, algorithm, cliff taxonomy)
data/real/        — sample_log_01.txt (5-line sample)
output/runs/      — run_001/ … run_005/ + index.md
```

## Key Architecture Decisions

1. **Salience = 0.4×recency + 0.3×degree + 0.3×edge_contribution** (all normalized 0–1)
2. **Stub compression**: articulation points below threshold become lightweight stubs (preserve topology + provenance ref) rather than being dropped
3. **Three independent failure modes**: topology (component count), semantic (retrieval fidelity), provenance (stub coverage)
4. **No NLP/embeddings** — keyword overlap only. This is a structural lower bound.
5. **Naive articulation detection** — O(V·(V+E)), limits to ~500 nodes. Tarjan's is V1.
6. **Bridge handling is now configurable** — `STUB` (default), `DROP`, `KEEP`; Run 005 shows `STUB` is the only strategy yielding a detectable semantic recovery window under the current heuristic.

## How to Run

```bash
cd ~/Dev/holomem-v0
source .venv/bin/activate      # Python 3.11, pandas, matplotlib, pytest

pytest tests/                   # 71 tests
python -m holomem.experiment    # Generates output/sweep.{png,csv}
```

## The Ingest Adapter (just landed)

```python
from holomem.ingest import build_graph_from_logs, load_log_file

# From file
lines = load_log_file("data/real/sample_log_01.txt")
graph = build_graph_from_logs(lines)

# From list
graph = build_graph_from_logs([
    "User requested project alpha summary",
    "Agent searched project alpha docs",
    "Agent opened file report_alpha_v2.txt",
])
```

**Entity extraction** (no NLP):
- Capitalised words (not sentence-start, not stop words)
- Filenames (`*.py`, `*.json`, `*.md`, etc.)
- Identifiers (`snake_case`, `kebab-case`)

**Graph structure:**
- Each log line → episode node (timestamp = line index)
- Extracted entities → entity nodes (deduplicated)
- Temporal edges: ep[i] → ep[i+1] (follows)
- Mention edges: ep → entity (mentions)

## Available Real Data Sources

OpenClaw session logs are at:
- `~/.openclaw/workspace-main/papers/phase0-messages.json` — 130KB, conversation messages
- `~/.openclaw/workspace-main/papers/phase0-all-messages.json` — 378KB, full session
- `~/.openclaw/workspace-main/papers/phase0-messages-leonardo.json` — 64KB, Leonardo agent messages
- `~/Dev/context-lens/test-real.jsonl` — 7-line MCP tool call log with real agent conversation

These are JSON arrays of `{role, content}` message objects. They need parsing into flat log lines before feeding to `build_graph_from_logs()`.

## What Run 002 Should Produce

1. Parse OpenClaw logs → flat log lines (one meaningful action per line)
2. `build_graph_from_logs(lines)` → real HolomemGraph
3. Define 5 query sets relevant to the conversation content
4. Run `threshold_sweep()` from `experiment.py`
5. Run `detect_cliff()` 
6. Run `plot_sweep()`
7. Save to `output/runs/run_002/` with `notes.md`
8. Compare: does the cliff still exist? Where? Same shape as synthetic?

## Run 001 Results (synthetic baseline)

| Metric | Value |
|---|---|
| Nodes | 102 |
| Edges | 244 |
| Articulation points | 7 |
| Compression cliff | θ = 0.55 |
| Component cliff | θ = 0.25 |
| Provenance cliff | θ = 0.05 |
| Sweet spot | θ = 0.45 (2.8×, 76% fidelity) |

## Run 002 Results (real data — HCE-CONSTITUTION.md)

| Metric | Value |
|---|---|
| Source | `~/.openclaw/workspace-main/papers/HCE-CONSTITUTION.md` |
| Nodes | 344 |
| Edges | 452 |
| Articulation points | 78 |
| Compression cliff | θ = 0.40 (shifted −0.15 from synthetic) |
| Component cliff | θ = 0.25 (unchanged) |
| Provenance cliff | θ = 0.05 (unchanged) |
| Sweet spot | θ = 0.35 (~3×, ~72% fidelity) |
| Fidelity @ θ=0.45 | 0.70 (vs 0.76 synthetic) |

**Key finding:** Cliff persists in real data. Semantic failure sequence confirmed: provenance → component → compression. Cliff shifted earlier due to higher articulation point density (78 vs 7) and keyword heterogeneity. See `docs/run_002_real_data.md` for full analysis.

**Note on scale limit:** `hce-paper.md` (1150 nodes) stalls the naive O(V·(V+E)) salience computation. Tarjan's algorithm (O(V+E)) is required to run larger files — noted as V1 in architecture.

## Run 003 Results (stability test — multiple corpus sizes)

| Sample | Nodes | Compression cliff | Component cliff | Provenance cliff |
|---|---:|---:|---:|---:|
| HCE-INDEX.md | 235 | none detected | 0.20 | 0.05 |
| HCE-CONSTITUTION 33% | 150 | none detected | 0.20 | 0.10 |
| HCE-CONSTITUTION 66% | 252 | none detected | 0.20 | 0.10 |
| HCE-CONSTITUTION full | 344 | 0.40 | 0.25 | 0.05 |

**Key finding:** No drift observed where a cliff is detectable; the full-size real corpus still cliffs at 0.40. Smaller corpora did not exhibit a sharp enough single-step fidelity drop to trigger the current heuristic, suggesting either smoother degradation or insufficient vocabulary diversity at smaller scales.

## Run 004 Results (weight sweep — HCE-CONSTITUTION.md)

| Weight config | Compression cliff | Component cliff | Provenance cliff |
|---|---:|---:|---:|
| default (0.4 / 0.3 / 0.3) | 0.40 | 0.25 | 0.05 |
| recency-heavy (0.8 / 0.1 / 0.1) | 0.80 | 0.10 | 0.05 |
| degree-heavy (0.1 / 0.8 / 0.1) | none detected | 0.25 | 0.10 |
| edge-heavy (0.1 / 0.1 / 0.8) | none detected | 0.25 | 0.10 |
| equal (0.33 / 0.33 / 0.34) | 0.35 | 0.25 | 0.10 |

**Key finding:** Cliff location is **weight-sensitive** (detected range 0.35 → 0.80). The result is therefore not a pure topology law under the current salience definition; salience weighting materially changes which nodes survive at moderate thresholds.

## Run 005 Results (bridge strategy comparison — HCE-CONSTITUTION.md)

| Strategy | Compression cliff | Component cliff | Provenance cliff | Window |
|---|---:|---:|---:|---:|
| STUB | 0.40 | 0.25 | 0.05 | 0.15 |
| DROP | none detected | 0.25 | 0.05 | none |
| KEEP | none detected | 0.25 | 0.05 | none |

**Key finding:** `STUB` is the only strategy that yields a detectable semantic recovery window under the current heuristic. `DROP` and `KEEP` do not produce a sharp >0.15 single-step fidelity collapse, which means the current cliff detector treats them as “no cliff detected” rather than “later cliff.” This is strong evidence for the stub mechanism, but also signals that the cliff heuristic should be refined for gradual-decay cases.

## Dependencies

- Python ≥ 3.11
- pandas, matplotlib (runtime)
- pytest (test)
- No NLP, no embeddings, no LLMs, no network calls
