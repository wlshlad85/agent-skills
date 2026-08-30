# Data Contract Between holomem-v0 and holomem-strategy

## Producer
holomem-v0

## Consumer
holomem-strategy

## Allowed inputs
- run summaries (.json, .md)
- sweep data (.csv)
- selected figures (.png)
- assumptions and cliff analysis docs
- stable diagrams

## Forbidden inputs
- direct source-code imports
- test fixtures
- scratch outputs
- raw logs unless explicitly approved

## Rule
Only artefacts published under `holomem-v0/output/published/` may be copied into `holomem-strategy/data/inputs/`.
