# holomem-strategy

Strategy, research synthesis, and product planning for the Holomem project.

## What this repo is for
- Whitepaper drafting and publication
- GraphContext integration PRD
- Architecture decisions (ADRs)
- Research synthesis from experiment runs
- Handoff documentation

## What this repo is NOT for
- Experiment runtime or source code
- Tests or test fixtures
- Raw log parsing
- Direct code execution

All experiment work lives in `holomem-v0`.

## Structure

```
docs/           — whitepaper, PRDs, architecture, decisions, run analyses, strategy
data/inputs/    — published artefacts from holomem-v0
data/snapshots/ — timestamped copies (gitignored)
diagrams/       — mermaid architecture and flow diagrams
prompts/        — reusable prompts for agent-assisted drafting
handoffs/       — context for agent handoffs
```

## Data flow
Only artefacts published under `holomem-v0/output/published/` may be copied into `data/inputs/`. See `docs/architecture/data-contract.md` for the full contract.
