# GraphContext — Master Plan

**Status:** Draft
**Date:** 17 March 2026
**Author:** Steve / Pensaer
**Grounded in:** Holomem V0 Runs 001, 002, 006

---

## How this document works

This is the single source of truth for the GraphContext product. It replaces the separate positioning, GTM, roadmap, risks, research, and architecture documents by combining them into one stage-gated system.

**The rule is simple: no phase begins until every gate criterion from the previous phase has been met.** Gate criteria are binary — pass or fail. There are no partial passes and no waivers. If a gate fails, the team either fixes the failing criterion or kills the phase and pivots.

Each phase contains five sections: what we build, what we sell, what we validate, what can kill us, and the gate to the next phase.

## Immediate execution lock (V0 scientific exit)

For the current execution window, work is scoped to **exactly three** remaining V0 experiment tasks:

1. upgrade cliff detection
2. run cliff surface
3. run one larger real corpus

Then freeze V0 science.

After freeze, execution order is locked to:

1. write the whitepaper
2. build the controller
3. start pilots

Tracking artifact: `docs/strategy/v0-scientific-exit-checklist.md`.

---

## The product

GraphContext tells memory-dependent AI systems exactly how much they can compress before retrieval breaks — and stops them before they cross that line.

It is a runtime compression-safety layer for graph-based agent memory. Three capabilities: boundary estimation (where is the cliff?), safety-margin enforcement (stay below it), and bridge-aware stubbing (preserve recoverability when compressing structural nodes).

The core insight from Holomem V0: the safe compression limit is not a constant. It shifts from θ = 0.55 on synthetic graphs to θ = 0.40 on real-data graphs, and spans [0.45, 0.65] across salience-weight configurations. A universal fixed threshold is provably wrong. The product replaces it with per-graph adaptive estimation.

---

## The market

**Primary ICP:** AI infrastructure teams at Series B+ companies building agent platforms, RAG pipelines, or multi-turn conversational products. 2–10 engineers on the memory/context layer. Qualifying signal: they already have a graph database and retrieval evaluation metrics.

**Secondary ICP:** AI-native startups (seed to Series A) on LangGraph, CrewAI, or AutoGen. Want a drop-in integration, not a research project.

**Tertiary ICP:** Enterprise AI platform teams (F500). Longer sales cycle, higher compliance requirements, larger contracts.

**No direct competitors observed.** Four adjacent categories exist (context-window managers, graph databases with TTL, RAG re-rankers, summarisation-based compression) — all orthogonal. GraphContext operates at the structural layer, upstream of retrieval.

---

## Scaling laws (applied throughout)

These relationships, derived from V0 evidence, inform every phase:

| Relationship | Source | Product implication |
|-------------|--------|-------------------|
| θ_cliff ≈ 0.5 × w_recency + 0.35 | Run 006, 3 points | Cliff prediction without sweep; "compression budget dial" UX |
| Component cliff ≈ 0.25–0.30 (constant) | Run 006, invariant across 6 configs | Universal early-warning band; no per-graph calibration |
| Provenance cliff ≈ 0.05 (constant) | Run 006, invariant across 6 configs | First failure signal; trivially cheap to monitor |
| Sampled detection accuracy ≈ ±δ/2 | Theoretical (δ = sample spacing) | 10 samples → ±0.025 accuracy; enables <200ms API |
| Stub overhead ≈ 24 bytes/node | Architecture (3 fields × 8 bytes) | <5% size overhead at typical stub ratios |
| Tarjan's: O(V+E) vs naive O(V·(V+E)) | Algorithm theory | 100× node scale increase (500 → 50K+) |

---

## Moat model

The moat evolves with each phase. Each phase's gate is designed to strengthen the next layer.

| Period | Primary moat | Vulnerability |
|--------|-------------|---------------|
| Phase 0–1 (months 0–3) | Problem framing + evidence base | Competitor replicates V0 in ~3 months |
| Phase 2 (months 3–6) | Algorithm composition + SDK integrations | Framework-native implementations emerge |
| Phase 3 (months 6–12) | Integration depth + data flywheel | Platform-level competition (LangChain/Neo4j build it in) |
| Phase 4–5 (months 12–30) | Data flywheel + enterprise contracts | Standard SaaS defensibility |

