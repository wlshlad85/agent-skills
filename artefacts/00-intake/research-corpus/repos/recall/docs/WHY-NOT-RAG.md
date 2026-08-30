# Why Not Just Use RAG?

RAG retrieves documents. Recall compresses understanding.

| Feature | RAG | Recall (HCE) |
|---------|-----|-------------|
| Stores | Text chunks | Structured world model |
| Compression | None | 3.8-5.1x |
| Provenance | "This chunk matched" | Full chain to source message |
| Contradictions | Retrieves both | Detects and flags |
| Token cost | Linear growth | Bounded by world model |
| Auditability | Which chunk | Why the AI believes it |

RAG answers: "What documents are relevant?"
Recall answers: "What does this agent know, and where did it learn it?"

One is search. The other is memory.
