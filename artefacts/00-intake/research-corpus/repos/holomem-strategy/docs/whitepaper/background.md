# Background

Graph memory systems represent information as relational structure, not just token sequences. Compression therefore changes both semantic payload and graph connectivity.

Holomem V0 was deliberately scoped as a deterministic structural harness: no embeddings, no LLM generation, and keyword retrieval only. This isolates compression dynamics from model variance and external service effects.

The working hypothesis is phase-transition-like behavior: below a critical region, quality degrades gradually; near the cliff, small threshold moves can cause disproportionately large semantic loss.

## Sources

- `data/inputs/assumptions.md`
- `data/inputs/cliff-analysis.md`