---

## PHASE 0: Research Foundation

**Timeline:** Complete (current state)

### What exists

- Holomem V0 deterministic harness: threshold sweep, cliff detection, bridge-aware stubbing
- Published evidence: 2 corpora, 6 weight configurations, 3 failure modes characterised
- Whitepaper: submission-ready, all claims verified against source artefacts
- API design: 6 types, 4 interfaces, 8 REST endpoints (documented, not implemented)
- Control surface model: θ_cliff = g(topology, weights, strategy), empirically mapped at step 0.2

### Evidence boundary

Keyword retrieval only. No embeddings. ~500-node scale limit (naive articulation detection). Six weight configurations at step 0.2. Two corpora total.

### GATE 0 → 1 ✅ PASSED

| # | Criterion | Result |
|---|-----------|--------|
| G0.1 | Compression cliff detected in ≥2 independent corpora | ✅ Synthetic (θ=0.55) + real-data (θ=0.40) |
| G0.2 | Three-stage failure ordering reproduced in both corpora | ✅ Provenance (0.05) → topology (0.25) → semantics (0.40–0.55) |
| G0.3 | Bridge-aware stubbing demonstrated to delay semantic collapse | ✅ Run 001: stubs preserve topology after component cliff |
| G0.4 | Cliff location shown to vary with salience weights | ✅ Run 006: range [0.45, 0.65] across 6 configs |
| G0.5 | All quantitative claims in whitepaper verified against published artefacts | ✅ Verification agent confirmed zero mismatches |

---

## PHASE 1: Open-Source Diagnostic

**Timeline:** Months 1–3
**Goal:** Make the compression cliff visible to anyone with a graph.

### What we build

| Deliverable | Description | Scaling law |
|-------------|-------------|-------------|
| `holomem-cli` Python package | Standalone CLI: ingest graph → sweep → cliff estimate → safety report (JSON + plot) | — |
| Tarjan's algorithm | Replace naive O(V·(V+E)) articulation detection with Tarjan's O(V+E) | 100× node scale (500 → 50K+) |
| Gradient cliff detector | Rolling-gradient detector from V0 as default (configurable window, cumulative-drop threshold) | O(n) in threshold steps |
| Graph import adapters | Neo4j dump, NetworkX pickle, JSON adjacency list | Reduces integration friction |

### What we sell

Nothing. Phase 1 is pure adoption. The open-source tool makes the invisible problem visible.

### Market validation

| Activity | Purpose |
|----------|---------|
| Publish whitepaper on arXiv | Problem awareness — does the community engage? |
| Ship cliff scanner alongside paper | Can teams see their own cliff? |
| Distribute via HN, AI eng newsletters, targeted LinkedIn | Reach the ICP |
| Conference submissions (AI Engineering Summit, MLOps Community) | Credibility + feedback |

### Research validation

| ID | Question | Experiment | Acceptance |
|----|----------|-----------|------------|
| RP-2 | Does the cliff persist at 10K nodes? | Run 008: synthetic graphs at 1K/5K/10K nodes, threshold sweep | Cliff detected at all scales; <5s full sweep at 10K with Tarjan's; cliff within ±0.10 of V0 |
| RP-3 | Does the cliff appear in diverse real-world graphs? | Run 009: 5+ real-world graph exports, threshold sweep each | Cliff detected in ≥80% of graphs |

### What can kill us

**R4: Evidence doesn't generalise.** If <50% of real-world graphs exhibit a sharp cliff, the product hypothesis is wrong. This is the existential risk and it gets answered in this phase.

**R5: Scale invalidates algorithms.** If Tarjan's doesn't bring 10K-node graphs within 30s sweep time, the diagnostic tool is impractical.

### GATE 1 → 2

