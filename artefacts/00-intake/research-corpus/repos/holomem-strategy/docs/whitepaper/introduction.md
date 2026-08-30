# Introduction

Long-running agents accumulate structured memory (episodes, entities, relations) that must be compressed to fit finite execution budgets. The central question is not whether to compress, but how far compression can proceed before retrieval quality fails.

Published Holomem V0 outputs establish that this failure boundary is measurable and variable: **0.55** in the synthetic baseline and **0.40** in a real-data run. That spread alone rejects a single global threshold policy.

This paper addresses three questions:

1. Is there a measurable destructive boundary for graph-memory compression?
2. What fails first as compression increases?
3. Can that boundary be used as a runtime control signal?

Our contribution is an evidence-grounded framing: compression is a structural control problem with measurable headroom.

## Sources

- `data/inputs/run_001_summary.md`
- `data/inputs/run_002_summary.md`
