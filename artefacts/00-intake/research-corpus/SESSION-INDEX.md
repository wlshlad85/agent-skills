# Session index

A map of where the thinking happened — **not** a record of the thinking itself.

## Why contents are missing

The Claude Code Remote server in this container exposes no `list_events` tool, and
`get_session` returns metadata only. Past session transcripts therefore **cannot be read from
here**. Every row below is a pointer. No summary has been written from a title, because a
summary invented from a title is worse than an honest gap — it looks like recovered content.

To recover one: open it in the Claude web UI and export, or re-run the reasoning against this
now-consolidated corpus, which may be the better option for the older ones.

## Directly on-topic

| Session ID | Title | Date | Notes |
|---|---|---|---|
| `session_01PUfH5Ka1Dfsn8Yhm9es58x` | Gary Tan "Own Your Intelligence" transcript | 2026-08-23 | **The transcript session.** Highest-value recovery target. |
| `session_01Vjc5zeggKCNbj2W8X2Tt7Q` | Android Moto06 AGI personal agents | 2026-08-30 | Live. Repo `folders-as-agents`, PR #6. Produced *AGI Agents Handoff* (extracted). |
| `session_013oz72V7KBAdJWz8cpkXNcn` | openclaw agi ideas retrieval | 2026-08-22 | An earlier consolidation attempt — worth recovering for what it already found. |
| `session_01RFKJgq3Mqi6kNagZDTznkS` | OpenClaw infrastructure primitives invention | 2026-08-23 | Likely the source of *Invention Graveyard* (extracted). |
| `session_01AXWspipxZKAbCPVcMg12Dw` | Dispatch background conversation | 2026-08-23 → 08-30 | **The Cowork dispatches.** Tags: `cowork-dispatch-local`, `product:cowork`. |
| `session_01RPmBzDbcxPWUYNWCSqvhU3` | Folder-agents architecture refactor | 2026-08-25 | PR #5, review-ready. Architecture decisions for the agent workspace. |
| `session_01EKWKftUzWWQWc8r5gjLcoG` | Evals versus outcome logging | 2026-08-23 | Directly relevant to Stage 4 methodology. |
| `session_012VXQphR4q7PSMjurBvRBRq` | (OpenClaw beta changelog) | 2026-08-22 | Summary line records: *"derived 5 structural moats vs vendor"*. |

## Adjacent

| Session ID | Title | Date |
|---|---|---|
| `session_01MfTpjQhVLSBzF1j5D6tvqm` | youtube link ingestion pipeline | 2026-08-24 |
| `session_01LUDAzwgN69H1UjMPfB4CAW` | OpenClaw TUI startup issue | 2026-08-23 |
| `session_01U1gNVgAGHFJh8AjH16MnYa` | causal-synthesis session recovery | 2026-08-25 |
| `session_01PQfF3XQ1z4Rv6LxSsZ5EKb` | (skill-repair method design) | 2026-08-25 |
| `session_01W9nvfzi1jpfojmCum6jHib` | openclaw path typo resolution | 2026-08-24 |
| `session_01XhCx3KPVS8itjXXAXUdYCm` | Recovery key | 2026-08-29 |

## Coverage

`list_sessions` returned 40 with `has_more: true` — this index is **not exhaustive**. Older
sessions exist beyond the first page and have not been enumerated. Paginate with `after_id`
from the last row if a fuller map is wanted.
