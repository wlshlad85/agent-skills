# Product Positioning — GraphContext by Pensaer

**Status:** Draft
**Date:** 17 March 2026
**Grounded in:** Holomem V0 Runs 001, 002, 006

---

## One-line pitch

GraphContext tells memory-dependent AI systems exactly how much they can compress before retrieval breaks — and stops them before they cross that line.

## The problem we solve

Every AI agent that persists conversational memory faces a scaling wall: memory grows, context windows are finite, and compression is required. Today, teams handle this with one of two brittle approaches.

The first is static thresholds. A developer picks a compression ratio (often 50 % or 70 %) and hardcodes it. This works until the graph topology changes, at which point the threshold is either wastefully conservative or silently destructive.

The second is token-budget heuristics. The system compresses until it fits the context window. This answers "does it fit?" but not "can the agent still retrieve what it needs?" Budget compliance and retrieval quality are different questions.

Both approaches fail because they assume the safe compression limit is a constant. Holomem V0 proves it is not: the boundary shifts from θ = 0.55 on synthetic graphs to θ = 0.40 on real-data graphs, and from 0.45 to 0.65 across salience-weight configurations (Run 006). A universal fixed threshold is provably wrong.

## What GraphContext does

GraphContext is a runtime compression-safety layer for graph-based agent memory. It provides three capabilities:

1. **Boundary estimation.** Given a memory graph and its salience configuration, GraphContext estimates where the compression cliff sits — the point beyond which retrieval fidelity collapses sharply rather than degrading gracefully.

2. **Safety-margin enforcement.** A control loop keeps the compression operating point below the estimated cliff, with configurable safety floors and zone-based alerts (SAFE / APPROACHING / DANGER / CRITICAL).

3. **Bridge-aware stubbing.** When structurally critical nodes must be compressed, GraphContext replaces them with lightweight stubs that preserve topology and provenance references, delaying semantic collapse and maintaining a recovery path.

The system exposes these as an API (8 REST endpoints) and an event stream, so agent frameworks can integrate compression safety as a first-class observable.

## Who buys this

### Primary ICP: AI infrastructure teams at Series B+ companies

These are teams building agent platforms, RAG pipelines, or multi-turn conversational products that persist structured memory. They have 2–10 engineers working on the memory/context layer and are hitting compression-related retrieval failures in production or pre-production testing.

Qualifying signals: the team already has a graph database (Neo4j, MemGraph, or custom), a context-window management strategy, and retrieval evaluation metrics. They've encountered the problem — they just don't have a principled solution.

### Secondary ICP: AI-native startups building on agent frameworks

Smaller teams (seed to Series A) using LangGraph, CrewAI, AutoGen, or similar frameworks. They need memory persistence but lack the infrastructure expertise to build compression safety from scratch. They want a drop-in integration, not a research project.

### Tertiary: Enterprise AI platform teams

Large enterprises (F500) building internal agent platforms. Longer sales cycle, higher compliance requirements, but larger contract values. These teams care about auditability (compression decision logs) and operational visibility (dashboards, alerts).

## Value proposition by persona

| Persona | Pain | GraphContext value |
|---------|------|-------------------|
| ML/AI Engineer | "Our agent forgets things after long conversations" | Adaptive compression keeps retrieval fidelity above a measurable threshold |
| Platform Engineer | "We hardcoded a compression ratio and it breaks on different data" | Boundary estimation per graph eliminates the universal-threshold assumption |
| Engineering Manager | "We can't tell if compression is causing our retrieval regressions" | Safety-margin metrics and compression decision logs make the failure mode visible |
| VP Engineering | "Memory management is a black box eating sprint capacity" | Drop-in API replaces custom heuristics; compression becomes an observable subsystem |

## Competitive landscape

### Direct competitors: none observed

No current product explicitly measures and enforces compression boundaries in graph-based agent memory. This is a new problem category created by the shift from stateless to stateful agents.

### Adjacent approaches

1. **Context-window managers** (e.g., LangChain memory modules, LlamaIndex storage). These manage token budgets, not structural compression safety. They answer "does it fit?" not "is it safe?"

2. **Graph databases with TTL/eviction** (Neo4j, MemGraph). These provide time-based or size-based eviction policies but no retrieval-fidelity-aware compression. Eviction is deletion, not compression.

3. **RAG frameworks with re-ranking**. These improve retrieval quality but operate downstream of compression. If critical nodes were removed before retrieval, re-ranking cannot recover them.

4. **Summarisation-based compression** (LLM-generated summaries). These trade structural fidelity for natural-language summaries. They address a different failure mode (content loss) rather than structural recoverability.

GraphContext is orthogonal to all four: it operates at the structural layer, upstream of retrieval, and its safety signals can inform any of these approaches.

## Positioning statement

For AI teams building memory-dependent agents, GraphContext is the compression-safety layer that estimates the destructive boundary in graph memory and enforces adaptive safety margins at runtime — unlike static thresholds or token-budget heuristics, which cannot account for the graph-specific nature of the compression cliff.

## Scaling laws applied to positioning

The Holomem V0 evidence suggests two operational scaling relationships that sharpen the value proposition:

**1. Cliff location scales with recency weight (near-linear).** Run 006 data: recency 0.20 → cliff 0.45, recency 0.40 → cliff 0.55, recency 0.60 → cliff 0.65. The approximate relationship is θ_cliff ≈ 0.5 × w_recency + 0.35. This means the safe compression headroom is predictable and tunable — a product can expose a "compression budget dial" that gives operators an intuitive control with known consequences.

**2. Structural failure thresholds are near-constant.** Component cliff (0.25–0.30) and provenance cliff (0.05) are invariant across all six weight configurations in Run 006. These serve as universal early-warning bands regardless of configuration — a scaling constant that simplifies monitoring.

The product implication: as graphs grow, the semantic cliff shifts with configuration, but the structural warning bands remain fixed. This makes the monitoring system cheaper to operate at scale because early warnings don't need per-graph calibration.

## Evidence anchors

Every claim in this positioning is traceable to published Holomem V0 artefacts:

- Cliff at θ = 0.55 synthetic, θ = 0.40 real-data → `data/inputs/run_001_summary.md`, `data/inputs/run_002_summary.md`
- Cliff range [0.45, 0.65] across weight configs → `data/inputs/run_006_cliff_surface_summary.md`
- Three-stage failure ordering (provenance → topology → semantics) → `data/inputs/cliff-analysis.md`
- Bridge-aware stubbing delays semantic collapse → `data/inputs/latest_result.md`
- 27.6pp fidelity collapse in one step (Run 001) → `data/inputs/cliff-analysis.md`
- Near-linear recency-cliff relationship → `data/inputs/cliff_surface_sweep.csv`

## What we do NOT claim

- We do not claim to solve semantic retrieval quality (we operate at the structural layer).
- We do not claim universal applicability to all graph topologies (V0 validates two corpora; the product estimates per graph).
- We do not use embeddings, LLMs, or generative reconstruction in the core safety mechanism.
- We do not claim the boundary can be predicted without measurement (we estimate it at runtime).
