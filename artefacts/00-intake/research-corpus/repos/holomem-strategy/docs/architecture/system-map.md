# GraphContext SaaS System Architecture

**Status:** Draft
**Date:** 17 March 2026
**Depends on:** GraphContext Integration PRD, Product Roadmap

---

## Architecture principles

1. **Evidence-grounded scope.** Every runtime component maps to a V0-validated capability. We do not ship features ahead of the evidence boundary.
2. **Estimation is the hot path.** The most latency-sensitive operation is boundary estimation (<200ms target for 10K nodes). Architecture decisions optimise for this.
3. **Write path is opt-in.** Read-only safety monitoring ships before write-path compression control. Customers observe before they enforce.
4. **Tenant isolation by default.** Graph state, audit logs, and safety policies are isolated per tenant. No cross-tenant data leakage.
5. **Horizontal scaling at the estimation layer.** Each estimation request is stateless given the graph snapshot. Estimation workers scale independently of state storage.

## System components

### 1. API Gateway

The entry point for all client requests. Handles authentication, rate limiting, request routing, and tenant identification.

Technology: standard API gateway (Kong, AWS API Gateway, or similar). Rate limits per tier: Free (1,000/day), Pro (50,000/day), Enterprise (custom).

### 2. Estimation Service (stateless)

The core computation layer. Receives a graph snapshot (or delta) and returns a safety report.

**Operations:**
- `estimate_cliff(graph, weights)` → CliffEstimate
- `score_safety(graph, weights, current_θ)` → SafetyReport
- `detect_zone(safety_score)` → CompressionZone

**Scaling model:** Each estimation request is independent. Workers can be horizontally scaled with no shared state. The estimation service is CPU-bound (graph traversal, articulation detection, threshold sweep or sampled detection).

**Estimation modes (from V0):**
- Full sweep: sweep θ from 0.0 to 1.0 at step δ, measure fidelity at each point, detect gradient cliff. Accurate but expensive. O(steps × (V + E)).
- Sampled detection: sample 5–10 θ points around the estimated cliff region, fit local model. Cheaper for repeat calls on stable graphs. O(k × (V + E)) where k ≈ 5–10.
- Gradient-only: use rolling gradient detector on fidelity curve. Cheapest for incremental updates.

**Compute sizing:** V0 synthetic graph (102 nodes) sweeps in ~2s. Tarjan's algorithm (Phase 1) should enable 10K nodes in ~5s for full sweep, <1s for sampled detection. Target: 50K nodes for sampled detection in <5s.

### 3. Controller Service (stateful)

Manages the compression control loop for tenants on the Pro/Enterprise tier. Maintains compression state per graph: current θ, last safe θ, pending rollback snapshots.

**Operations (from PRD):**
- `compress_step(pressure)` → CompressResult — advance θ by pressure × max_step, halt before safety floor
- `rollback()` → RollbackResult — revert to last safe state
- `force_compress(reason)` → CompressResult — override safety floor with audit reason

**State requirements:** Each managed graph requires: current θ (float), last_safe_θ (float), rollback snapshot (graph diff, ~O(nodes_changed)), controller config (frozen between restarts).

**Scaling model:** Stateful, but low write frequency (compression events are infrequent relative to estimation requests). State stored in a fast KV store (Redis, DynamoDB) with graph diffs in object storage (S3).

### 4. Graph State Store

Persistent storage for tenant graph snapshots used by the estimation and controller services.

**Storage model:** Tenants push graph snapshots (or deltas) via the API. Snapshots are stored in object storage with metadata in a relational database (PostgreSQL).

**Schema per graph:**
- `tenant_id` (UUID)
- `graph_id` (string, tenant-scoped)
- `snapshot_version` (monotonic integer)
- `node_count` (integer)
- `edge_count` (integer)
- `current_θ` (float)
- `cliff_estimate` (float, nullable)
- `safety_score` (float, nullable)
- `zone` (enum: SAFE, APPROACHING, DANGER, CRITICAL)
- `last_updated` (timestamp)
- `snapshot_uri` (S3 URI)

**Sizing estimate:** A 10K-node graph with average 3 edges per node, 100 bytes per node content, 24 bytes per edge: ~1 MB per snapshot. At 25 graphs per Pro tenant, ~25 MB per tenant. At 1,000 tenants: ~25 GB total — trivially manageable.

### 5. Audit Log Service

Append-only log of all compression decisions, safety events, and zone transitions.

**Record structure (from PRD CompressionDecision):**
- timestamp
- tenant_id, graph_id
- θ_before, θ_after
- nodes_removed, stubs_created
- cliff_estimate, safety_score, zone
- reason (string, mandatory for force_compress)
- trigger (automatic | manual | force)

