# Core Result — Holomem V0

Holomem V0 demonstrates that graph-based memory compression exhibits a compression cliff:

- Synthetic data: θ ≈ 0.55
- Real data: θ ≈ 0.40

Below this threshold:
- compression is efficient
- retrieval fidelity remains high

Above this threshold:
- semantic retrieval degrades sharply

Across both datasets, failure follows a consistent order:
1. provenance loss (θ ≈ 0.05)
2. topological fragmentation (θ ≈ 0.25)
3. semantic collapse (θ ≈ 0.40–0.55)

Bridge-aware stub compression preserves a semantic recovery window after topology begins to fail.
