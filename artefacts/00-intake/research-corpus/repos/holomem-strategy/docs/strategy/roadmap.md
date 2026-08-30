# Product Roadmap

**Status:** Draft
**Date:** 17 March 2026
**Grounded in:** Holomem V0 Runs 001, 002, 006; GraphContext Integration PRD; Control Surface analysis

---

## Roadmap philosophy

Each phase unlocks a measurable capability that either (a) validates a V0 finding at production scale or (b) extends the evidence boundary into a new regime. Nothing ships that we cannot ground in data.

## Immediate execution lock (V0 scientific exit)

Before any additional scope is added, execution is locked to the V0 scientific exit sequence:

1. upgrade cliff detection
2. run cliff surface
3. run one larger real corpus
4. freeze V0 science
5. write the whitepaper
6. build the controller
7. start pilots

Track this sequence in `docs/strategy/v0-scientific-exit-checklist.md`.

**Note on phase numbering:** This roadmap describes the *development* timeline (Phases 0–5). The PRD (`docs/prd/graphcontext-integration-prd.md`) describes a separate 4-phase *integration* rollout plan. The two sequences are complementary but use independent numbering.

## Phase 0: Research foundation (current — complete)

**What exists today:**

- Holomem V0 deterministic harness: threshold sweep, cliff detection, bridge-aware stubbing
- Published evidence: 2 corpora, 6 weight configurations, 3 failure modes characterised
- Whitepaper: submission-ready with all claims verified against source artefacts
- API design: 6 types, 4 interfaces, 8 REST endpoints (documented, not implemented)
- Control surface model: θ_cliff = g(topology, weights, strategy), empirically mapped at step 0.2

**Evidence boundary:** Keyword retrieval only, no embeddings, ~500-node scale limit (naive articulation detection), 6 weight configurations at step 0.2.

## Phase 1: Open-source diagnostic (months 1–3)

**Goal:** Make the compression cliff visible to anyone with a graph.

| Deliverable | Description | Scaling law applied |
|-------------|-------------|-------------------|
| `holomem-cli` Python package | Standalone CLI: ingest graph → threshold sweep → cliff estimate → safety report (JSON + plot) | None — pure tooling |
| Tarjan's algorithm replacement | Replace naive O(V·(V+E)) articulation detection with Tarjan's O(V+E) | Removes the ~500-node bottleneck. Expected: 10,000+ node graphs in <5s |
| Gradient cliff detector | Ship the rolling-gradient detector from V0 as the default (configurable window, cumulative-drop threshold) | Gradient detection scales O(n) in threshold steps regardless of graph size |
| Graph import adapters | Neo4j dump, NetworkX pickle, JSON adjacency list | Reduces integration friction to "export your graph, run one command" |

**Key scaling question answered:** Does the cliff phenomenon persist on graphs 10–100× larger than V0's 102-node synthetic baseline?

**Success criteria:** Package installable via pip; runs on 10K-node graphs in <30s; cliff detection matches V0 results on the published synthetic graph.

## Phase 2: Cloud API — read-only (months 3–6)

**Goal:** Boundary estimation as a service. Teams push graph state, get safety reports.

| Deliverable | Description | Scaling law applied |
|-------------|-------------|-------------------|
| Safety Meter API (read-only) | 4 of 8 endpoints: `/safety`, `/cliff`, `/zone`, `/history` | API latency target: <200ms for 10K nodes using sampled cliff detection |
| Sampled cliff detection | Instead of full sweep (expensive), sample 5–10 θ points around the estimated cliff region and fit a local model | Reduces per-estimate cost from O(steps × graph_ops) to O(k × graph_ops) where k ≈ 5–10. This is the key scaling enabler for real-time API use. |
| Multi-graph state store | Each tenant can register multiple named graphs with independent safety state | Tenant isolation at the graph level; state store scales horizontally |
| Webhook/event alerts | Push notifications when zone transitions occur (SAFE → APPROACHING, etc.) | Event-driven; no polling cost |
| Dashboard | Web dashboard showing safety score, zone, cliff estimate, headroom over time per graph | Visualization of the control surface for operators |

**Key scaling relationship:** Sampled cliff detection trades accuracy for speed. The accuracy loss is bounded: if the true cliff is at θ* and we sample at resolution δ, the estimate is within ±δ of θ*. At δ = 0.05 (10 samples across [0,1]), worst-case error is 0.025 — well within the safety margins observed in V0 (minimum headroom in the SAFE zone is 0.50 × θ_cliff).

**Success criteria:** <200ms p95 latency on 10K-node graphs; safety score within ±0.05 of full-sweep result.

## Phase 3: Compression controller — write path (months 6–12)

**Goal:** Runtime enforcement. GraphContext actively controls compression, not just observes it.

| Deliverable | Description | Scaling law applied |
|-------------|-------------|-------------------|
| `compress_step()` API | Increment compression by `pressure × max_step`, halt before safety floor | Pressure-proportional stepping means compression rate adapts to budget urgency without overshooting the cliff |
| `rollback()` API | Revert to last safe state if post-compression check breaches floor | Rollback cost is O(diff) — proportional to nodes changed, not total graph size |
| `force_compress(reason)` | Override safety floor with mandatory audit reason | Escape hatch; logged for compliance |
| Bridge-aware stub pipeline | Production stub creation: immutable StubNode with adjacency + provenance_ref | Stub creation is O(1) per node; stub overhead per node is ~3 fields vs full node content |
| Compression decision log | Full audit trail: timestamp, θ_before, θ_after, nodes_removed, stubs_created, cliff_estimate, safety_score, zone, reason | Append-only log; scales linearly with compression events |
| SDK: LangGraph integration | First-class integration with LangGraph's memory persistence layer | Target: <10 lines of integration code |
| SDK: CrewAI integration | Integration with CrewAI's memory system | Same target |