**Storage:** Append-only table in PostgreSQL or a dedicated log store (ClickHouse, BigQuery) for analytics. Retention: 90 days standard, unlimited for Enterprise.

**Compliance:** Audit logs are the basis for SOC 2 Type II evidence (Phase 5). Design for immutability from day one — no UPDATE or DELETE on audit records.

### 6. Alert/Webhook Service

Pushes notifications on zone transitions and safety events.

**Trigger events:**
- Zone transition (e.g., SAFE → APPROACHING)
- Safety score below configurable threshold
- Compression halted by safety floor
- Rollback triggered
- Force compress executed

**Delivery:** Webhook (HTTP POST to customer-configured URL), Slack integration, email digest (daily/weekly).

### 7. Dashboard (Web UI)

Read-only operational dashboard for tenants.

**Views:**
- Per-graph safety meter (current score, zone, cliff estimate, headroom)
- Safety score time series
- Compression event timeline
- Audit log browser with filters
- Fleet view (all graphs for this tenant, sorted by safety score)

**Technology:** Static SPA (React) served from CDN, querying the read API.

## Multi-tenancy model

### Tenant isolation

| Layer | Isolation method |
|-------|-----------------|
| API | Tenant ID extracted from auth token; all queries scoped to tenant |
| Estimation | Stateless — no cross-tenant contamination possible |
| Controller state | KV store keys prefixed with tenant_id |
| Graph storage | Object storage paths: `s3://graphcontext/{tenant_id}/{graph_id}/` |
| Audit logs | Tenant ID column in all log records; query-time filtering |
| Dashboard | Auth-scoped; tenant sees only their graphs |

### Enterprise: dedicated isolation

Enterprise customers can opt for: dedicated estimation workers (no noisy-neighbour CPU contention), dedicated database schema or instance, VPC peering or private endpoints, customer-managed encryption keys.

## Deployment architecture

### Cloud-hosted (default)

Standard Kubernetes deployment: estimation workers as a horizontally-scaled Deployment, controller as a StatefulSet (or backed by managed KV store), API gateway as an Ingress, dashboard as a static site on CDN.

**Region strategy:** Single region initially (us-east-1). Multi-region when Enterprise customers require data residency.

### Self-hosted (Enterprise)

Helm chart with configurable backing stores. Customers bring their own PostgreSQL, Redis, and S3-compatible storage. The GraphContext control plane runs entirely within the customer's infrastructure.

## Performance targets

| Operation | Target (10K nodes) | Target (50K nodes) | Scaling basis |
|-----------|-------------------|-------------------|---------------|
| Full cliff sweep | <5s | <25s | O(steps × (V+E)), Tarjan's |
| Sampled detection | <500ms | <2s | O(k × (V+E)), k ≈ 10 |
| Safety score | <200ms | <500ms | One-pass computation |
| compress_step | <1s | <5s | O(nodes_changed × articulation_check) |
| rollback | <100ms | <500ms | O(diff_size) |
| Audit log write | <50ms | <50ms | Append-only, graph-size-independent |

## Cost model

### Per-tenant variable costs

| Resource | Driver | Estimate per Pro tenant/month |
|----------|--------|-------------------------------|
| Estimation compute | API calls × graph size | ~$5–$15 (assumes 1,000 calls/day, 10K-node average, spot/reserved instances) |
| Graph storage | Snapshot count × size | ~$0.50 (25 graphs × 1 MB × 30 snapshots/month × S3 pricing) |
| Audit log storage | Compression events | ~$0.10 (1,000 events/month × 1 KB) |
| API gateway | Request count | ~$1 |
| **Total variable cost** | | **~$7–$17/month** |

At $200/month Pro pricing, gross margin is ~91–97%. This is consistent with infrastructure SaaS benchmarks.

### Fixed costs (at 100 tenants)

| Resource | Monthly cost |
|----------|-------------|
| Kubernetes cluster (3-node estimation, 1-node controller) | ~$500 |
| PostgreSQL (RDS) | ~$200 |
| Redis (ElastiCache) | ~$100 |
| S3 storage | ~$50 |
| CDN/DNS | ~$20 |
| **Total fixed** | **~$870/month** |

Break-even: ~5 Pro tenants cover fixed costs. At 30 Pro tenants: ~$6,000 MRR, ~$870 fixed + ~$500 variable = ~$4,630 margin (77%).

## Diagram

See `diagrams/saas_architecture.mermaid` (to be created).

## Sources

- API endpoints and types: `docs/architecture/graphcontext-holomem-integration.md`
- Performance constraints: `data/inputs/assumptions.md` (naive → Tarjan's scaling)
- Pricing tiers: `docs/strategy/go-to-market.md`
- Graph sizing: V0 synthetic graph is 102 nodes; real-data run used ~100 nodes. Production targets extrapolated.