| # | Criterion | Measurement |
|---|-----------|-------------|
| G1.1 | `holomem-cli` installable via pip and runs on 10K-node graphs in <30s | Automated test: pip install + benchmark on synthetic 10K graph |
| G1.2 | Cliff detected on published V0 synthetic graph matches V0 results (θ=0.55 ±0.05) | CLI output on V0 synthetic graph vs published run_001_summary |
| G1.3 | Cliff detected in ≥4 of 5 real-world graph exports (RP-3) | Run 009 results published to output/published/ |
| G1.4 | ≥500 pip installs within 90 days of launch | PyPI download stats |
| G1.5 | ≥50 unique teams have generated a cliff report | Telemetry (opt-in) or community survey |
| G1.6 | Tarjan's algorithm passes correctness tests against naive implementation on all V0 graphs | Unit test: Tarjan's output == naive output for all published graphs |

**KILL CRITERION:** If G1.3 fails (<4 of 5 graphs show a cliff), halt all downstream phases. Conduct post-mortem to determine whether (a) the cliff exists but detection needs tuning, or (b) the phenomenon is topology-specific and TAM is too narrow. Pivot or terminate.

---

## PHASE 2: Cloud API — Read-Only

**Timeline:** Months 3–6
**Goal:** Boundary estimation as a service.

### What we build

| Deliverable | Description | Scaling law |
|-------------|-------------|-------------|
| Safety Meter API (read-only) | 4 endpoints: `/safety`, `/cliff`, `/zone`, `/history` | <200ms p95 at 10K nodes via sampled detection |
| Sampled cliff detection | 5–10 θ samples around estimated cliff region, fit local model | O(k × (V+E)), k≈10. Accuracy ±0.025 at 10 samples |
| Multi-graph state store | Named graphs per tenant, independent safety state | PostgreSQL + S3; ~1MB per 10K-node snapshot |
| Webhook/event alerts | Push on zone transitions (SAFE → APPROACHING, etc.) | Event-driven, no polling |
| Dashboard | Web UI: safety score, zone, cliff estimate, headroom over time | React SPA on CDN |

### What we sell

| Tier | Price | Graphs | Features |
|------|-------|--------|----------|
| **Free Cloud** | $0/mo | 3 graphs | Read-only API. Boundary estimation, safety reports, zone alerts. 1,000 estimates/day. |

No paid tier yet. Phase 2 is about proving the cloud product has pull before monetising.

### Market validation

| Metric | Target | Why it matters |
|--------|--------|---------------|
| Integrated teams (free tier) | ≥200 | Proves the API is worth integrating |
| Daily active teams | ≥20 | Proves ongoing usage, not one-time curiosity |
| NPS from integrated teams | ≥40 | Proves satisfaction, not just adoption |
| Inbound requests for enforcement/write-path features | ≥10 teams | Proves paid-tier demand exists before building it |

### Research validation

| ID | Question | Experiment | Acceptance |
|----|----------|-----------|------------|
| RP-1 | Is θ_cliff smooth at step 0.1 (36 configs)? | Run 007: simplex sweep at step 0.1 | No cliff jumps >0.05 between adjacent configs → linear model validated |

### Architecture validation

| Check | Target | Measurement |
|-------|--------|-------------|
| API p95 latency (sampled detection, 10K nodes) | <200ms | Load test: 100 concurrent requests, measure p95 |
| Safety score accuracy vs full sweep | Within ±0.05 | Automated comparison: sampled vs full on 50 graphs |
| Tenant isolation | Zero cross-tenant data leakage | Penetration test: tenant A attempts to read tenant B's data |
| Uptime | ≥99.5% over 30 days | Monitoring |

### What can kill us

**R6: Open-source sufficiency.** If teams are happy with the CLI and don't need a cloud API, Phase 2 adoption stalls. Mitigation: the cloud adds historical tracking, alerting, and multi-graph management — features the CLI can't provide.

**R5 (continued): Scale at API latency.** If sampled detection can't hit <200ms on real-world graphs (not just synthetic), the API is too slow for runtime use.

### GATE 2 → 3

