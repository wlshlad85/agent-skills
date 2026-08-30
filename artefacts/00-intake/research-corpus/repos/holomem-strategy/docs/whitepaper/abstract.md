# Abstract

Holomem V0 shows that graph-memory compression has an observable destructive boundary (“compression cliff”) rather than a universally safe fixed threshold. In published runs, the compression cliff is **θ = 0.55** on the synthetic baseline and **θ = 0.40** on the real-data run. The same three-stage degradation ordering appears in both: **provenance loss (0.05) → topological fragmentation (0.25) → semantic collapse (0.40–0.55)**.

Run 006 further shows weight sensitivity: across six salience-weight configurations, cliff location spans **[0.45, 0.65]** (mean **0.517**, range **0.20**), with recency weight as the dominant control axis at this grid resolution. In Run 001, the cliff event is sharp: fidelity drops from **0.621** to **0.345** in one threshold step, a **27.6 percentage-point** collapse.

The resulting product interpretation is operational: compression should be controlled against a graph-specific boundary with explicit safety margin, not treated as token-budget heuristics alone.

## Sources

- `data/inputs/run_001_summary.md`
- `data/inputs/run_002_summary.md`
- `data/inputs/run_006_cliff_surface_summary.md`
- `data/inputs/latest_result.md`
- `data/inputs/cliff-analysis.md`
