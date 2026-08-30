# Recall

**Persistent memory for AI agents — forget nothing, compress everything.**

Recall is a thin API wrapper around the [HCE (Holographic Context Engine)](../hce) that gives any AI agent a persistent, compressed, provenance-aware memory store. Send messages in, get compressed context back — with token counts, fact extraction, and full audit trails.

---

## Quick Start

```bash
# Install
cd ~/Dev/recall
npm install

# Copy env
cp .env.example .env

# Start server (prints a default API key on first run)
npm start
```

### Create an API Key

```bash
curl -X POST http://localhost:3002/admin/keys \
  -H "Content-Type: application/json" \
  -H "X-Admin-Secret: change-me-in-production" \
  -d '{"name": "my-agent", "plan": "free"}'
```

---

## Endpoints

### `POST /v1/remember` — Store messages

Send a batch of messages to be stored and compressed.

```bash
curl -X POST http://localhost:3002/v1/remember \
  -H "Authorization: Bearer rk_live_YOUR_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "agent_id": "my-agent",
    "session_id": "session-001",
    "messages": [
      {"role": "user", "content": "My name is Alice and I prefer dark mode."},
      {"role": "assistant", "content": "Got it, Alice! Dark mode it is."}
    ]
  }'
```

**Response:**
```json
{
  "stored": 2,
  "facts_extracted": 14,
  "memory_tokens": 42,
  "raw_tokens": 280,
  "compression": "85%",
  "session_id": "session-001",
  "agent_id": "my-agent"
}
```

---

### `GET /v1/recall` — Retrieve context

Get compressed context for an agent, optionally filtered by query or session.

```bash
curl "http://localhost:3002/v1/recall?agent_id=my-agent&query=user+preferences" \
  -H "Authorization: Bearer rk_live_YOUR_KEY"
```

**Response:**
```json
{
  "agent_id": "my-agent",
  "session_id": null,
  "query": "user preferences",
  "context": "═══ WORLD MODEL ═══\n• Alice prefers dark mode...",
  "world_model": "...",
  "entity_states": [...],
  "themes": [...],
  "stats": { "totalTokens": 42, ... }
}
```

---

### `GET /v1/explain/:fact_id` — Trace provenance

Trace any fact back to its source messages.

```bash
curl "http://localhost:3002/v1/explain/sha256_abc123..." \
  -H "Authorization: Bearer rk_live_YOUR_KEY"
```

**Response:**
```json
{
  "fact_id": "sha256_abc123...",
  "provenance": {
    "atom": { "content": "Alice prefers dark mode", ... },
    "messages": [{ "role": "user", "content": "My name is Alice..." }]
  }
}
```

---

## Plans

| Plan  | Monthly calls |
|-------|--------------|
| free  | 1,000        |
| pro   | 50,000       |
| scale | 500,000      |

---

## Docs

Full documentation: [https://recall.dev/docs](https://recall.dev/docs) _(coming soon)_