| # | Criterion | Measurement |
|---|-----------|-------------|
| G2.1 | ≥200 teams integrated on free tier | Account count |
| G2.2 | ≥20 teams hitting the API daily (7-day trailing average) | API analytics |
| G2.3 | ≥10 teams have explicitly requested enforcement/write-path features | Support tickets, community requests, or survey responses |
| G2.4 | API p95 latency <200ms on 10K-node graphs (sampled detection) | Production monitoring over 30 days |
| G2.5 | Safety score within ±0.05 of full-sweep on ≥95% of production graphs | Automated accuracy monitoring |
| G2.6 | Zero tenant-isolation failures in penetration testing | Security audit report |
| G2.7 | ≥99.5% uptime over trailing 30 days | Uptime monitoring |

**KILL CRITERION:** If G2.3 fails (fewer than 10 teams want enforcement), the free read-only API may be sufficient — reconsider whether a paid write-path tier has enough demand. Options: extend the free tier to build more adoption, or pivot to a consulting/integration model.

---

## PHASE 3: Compression Controller — Write Path

**Timeline:** Months 6–12
**Goal:** Runtime enforcement. GraphContext actively controls compression.

### What we build

| Deliverable | Description | Scaling law |
|-------------|-------------|-------------|
| `compress_step()` API | Advance θ by pressure × max_step, halt before safety floor | Pressure-proportional; never crosses floor |
| `rollback()` API | Revert to last safe state | O(diff) — proportional to nodes changed |
| `force_compress(reason)` | Override safety floor with mandatory audit reason | Escape hatch; logged |
| Bridge-aware stub pipeline | Production immutable StubNode: adjacency + provenance_ref | O(1) per node; 24 bytes overhead |
| Compression decision log | Full audit trail per event | Append-only; linear in compression events |
| SDK: LangGraph | First-class integration | <10 lines |
| SDK: CrewAI | First-class integration | <10 lines |

### What we sell

| Tier | Price | Graphs | Features |
|------|-------|--------|----------|
| **Free Cloud** | $0/mo | 3 graphs | Read-only API (unchanged from Phase 2) |
| **Pro** | $200/mo | 25 graphs | Full API: compress_step, rollback, force_compress. Decision audit logs. 50,000 estimates/day. Slack/webhook alerts. |

**Pricing rationale:** $200/month < cost of one engineer-day/month on manual compression management. ROI: 1 avoided retrieval regression per quarter × $5K–$20K engineering cost = $20K–$80K/year saved vs $2,400/year Pro cost.

### Market validation

| Metric | Target | Why it matters |
|--------|--------|---------------|
| Paying teams (Pro) | ≥30 | Product-market fit for the paid tier |
| Free-to-Pro conversion rate | ≥15% | Validates the enforcement gap as a conversion trigger |
| Monthly churn (Pro) | <5% | Proves sticky value |
| ARR trajectory | Toward $500K | Revenue viability |
| SDK integration time (median) | <30 minutes | Developer experience is the moat |
| Zero safety-floor breaches in compress_step | 0 across all production usage | Core safety invariant holds |

### Research validation

| ID | Question | Experiment | Acceptance |
|----|----------|-----------|------------|
| RP-5 | Stub recovery window: how much does stubbing extend safe compression vs deletion-only? | Run 011: deletion-only vs stub compression on same graphs | Recovery window quantified (θ range where stubs preserve usable structure) |

### Architecture validation

| Check | Target | Measurement |
|-------|--------|-------------|
| compress_step never crosses safety floor | 0 breaches across 1,000 random sequences in testing | Automated fuzz test |
| rollback completes in <100ms (10K nodes) | p95 <100ms | Load test |
| rollback completes in <500ms (50K nodes) | p95 <500ms | Load test |
| Audit log write latency | <50ms p95 | Production monitoring |
| Pro tier gross margin | ≥85% | Cost model: variable cost <$17/month per tenant |

### What can kill us

**R2: Agent frameworks build it in.** If LangGraph or CrewAI announce native compression safety in their roadmap, the secondary ICP evaporates. Mitigation: ship the SDK integrations early so that the framework teams see us as a partner, not a competitor.

**R6 (continued): Open-source DIY.** Teams build enforcement on top of the CLI. Mitigation: the audit log, multi-graph management, and dashboard are hard to replicate with a CLI wrapper.

### GATE 3 → 4

