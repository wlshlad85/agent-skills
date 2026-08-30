# Component scoring rubric

Score each candidate 1–5 per dimension. **Weight the dimensions per component and justify the
weighting** — an unweighted average hides the tradeoff that actually matters. A governor is
mostly `Control` and `Observability`; a memory tier is mostly `Ownership` and `Provenance`.

| Dimension | 1 | 3 | 5 |
|---|---|---|---|
| **Ownership** | Vendor-hosted; dies if the vendor does | Portable with effort | Runs entirely on our infrastructure |
| **Compounding** | Stateless; each run starts fresh | Accumulates, degrades without tending | Accumulates and improves with use |
| **Provenance** | Anonymous writes | Origin recoverable with effort | Every write carries source, time, actor |
| **Correctability** | Wrong entries are stuck | Correctable manually | Correction is a first-class path |
| **Control** | Fires on a fixed schedule only | Configurable triggers | Sets its own rate within a declared budget |
| **Observability** | Opaque | Logs exist | Every decision records its reason |
| **Cold-start** | Useless until heavily populated | Degraded but usable when empty | Useful on day one |
| **Substrate fit** | Assumes a human in the loop | Scriptable | Designed for an agent operator |
| **Swap cost** | Rewrites the neighbours | Adapter needed | Drop-in |
| **Operational cost** | Constant attention | Occasional | Runs unattended |

## Scoring rules

- Score what you **observed**. A README claim is `documented`, not observed — mark it and
  discount it.
- The boring option (a file, a cron, a SQL table) is scored on the same rubric as everything
  else. It frequently wins, and a bakeoff that excludes it is theatre.
- A candidate scoring 5 on Compounding and 1 on Correctability is a **trap**: it accumulates
  errors it cannot fix. Flag that combination explicitly wherever it appears.
- Record the predicted winner before scoring. The prediction gap is a result in its own right.
