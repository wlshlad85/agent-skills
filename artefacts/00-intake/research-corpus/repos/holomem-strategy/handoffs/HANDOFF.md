# Handoff: holomem-strategy

## Current state
Repo initialised with full folder structure. Priority files populated. Data pipe is live — published artefacts flowing from holomem-v0 into holomem-strategy.

## What exists
- Architecture docs: data-contract.md, repo-boundaries.md (populated)
- Whitepaper outline: outline.md (headings only)
- GraphContext PRD: graphcontext-integration-prd.md (headings only)
- Decision records: ADR stubs created (adr-001 through adr-004)
- Data pipeline: **active** — 7 artefacts ingested

## Published artefacts ingested (2026-03-17)
Source: `holomem-v0/output/published/`
Target: `holomem-strategy/data/inputs/`

| File | Source in holomem-v0 | Description |
|------|---------------------|-------------|
| `run_001_summary.md` | `output/runs/run_001/notes.md` | Synthetic data run — baseline |
| `run_002_summary.md` | `output/runs/run_002/notes.md` | Real data run — Constitution of US |
| `latest_sweep.csv` | `output/runs/run_002/sweep.csv` | Weight sweep data from latest real-data run |
| `latest_cliff_plot.png` | `output/runs/run_002/sweep.png` | Cliff visualisation from latest sweep |
| `assumptions.md` | `docs/assumptions.md` | Experiment assumptions and constraints |
| `cliff-analysis.md` | `docs/cliff-analysis.md` | Cliff detection and analysis |
| `latest_result.md` | `docs/result.md` | Current headline result |

## Contract enforced
Only artefacts explicitly published to `holomem-v0/output/published/` were ingested. No raw logs, test fixtures, scratch outputs, or direct source-code imports crossed the boundary. See `docs/architecture/data-contract.md`.

## What the next agent should do
1. Draft full content for `docs/prd/graphcontext-integration-prd.md` using ingested data
2. Draft full content for `docs/whitepaper/outline.md` (expanded with descriptions)
3. Populate ADRs with context, decision, and consequences
4. Create initial mermaid diagrams in `diagrams/`
5. Synthesise `data/inputs/` into `docs/runs/` analysis docs

## Key constraints
- This repo is strategy-only. No experiment code, no tests, no runtime.
- Only published artefacts from holomem-v0 may enter `data/inputs/`.
- See `docs/architecture/data-contract.md` for the full contract.

## Where to find experiment data
`holomem-v0/output/published/` — only stable, reviewed artefacts.