| # | Criterion | Measurement |
|---|-----------|-------------|
| G3.1 | ≥30 paying Pro teams | Billing records |
| G3.2 | Free-to-Pro conversion rate ≥15% | Funnel analytics |
| G3.3 | Monthly Pro churn <5% | Cohort analysis |
| G3.4 | ARR run-rate ≥$72K (30 × $200 × 12) | Revenue tracking |
| G3.5 | Zero compress_step safety-floor breaches in production | Audit log analysis |
| G3.6 | ≥2 SDK integrations shipped (LangGraph + one other) | Published packages |
| G3.7 | Median SDK integration time <30 minutes | Onboarding analytics or survey |
| G3.8 | ≥50 unique graph topologies processed in production | Anonymised topology telemetry |

**KILL CRITERION:** If G3.1 fails (fewer than 30 paying teams after 6 months of Pro availability), the willingness-to-pay is insufficient. Options: reduce pricing and test elasticity, bundle with a framework partnership, or pivot to Enterprise-only sales.

---

## PHASE 4: Adaptive Intelligence

**Timeline:** Months 12–18
**Goal:** Predict rather than measure. The system learns per-graph cliff behaviour.

### What we build

| Deliverable | Description | Scaling law |
|-------------|-------------|-------------|
| Cliff prediction model | Predict θ_cliff from graph features without a sweep | If θ_cliff ≈ a × w_recency + b holds, lightweight linear model. Falls back to sampled detection if R² < 0.60 |
| Adaptive weight tuning | Suggest weight configs that maximise compression headroom | Recency from 0.20→0.60 shifts cliff from 0.45→0.65 (44% more headroom) — biggest single lever |
| Memory tiering | Hot/warm/cold tiers with tier-specific safety policies | Hot: SAFE only. Warm: APPROACHING allowed. Cold: DANGER allowed with mandatory stubs |
| Semantic retrieval integration | Optional embedding-based fidelity measurement | Extends evidence boundary beyond keyword-only |

### What we sell

| Tier | Change |
|------|--------|
| **Pro** | Add: cliff prediction, adaptive weight suggestions, memory tiering |
| **Enterprise** | $Custom. Add: self-hosted, SSO/SAML, custom safety policies, SLA, dedicated support |

Enterprise sales motion activates here. The diagnostic tool serves as the technical POC: prospect runs it, sees their cliff, brings results to buying committee.

### Market validation

| Metric | Target | Why it matters |
|--------|--------|---------------|
| Enterprise pipeline | ≥5 qualified opportunities | Enterprise demand is real |
| First Enterprise deal closed | ≥1 | Validates Enterprise pricing and sales motion |
| Pro expansion revenue | ≥20% of Pro customers upgrade graph count or add tiering | Product-market fit deepening |
| Cliff prediction adoption | ≥50% of Pro graphs use prediction instead of sweep | Prediction is accurate enough for production |
| Weight-tuning engagement | ≥30% of Pro teams use adaptive suggestions | Feature adds measurable value |

### Research validation

| ID | Question | Experiment | Acceptance |
|----|----------|-----------|------------|
| RP-1 | Simplex at step 0.1 — smooth or ridged? | Run 007 (may already be done from Phase 2) | Surface smooth → linear model valid |
| RP-4 | Semantic retrieval: how does it shift the cliff? | Run 010: embedding scorer + keyword scorer, comparative sweep | Delta documented. If ≥0.15 shift, messaging pivots to "optimise quality" |
| RP-6 | Can θ_cliff be predicted from graph features? | Regression on ≥50 (graph, weight, cliff) triples from production | R² ≥ 0.80 → prediction ships. R² < 0.60 → fall back to sampled detection |

### What can kill us

**R1: Semantic retrieval makes the cliff irrelevant.** If embedding-based retrieval raises the effective cliff to θ > 0.90, most teams never compress that far and the problem disappears. Mitigation: RP-4 answers this empirically. Even if the cliff moves, topology and provenance failures still occur at lower θ — the product retains value for structural monitoring.

**R3: Graph databases build it in.** Neo4j announces compression-aware eviction. Mitigation: GraphContext is database-agnostic; a database-native solution locks in vendor dependency.

