You are working inside the holomem-v0 repository.

This repo is a deterministic research harness for graph-based memory compression. It already has:
- full implementation
- 71 passing tests
- 5 experiment runs (synthetic + real + scaling + weights + bridge strategies)
- confirmed compression cliff and failure ordering

Your task is to EXTEND the experiment, not refactor or redesign it.

Strict constraints:
- DO NOT change core architecture (graph, compress, retrieve, experiment)
- DO NOT introduce embeddings, NLP, or external dependencies
- DO NOT tune salience or logic unless explicitly required for measurement
- Maintain deterministic behaviour
- All new work must be testable and reproducible

---

## Task

Implement improved cliff detection and a "cliff surface" experiment.

### 1. Improve cliff detection

Current:
- single-step drop > 0.15

Add:
- gradient-based detection (delta fidelity / delta threshold)
- optional curvature (second derivative)
- support both sharp and gradual cliffs

Output:
- update detect_cliff() to return:
  - step_cliff
  - gradient_cliff
  - provenance_cliff
  - component_cliff

### 2. Implement cliff surface experiment

Create: experiments/cliff_surface.py

Sweep:
- salience weights (recency, degree, edge_contribution)
- threshold

For each configuration:
- run threshold sweep
- record detected cliff

Output:
- CSV: weight_config → cliff_location
- plot: cliff location vs weight parameters

### 3. Add tests

- ensure cliff detection works on sharp-drop cases
- ensure cliff detection works on gradual-decay cases
- ensure outputs are deterministic

### 4. Update docs minimally

Update docs/result.md with this statement:
"Compression cliff is a function of graph structure, salience weighting, and compression strategy, while failure ordering remains invariant."

### 5. Publish artefacts

After all tests pass, copy stable outputs to output/published/:
- cliff_surface_sweep.csv
- cliff_surface_plot.png
- updated result.md

---

## Output

After implementation:
1. Show changed files
2. Show new experiment output (CSV + plot)
3. Explain differences between old and new cliff detection
4. Confirm all tests pass

Do not expand scope beyond this.
