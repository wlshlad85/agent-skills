# Repository index

98 repos reachable, all with push access. Clustered by relevance to the personal AGI build.
**None cloned yet** — pointer-only. Cloning and extracting docs is the next session's pass, and
should take READMEs, `docs/`, ADRs and design notes, not source trees.

## Live AGI workspace
| Repo | Pushed | Note |
|---|---|---|
| `wlshlad85/folders-as-agents` | 2026-08-30 | Most active. PR #6 open. The current build. |

## Memory
`wlshlad85/recall` · `holomem-v0` · `holomem-strategy` · `atom-store`

Directly relevant to the machine-property memory tiers. `holomem-strategy` likely carries prior
reasoning about the approach; check it before designing tiers from scratch.

## Context and retrieval
`graphcontext` · `graphcontext-experiments` · `graphcontext-evals` · `context-lens` ·
`context-lens-proxy` · `context-lens-app` · `viable-subgraph-experiment` · `mvg-core` ·
`mvg-system` · `mvg-complete` · `mvg-workbench` · `mvg-papers` · `mvg-ses-analysis`

`graphcontext-evals` is worth pulling early — existing eval harnesses are reusable in Stage 4.
Several of these are archived; archived is not irrelevant, it is a negative result.

## Loops and control
`meridian-loop` · `meridian-research` · `failure-loop` · `llm-control-plane` ·
`conductor-playground` · `ariadne-fabric` · `trading-research-loop`

`failure-loop` and `llm-control-plane` bear on the attention-budget governor.

## Agents and skills
`agent-skills` (this repo) · `myagent` · `founderos` · `ultrathink-pilot` · `openclaw` (fork) ·
`clawhatch/clawhatch` · `pocket-pick` (fork)

## Spec tooling
`spec-kit-Better` · `QuickSpec` — prior art for Stage 5 output format.

## Reliability and evidence
`reliable-llm` · `Evidentia` — bear on Stage 4 methodology and the evidence discipline.

## Out of scope
Pensaer/BIM (`Pensaer-BIM`, `pensaer-v3`, `pensaer-kernel`, `pensaer-ifc*`, …), trading
(`btc-*`, `quant`, `crypto-rf-trading-system`, …), and one-off web projects. Listed here only so
the exclusion is deliberate and recorded rather than an oversight.
