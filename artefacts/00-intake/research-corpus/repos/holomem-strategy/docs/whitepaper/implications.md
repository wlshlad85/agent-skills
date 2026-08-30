# Implications

For product systems, the boundary should be exposed as runtime state:

- current compression threshold
- estimated cliff location
- safety margin (headroom)

Run 006 indicates this boundary is tunable through weights: min **0.45**, max **0.65**, mean **0.517**, range **0.20** across six configurations. Run 001 vs Run 002 shows topology/data regime materially changes safe operation (**0.55** vs **0.40**).

Operationally, topological fragmentation at the component cliff (**0.25** in both published runs) is the earliest actionable warning before semantic collapse.

## Sources

- `data/inputs/run_001_summary.md`
- `data/inputs/run_002_summary.md`
- `data/inputs/run_006_cliff_surface_summary.md`
- `data/inputs/latest_result.md`