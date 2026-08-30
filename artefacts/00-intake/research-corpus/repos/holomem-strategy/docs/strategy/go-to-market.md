# Go-to-Market & Pricing Strategy

**Status:** Draft
**Date:** 17 March 2026
**Depends on:** `product-positioning.md`, GraphContext Integration PRD

---

## Market entry strategy

GraphContext enters the market as infrastructure tooling for a problem most teams have encountered but none have named. The go-to-market motion follows the pattern of observability tools (Datadog, Honeycomb) and developer infrastructure (PlanetScale, Neon): lead with a free diagnostic that demonstrates the problem, convert on the runtime enforcement layer.

### Phase 1: Problem awareness (months 0–3)

The compression cliff is not yet a recognised failure category. Before selling the solution, the market needs to see the problem.

**Tactics:**

The whitepaper "The Compression Cliff in Relational Memory Systems" is the primary awareness asset. It is grounded entirely in reproducible V0 evidence (two corpora, six weight configurations, three failure modes). Distribution channels: arXiv preprint, Hacker News, AI engineering newsletters (The Batch, AI Tidbits), targeted LinkedIn outreach to ML infrastructure leads at companies known to be building agent memory systems.

An open-source diagnostic tool (the "cliff scanner") ships alongside the paper. It takes a graph export, runs a threshold sweep, and produces a cliff estimate with a safety report. This is a standalone Python package with no account required. The purpose is adoption, not revenue — it makes the invisible problem visible.

Conference talks at AI Engineering Summit, MLOps Community, and similar venues. The talk is the paper distilled to 20 minutes: here is the cliff, here is why your static threshold is wrong, here is how to detect it.

**Success metric:** 500+ diagnostic tool installs; 50+ teams have seen their own compression cliff plotted.

### Phase 2: Developer adoption (months 3–9)

Convert awareness into integration. The free tier of GraphContext Cloud includes read-only boundary estimation: push your graph state, get back a safety report.

**Tactics:**

SDK integrations for LangGraph, CrewAI, and AutoGen. Each integration is a 10-line wrapper that hooks into the framework's memory persistence layer and calls the GraphContext API. Developer experience is the moat at this stage — if integration takes more than 30 minutes, adoption stalls.

Documentation-driven growth. Every integration guide includes a "before/after" showing the compression behaviour with and without boundary estimation. The cliff visualisation is the hero image.

Community engagement. Discord or Slack community for teams using the diagnostic tool. Direct support from the founding team. This is where we learn which graph topologies and agent architectures the market actually uses.

**Success metric:** 200+ integrated teams (free tier); 20+ teams hitting the API daily.

### Phase 3: Commercial conversion (months 9–18)

Convert free-tier users to paid plans based on runtime enforcement, multi-graph management, and compliance features.

**Conversion trigger:** Teams on the free tier can see their safety margin but cannot enforce it automatically. The moment they want `compress_step()` to respect the boundary without manual intervention, they need the paid tier.

**Success metric:** 30+ paying teams; ARR trajectory toward $500K.

## Pricing model

### Principle: price on graphs managed, not API calls

API-call pricing creates unpredictable bills that discourage adoption. Graph-count pricing aligns with the customer's unit of value (memory systems in production) and is predictable.

### Tiers

| Tier | Price | Graphs | Features |
|------|-------|--------|----------|
| **Open Source** | Free | Unlimited (local) | Diagnostic CLI tool. Threshold sweep, cliff estimate, safety report. No cloud, no API. |
| **Free Cloud** | $0/mo | 3 graphs | Read-only API. Boundary estimation, safety reports, compression zone alerts. No enforcement. 1,000 estimates/day. |
| **Pro** | $200/mo | 25 graphs | Full API. Compression controller (compress_step, rollback, force_compress). Decision audit logs. 50,000 estimates/day. Slack/webhook alerts. |
| **Enterprise** | Custom | Unlimited | Self-hosted or dedicated cloud. SSO/SAML. Custom safety policies. SLA. Dedicated support. Multi-tenant isolation. Compliance audit export. |

### Why this structure works

The open-source tool creates awareness at zero cost. The free cloud tier lets teams prove the value on real systems before committing budget. The Pro tier captures teams that want runtime enforcement — the actual product — at a price point that fits a team-level infrastructure budget without procurement overhead. Enterprise captures the F500 segment with compliance, SLA, and deployment flexibility.

### Expansion revenue

Within a paying account, revenue grows with: number of graphs managed (more agents in production), estimate volume (higher-frequency control loops), and add-on modules (memory tiering, adaptive context budgeting — see roadmap).

## Sales motion

### Primary: product-led growth (PLG)

The diagnostic tool and free cloud tier are the top of funnel. Self-serve signup, credit-card conversion to Pro. No sales calls required for Pro tier.

### Secondary: sales-assisted for Enterprise

Enterprise deals require a sales conversation, security review, and deployment planning. The diagnostic tool serves as a technical proof-of-concept: the prospect runs it on their own graph data, sees their own compression cliff, and brings the results to the buying committee.

### Sales collateral derived from V0 evidence

Every sales asset maps to a published artefact:

- **"Your compression cliff" report** — generated by the diagnostic tool from the prospect's own data. This is the most powerful conversion asset because it shows the prospect's specific problem, not a generic demo.
- **Whitepaper** — establishes credibility and frames the problem category.
- **Case study template** — before/after safety margin on a real integration. (Requires first paying customers.)
- **ROI calculator** — based on: retrieval regression incidents avoided × cost per incident (engineering time to diagnose + user-facing impact). Conservative estimate: 1 avoided incident per quarter × $5K–$20K engineering cost = $20K–$80K/year saved, against $2,400/year Pro pricing.

## Channel strategy

### Developer channels (primary)

GitHub (open-source diagnostic tool), PyPI (SDK), documentation site, AI engineering Discord/Slack communities, conference talks, arXiv.

### Content marketing

Technical blog posts grounded in V0 evidence. Every post includes reproducible data and links to the published artefacts. Topics: "Why your compression threshold is wrong" (awareness), "Measuring the compression cliff in LangGraph" (consideration), "How [customer] reduced retrieval regressions by X%" (conversion).

### Partnerships

Integration partnerships with agent framework maintainers (LangChain/LangGraph, CrewAI, AutoGen). Co-marketing with graph database vendors (Neo4j, MemGraph) — GraphContext makes their memory layer safer, which makes their platform more valuable for agent workloads.

## Sources

- Pricing benchmarked against developer infrastructure tools (PlanetScale: $39–$599/mo; Neon: free–$69/mo; Datadog: usage-based).
- ICP and personas from `product-positioning.md`.
- Feature tiers from `docs/architecture/graphcontext-holomem-integration.md` (8 REST endpoints, controller API).
- All quantitative claims from `data/inputs/` published artefacts.
