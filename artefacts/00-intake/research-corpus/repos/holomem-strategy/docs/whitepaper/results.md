# Results

## 5.1 Synthetic baseline (Run 001)

| Metric | Value |
|---|---:|
| Compression cliff | 0.55 |
| Component cliff | 0.25 |
| Provenance cliff | 0.05 |

At the compression cliff event, fidelity falls from **0.621** to **0.345** in one step (**27.6pp** drop).

## 5.2 Real-data run (Run 002)

| Metric | Value |
|---|---:|
| Compression cliff | 0.40 |
| Component cliff | 0.25 |
| Provenance cliff | 0.05 |

Canonical operating points published for Run 002:

- At **θ = 0.45**: fidelity **0.6967**, compression ratio **3.5833**
- At **θ = 0.55**: fidelity **0.56**

## 5.3 Failure-ordering stability

Across published runs, ordering is stable: provenance first (**0.05**), topology next (**0.25**), semantics last (**0.40–0.55**).

## 5.4 Control-surface evidence (Run 006)

| Recency | Degree | Edge | Compression cliff |
|---:|---:|---:|---:|
| 0.20 | 0.20 | 0.60 | 0.45 |
| 0.20 | 0.40 | 0.40 | 0.45 |
| 0.20 | 0.60 | 0.20 | 0.45 |
| 0.40 | 0.20 | 0.40 | 0.55 |
| 0.40 | 0.40 | 0.20 | 0.55 |
| 0.60 | 0.20 | 0.20 | 0.65 |

Summary statistics: min **0.45**, max **0.65**, mean **0.517**, range **0.20**.

## 5.5 Bridge-stub recovery window

Published analysis reports that with bridge stubs the graph can remain connected where naive deletion would fragment earlier (example: dropping `bridge_0` around **θ = 0.10** would split into **3** components without stubs).

Reported operating points (Run 001 analysis):

- **θ = 0.35**: **1.8×** compression, **90%** fidelity
- **θ = 0.45**: **2.8×** compression, **76%** fidelity
- **θ = 0.50**: **3.5×** compression, **62%** fidelity
- **θ = 0.55**: **6.0×** compression, **35%** fidelity

## Sources

- `data/inputs/run_001_summary.md`
- `data/inputs/run_002_summary.md`
- `data/inputs/run_006_cliff_surface_summary.md`
- `data/inputs/latest_result.md`
- `data/inputs/cliff-analysis.md`