### GATE 4 → 5

| # | Criterion | Measurement |
|---|-----------|-------------|
| G4.1 | ≥1 Enterprise deal closed | Contract signed |
| G4.2 | ≥5 Enterprise deals in qualified pipeline | CRM pipeline |
| G4.3 | Cliff prediction R² ≥ 0.60 on production graphs | Model evaluation on held-out data |
| G4.4 | Semantic retrieval experiment (RP-4) complete and documented | Published artefact in data/inputs/ |
| G4.5 | ≥100 paying teams (Pro + Enterprise combined) | Billing records |
| G4.6 | ARR ≥$300K | Revenue tracking |
| G4.7 | Pro monthly churn still <5% | Cohort analysis |
| G4.8 | Data flywheel active: ≥200 unique graph topologies in production dataset | Anonymised telemetry |

**KILL CRITERION:** If G4.5 fails (fewer than 100 paying teams), growth has stalled. Options: revisit positioning (is "compression safety" the right frame?), test pricing changes, or evaluate acquisition by a framework/database vendor.

---

## PHASE 5: Platform

**Timeline:** Months 18–30
**Goal:** GraphContext becomes the standard compression-safety layer for agent memory.

### What we build

| Deliverable | Description |
|-------------|-------------|
| Self-hosted deployment | Helm chart, Docker Compose, single-binary |
| Multi-tenant isolation (dedicated) | Per-tenant encryption, network isolation, VPC peering |
| Compliance module | SOC 2 Type II, data residency, audit export |
| Marketplace integrations | Neo4j Aura, AWS Marketplace, GCP Marketplace |
| Advanced analytics | Cross-graph cliff distribution, fleet-wide safety posture |
| Adaptive context budgeting | Safety signals feed into LLM context-window allocation |

### What we sell

Full Enterprise tier: self-hosted or dedicated cloud, compliance, SLA, custom policies.

Marketplace presence enables frictionless procurement for teams already on AWS/GCP/Neo4j.

### Market validation

| Metric | Target | Why it matters |
|--------|--------|---------------|
| Enterprise ARR | ≥$1M | Sustainable enterprise business |
| Self-hosted deployments | ≥5 | Demand for on-prem/private cloud |
| Marketplace-sourced customers | ≥10% of new Pro signups | Channel diversification |
| SOC 2 Type II certification | Complete | Enterprise procurement requirement |
| Cross-graph analytics engagement | ≥50% of Enterprise customers | Platform stickiness |

### What can kill us

**R7: Context windows grow to 10M+ tokens.** Compression becomes optional for budget reasons. Mitigation: reframe as retrieval quality, not budget compliance. Even with infinite context, needle-in-haystack degradation makes compression valuable.

**R2 (late-stage): Major platform acquisition.** LangChain acquires a compression-safety startup. Mitigation: at this point, integration depth and Enterprise contracts are the moat. Switching costs are high.

### GATE 5 → Sustained operation

| # | Criterion | Measurement |
|---|-----------|-------------|
| G5.1 | ARR ≥$1M | Revenue |
| G5.2 | SOC 2 Type II certified | Audit report |
| G5.3 | ≥3 self-hosted Enterprise deployments live | Deployment records |
| G5.4 | Monthly churn (all paid tiers) <3% | Cohort analysis |
| G5.5 | Net revenue retention ≥120% | Expansion revenue exceeds churn |

---

## SaaS Architecture Summary

Seven components, all designed for Phase 2–3 delivery with Phase 5 extensibility:

| Component | Type | Phase shipped |
|-----------|------|---------------|
| API Gateway | Stateless | Phase 2 |
| Estimation Service | Stateless, horizontal scale | Phase 2 |
| Controller Service | Stateful per-graph | Phase 3 |
| Graph State Store | PostgreSQL + S3 | Phase 2 |
| Audit Log Service | Append-only | Phase 3 |
| Alert/Webhook Service | Event-driven | Phase 2 |
| Dashboard | React SPA on CDN | Phase 2 |

**Performance targets:**