**Key scaling relationship:** Stub overhead. Each stub replaces a full content node with ~3 fields (id, adjacency list, provenance_ref). For a node with average content size C bytes, stub overhead is ~(3 × 8) = 24 bytes. Compression ratio with stubs: `(N × C) / ((N_retained × C) + (N_stubbed × 24))`. At 50% compression with 10% stubs, effective size reduction is ~45% vs ~50% without stubs — a small overhead for maintained recoverability.

**Success criteria:** compress_step never crosses safety floor in automated testing (0 floor breaches across 1000 random compression sequences); rollback completes in <100ms for graphs up to 50K nodes.

## Phase 4: Adaptive intelligence (months 12–18)

**Goal:** The system learns per-graph cliff behaviour and predicts rather than measures.

| Deliverable | Description | Scaling law applied |
|-------------|-------------|-------------------|
| Cliff prediction model | Given graph features (node count, edge density, degree distribution, cluster coefficient), predict θ_cliff without a sweep | If θ_cliff ≈ a × w_recency + b (suggested by Run 006), a lightweight linear model may suffice for initial prediction. Feature set expands as evidence grows. |
| Adaptive weight tuning | Controller suggests weight configurations that maximise compression headroom for a given retention profile | Run 006 shows recency is the dominant axis. Tuning recency from 0.20 → 0.60 shifts cliff from 0.45 → 0.65 — a 44% increase in headroom. This is the most impactful single control. |
| Memory tiering integration | Hot/warm/cold memory tiers with tier-specific safety policies | Different compression aggressiveness per tier. Hot: SAFE zone only. Warm: APPROACHING allowed. Cold: DANGER allowed with stubs mandatory. |
| Semantic retrieval integration | Optional embedding-based fidelity measurement alongside keyword baseline | Extends the evidence boundary beyond V0's keyword-only constraint. Expected: semantic retrieval raises the effective cliff (recovers more at the same θ) but does not eliminate it. |

**Key scaling law:** The V0 evidence suggests θ_cliff is approximately linear in w_recency at this resolution (slope ≈ 0.5, intercept ≈ 0.35 from 3 data points). If this holds at finer resolution and on diverse graphs, cliff prediction reduces to a feature regression problem rather than an online sweep — reducing per-graph estimation cost from O(steps × graph_ops) to O(feature_extraction).

## Phase 5: Platform (months 18–30)

**Goal:** GraphContext becomes the standard compression-safety layer for agent memory infrastructure.

| Deliverable | Description |
|-------------|-------------|
| Self-hosted deployment | Helm chart, Docker Compose, single-binary options for Enterprise customers |
| Multi-tenant isolation | Per-tenant encryption, network isolation, audit log separation |
| Compliance module | SOC 2 Type II, data residency controls, compression decision export for audit |
| Marketplace integrations | One-click installs from Neo4j Aura, AWS Marketplace, GCP Marketplace |
| Advanced analytics | Cross-graph cliff distribution analysis, fleet-wide safety posture dashboard |
| Adaptive context budgeting | Integration with LLM context-window managers: GraphContext safety signals feed into token allocation decisions |

## Scaling laws summary

| Relationship | V0 evidence | Product implication |
|-------------|-------------|-------------------|
| θ_cliff ≈ 0.5 × w_recency + 0.35 | Run 006, 3 points, R² not yet computed | Cliff prediction without sweep; "compression budget dial" UX |
| Component cliff ≈ 0.25–0.30 (constant) | Run 006, invariant across 6 configs | Universal early-warning band; no per-graph calibration needed |
| Provenance cliff ≈ 0.05 (constant) | Run 006, invariant across 6 configs | First failure signal; trivially cheap to monitor |
| Sampled detection accuracy ≈ ±δ/2 | Theoretical (δ = sample spacing) | 10 samples → ±0.025 accuracy; enables <200ms API |
| Stub overhead ≈ 24 bytes per stubbed node | Architecture design (3 fields × 8 bytes) | <5% size overhead at typical stub ratios |
| Tarjan's: O(V+E) vs naive O(V·(V+E)) | Algorithm theory | 100× node scale increase (500 → 50K+) |

## Dependencies and risks

- Phase 1 depends on: Tarjan's algorithm implementation (well-understood, low risk).
- Phase 2 depends on: cloud infrastructure provisioning (standard, medium effort).
- Phase 3 depends on: Phase 2 API stability and at least 20 integrated teams providing feedback on the read-only API.
- Phase 4 depends on: sufficient graph diversity in production to train/validate the cliff prediction model. If the linear relationship breaks on diverse topologies, prediction falls back to sampled detection.
- Phase 5 depends on: revenue sufficient to fund compliance certification and dedicated infrastructure.

## Open questions

1. Does the near-linear recency-cliff relationship hold at step 0.1 (36 configs) and on real-world corpora?
2. What graph features (beyond degree distribution) best predict cliff location?
3. At what graph size does sampled detection diverge materially from full-sweep detection?
4. How does semantic retrieval (embeddings) change the cliff location and failure ordering?

## Sources

- Run 001, 002 summaries → `data/inputs/run_001_summary.md`, `data/inputs/run_002_summary.md`
- Run 006 surface data → `data/inputs/run_006_cliff_surface_summary.md`, `data/inputs/cliff_surface_sweep.csv`
- API design → `docs/architecture/graphcontext-holomem-integration.md`
- Control surface analysis → `docs/architecture/control-surface.md`
- Assumptions and limitations → `data/inputs/assumptions.md`
