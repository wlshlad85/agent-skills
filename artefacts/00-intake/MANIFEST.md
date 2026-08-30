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

## Repositories — pointer only

98 repos are reachable. Clustered by relevance in `research-corpus/REPO-INDEX.md`. None cloned
yet: cloning ~25 repos and extracting their docs is a substantial pass of its own and belongs
in the next session, scoped to READMEs/`docs/`/ADRs rather than source trees.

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
