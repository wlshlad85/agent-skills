# Recall FAQ

**Q: How is this different from RAG?**
RAG retrieves document chunks by similarity. Recall compresses conversations into a structured world model with provenance. See [WHY-NOT-RAG.md](WHY-NOT-RAG.md).

**Q: What LLM does Recall use?**
Recall uses HCE for compression (no LLM needed for core storage). Extraction can use Ollama (local), Claude, or OpenAI.

**Q: Can I self-host?**
Yes. Recall runs on any machine with Node.js 25+ and SQLite. Zero external dependencies. No cloud required.

**Q: How much does it cost to run?**
~$25-50/month on a basic VPS. Ollama is free. No API costs if you use local models.

**Q: How do I migrate from Mem0/Zep?**
Export your conversation history and replay it through `POST /v1/remember`. Recall will compress and index it.

**Q: What's the compression ratio?**
3.8-5.1x in benchmarks. Typical agent conversations see ~80% token reduction.

**Q: Can I trace a fact back to its source?**
Yes. Every fact has a provenance chain: World Model → Entity → Cluster → Atom → Source Message. Use `POST /v1/explain`.

**Q: Is there a free tier?**
Yes. Free tier includes basic rate limits and single-agent usage.

**Q: What data format do messages need?**
OpenAI-compatible: `[{role: "user", content: "..."}, {role: "assistant", content: "..."}]`

**Q: Does it work with LangChain/CrewAI/OpenClaw?**
Yes. It's a REST API — any framework that can make HTTP requests works.