| Operation | 10K nodes | 50K nodes |
|-----------|-----------|-----------|
| Full cliff sweep | <5s | <25s |
| Sampled detection | <500ms | <2s |
| Safety score | <200ms | <500ms |
| compress_step | <1s | <5s |
| rollback | <100ms | <500ms |

**Unit economics (Pro tier):** Variable cost ~$7–17/tenant/month. At $200/month: 91–97% gross margin. Break-even at 5 Pro tenants on ~$870/month fixed infrastructure.

**Multi-tenancy:** Tenant ID scoped at every layer. Enterprise customers get dedicated workers, dedicated schema, VPC peering, customer-managed encryption keys.

Full architecture detail: `docs/architecture/system-map.md`. Diagram: `diagrams/saas_architecture.mermaid`.

---

## Risk Register

| Risk | Likelihood | Impact | Gate that catches it | Mitigation |
|------|-----------|--------|---------------------|------------|
| R1: Semantic retrieval shifts cliff | Low-med | Medium | G4.4 (RP-4 experiment) | Phase 4 empirical measurement; structural failures remain regardless |
| R2: Frameworks build it in | Medium | High | G3.6, G3.7 (SDK adoption) | Speed + integration depth; become the Stripe of compression safety |
| R3: Graph DBs add features | Low-med | Medium | G4.1 (Enterprise deal) | Database-agnostic positioning |
| R4: Evidence doesn't generalise | Low | Critical | **G1.3** (4/5 real-world graphs) | Kill criterion: halt if <4/5 |
| R5: Scale invalidates algorithms | Low-med | High | G1.1 (10K in <30s), G2.4 (<200ms API) | Progressive scale validation at each gate |
| R6: Open-source sufficiency | Medium | Medium | G2.3 (10+ enforcement requests), G3.2 (15% conversion) | Enforcement gap + audit/dashboard value |
| R7: Context windows eliminate need | Low-med | Medium | G5.5 (net retention ≥120%) | Quality framing pivot: retrieval quality, not budget |

---

## Evidence Anchors

Every quantitative claim in this document traces to a published Holomem V0 artefact:

| Claim | Source |
|-------|--------|
| Cliff θ = 0.55 (synthetic) | `data/inputs/run_001_summary.md` |
| Cliff θ = 0.40 (real-data) | `data/inputs/run_002_summary.md` |
| Cliff range [0.45, 0.65] across 6 configs | `data/inputs/run_006_cliff_surface_summary.md` |
| Mean cliff 0.517, range 0.20 | `data/inputs/run_006_cliff_surface_summary.md` |
| Fidelity 0.621 → 0.345, 27.6pp collapse | `data/inputs/cliff-analysis.md` |
| Three-stage ordering: provenance → topology → semantics | `data/inputs/cliff-analysis.md` |
| Component cliff 0.25–0.30 (invariant) | `data/inputs/cliff_surface_sweep.csv` |
| Provenance cliff 0.05 (invariant) | `data/inputs/cliff_surface_sweep.csv` |
| Default weights 0.4/0.3/0.3 | `data/inputs/assumptions.md` |
| ~500-node scale limit (naive articulation) | `data/inputs/assumptions.md` |
| Near-linear recency-cliff relationship | `data/inputs/cliff_surface_sweep.csv` |
| Bridge-aware stubbing delays semantic collapse | `data/inputs/latest_result.md` |

---

## What we do NOT claim

- We do not claim to solve semantic retrieval quality. We operate at the structural layer.
- We do not claim universal applicability to all graph topologies. Gate G1.3 tests this.
- We do not use embeddings, LLMs, or generative reconstruction in the core safety mechanism.
- We do not claim the boundary can be predicted without measurement until Gate G4.3 validates prediction.
- We do not assume the market exists. Gates G1.4, G2.1, G3.1, and G4.5 validate demand at each phase.

---

## Superseded documents

This master plan incorporates and replaces:

- `docs/strategy/product-positioning.md`
- `docs/strategy/go-to-market.md`
- `docs/strategy/roadmap.md`
- `docs/strategy/risks.md`
- `docs/strategy/research-program.md`
- `docs/architecture/system-map.md` (summary; full detail retained in that file)

Those files remain in the repo for reference but this document is the authoritative source.
