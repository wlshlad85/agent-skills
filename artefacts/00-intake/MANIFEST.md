# Corpus manifest

Every item, where it came from, when it was retrieved, and how far it can be trusted.
Retrieved **2026-08-30** unless stated.

Trust levels: `verbatim` (exact source text) · `extracted` (text pulled from HTML, formatting
lost, wording intact) · `pointer-only` (we know it exists; contents not retrieved).

## Transcript — the founding document

| Item | Source | Trust | In repo |
|---|---|---|---|
| Podscripts mirror (6,962 w) | podscripts.co | verbatim | **no** — gitignored |
| PodcastTranscript.ai mirror (7,613 w) | podcasttranscript.ai | verbatim | **no** — gitignored |

Both held locally as pipeline input. See `transcript/SOURCES.md` for why they are not committed
and how to re-fetch them. Two mirrors are kept deliberately so Stage 0 can cross-check.

Confirmed present in both: the "do those five things" spine, and the 90-day progression anchored
at **week one**, **week four**, **week 12**.

## Artifacts — retrieved and extracted

All authored by the repo owner. Extracted to `research-corpus/artifacts/`.

| File | Words | Why it matters |
|---|---|---|
| `the-agent-house.txt` | 5,139 | **A prior 90-day plan on Garry's framing** — Cardiff, Aug→Nov 2026, with Definition / Doctrine / Edge / Roster / Roadmap / Guardrails. Closest thing to an existing constitution draft. |
| `openclaw-invention-graveyard.txt` | 20,637 | Largest single document in the corpus. Ideas tried and abandoned — a negative-result record, which is what stops the bakeoff re-running dead experiments. |
| `yc-internal-ai-stack.txt` | 2,639 | Pete Koomen + **Tom Blomfield** ("Building an AI-Native Company"). Contains a section titled *"What they never explain"* — pre-identified silences. |
| `the-openclaw-question.txt` | 2,452 | Framing document on the OpenClaw decision. |
| `openclaw-anatomy-map.txt` | 1,445 | **Empirical telemetry** from the live install, read-only scan 2026-08-22: 26 of 70 plugins enabled and only 5 ever persisted state; 33 of 113 skills ever used; 1 of 5 agents doing the work; 1 of 23 models carrying 82% of traffic. |
| `agi-agents-handoff.txt` | 1,276 | Seven Grok agents as a folders-as-agents workspace; PR #6 on `folders-as-agents`. |

**Total extracted: 32,644 words.**

The anatomy map is the single most useful item for Stage 4. It is measured usage of a real
agent install, and it says most capability goes unused — which is a prior the bakeoff should
take seriously before adding more of it.

## Artifacts — pointer only

Not retrieved. Each read costs ~10KB of frame boilerplate and returns no content in-context
(it only saves the file), so the marginal ones were left for a follow-up pass rather than spent
on now. All are readable at any time.

| Artifact | URL | Judged |
|---|---|---|
| openclaw-forecast.md | https://claude.ai/code/artifact/586211e6-5db9-446e-ad2a-bb0ca2a54eb2 | likely relevant |
| Ontology Tradecraft | https://claude.ai/code/artifact/d7686031-224c-4ce3-8845-7c484fc2d396 | likely relevant — memory/ontology |
| put-the-coat-to-work.md | https://claude.ai/code/artifact/6180e296-f414-4233-b736-dbb81e544165 | unknown |
| The Accountability Beat | https://claude.ai/code/artifact/a52f2f32-86f6-476a-8bea-ae4b25cae4d3 | probably off-topic |
| Pensaer — Signature Verbs | https://claude.ai/code/artifact/2c1ed847-88d3-4b72-8105-f1d8f7165d18 | different project (BIM) |
| video-playbook-pipeline.md | https://claude.ai/code/artifact/387cd330-afd3-4cb2-9c07-3065218aad4f | probably off-topic |

To add any of them: read the artifact, then re-run the extractor in
`research-corpus/artifacts/` — it processes every saved `artifact-*.html` it finds.

## Repositories — first pass done

98 repos are reachable, clustered by relevance in `research-corpus/REPO-INDEX.md`.

**Four cloned and extracted** (2026-08-30), chosen to attack the ledger's largest gap — the
unspecified librarian. Docs only (`*.md`, `*.txt`); source trees were not copied.

| Repo | Files | Words | Carries |
|---|---|---|---|
| `holomem-strategy` | 55 | 33,862 | whitepaper, PRDs, run summaries, integration architecture |
| `graphcontext-evals` | 9 | 15,573 | retrieval evals against 4 OSS codebases, 8 scored queries |
| `holomem-v0` | 16 | 13,418 | V0 experiment reports, V1 architecture spec |
| `recall` | 10 | 2,593 | API docs, benchmarks, competitor matrix, WHY-NOT-RAG |

**Total: 65,446 words** in `research-corpus/repos/`.

**Extraction rule:** `*.md` and `*.txt` only, excluding `.git/` and `node_modules/` — and
excluding **dependency and build manifests**. A first pass swept in `holomem-v0/requirements.txt`
(`pandas`, `matplotlib`), which Socket Security correctly flagged as this repo declaring two new
direct Python dependencies. `agent-skills` is a documentation project with no Python code, so
that was a false signal introduced by the extraction, not a real dependency. Removed.
Any future pass must exclude `requirements*.txt`, `package*.json`, `Pipfile*`, `constraints*.txt`
and lockfiles — they are build inputs, not documentation.

Findings mapped against the ledger's nine silences: **`research-corpus/REPO-FINDINGS.md`** —
read this before Stage 1. Three silences answered, two partially, one (L-53, triggering)
untouched.

Highest-value repos still uncloned: `hce` and `hce-middleware` (the engine under `recall`),
then the loops cluster for L-53.

## Sessions — pointer only, and why

`research-corpus/SESSION-INDEX.md`. **Contents are not retrievable from this container** — the
Claude Code Remote server exposes no `list_events` tool, and `get_session` returns metadata
only. Titles and dates give a map of where the thinking happened; the thinking itself does not
come with it. No summaries have been invented for these.

## Channels checked and found empty

Recorded so nobody spends the effort twice:

- **Google Drive** — two broad `search_files` queries (`'Garry Tan'|'own your intelligence'|
  'personal AGI'|'openclaw'`, then `'agent'|'AGI'|title contains 'AI'`) both returned `{}`.
- **Gmail** — 44 hits, essentially all vendor newsletters and `openclaw/openclaw` CI mail. One
  item of possible interest: an OpenAI task update, *"Decide Aurora Direction: Pause OpenClaw
  orchestration and validate Richie Operator"* (2026-07-22).
- **Local filesystem** — container is fresh; `~/.claude/projects` holds only this session.
- **Peer sessions** — `ListAgents` reports no other running session to message.
