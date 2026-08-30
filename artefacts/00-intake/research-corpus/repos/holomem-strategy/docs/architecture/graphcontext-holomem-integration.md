# GraphContext × Holomem Integration Architecture

**Status:** Design — grounded in Holomem V0 published findings (Runs 001, 002, 006)
**Date:** 17 March 2026

---

## Overview

This document defines the runtime API for integrating Holomem's compression cliff detection and adaptive compression into GraphContext. The system consists of four components: a cliff detector, a safety scorer, a compression controller, and a stub manager. Together they form a closed-loop control system that keeps memory compression within the safe operating region.

The core insight: the compression cliff is not a wall — it is a measurable, movable boundary. The API exposes this boundary as a first-class runtime signal.

---

## System Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    GraphContext Runtime                   │
│                                                          │
│  ┌──────────────┐    ┌──────────────┐                   │
│  │ Memory Graph  │───▶│ Cliff        │                   │
│  │ (HolomemGraph)│    │ Detector     │                   │
│  └──────┬───────┘    └──────┬───────┘                   │
│         │                   │                            │
│         │            ┌──────▼───────┐                   │
│         │            │ Safety       │                   │
│         │            │ Scorer       │──▶ SafetyReport    │
│         │            └──────┬───────┘                   │
│         │                   │                            │
│         │            ┌──────▼───────┐                   │
│         │            │ Compression  │                   │
│         ├───────────▶│ Controller   │                   │
│         │            └──────┬───────┘                   │
│         │                   │                            │
│         │            ┌──────▼───────┐                   │
│         │            │ Stub         │                   │
│         └────────────│ Manager      │                   │
│                      └──────────────┘                   │
│                                                          │
│  ┌──────────────┐    ┌──────────────┐                   │
│  │ Agent Runtime │◀──│ Safety Meter  │                   │
│  │              │    │ API          │                   │
│  └──────────────┘    └──────────────┘                   │
└─────────────────────────────────────────────────────────┘
```

---

## 1. Types

### 1.1 SalienceWeights

```python
@dataclass(frozen=True)
class SalienceWeights:
    """Weights for the salience scoring function. Must sum to 1.0."""
    recency: float        # [0.0, 1.0] — newer nodes score higher
    degree: float         # [0.0, 1.0] — better-connected nodes score higher
    edge_contribution: float  # [0.0, 1.0] — nodes with heavier edges score higher

    def __post_init__(self):
        total = self.recency + self.degree + self.edge_contribution
        if abs(total - 1.0) > 1e-6:
            raise ValueError(f"Weights must sum to 1.0, got {total}")

DEFAULT_WEIGHTS = SalienceWeights(recency=0.4, degree=0.3, edge_contribution=0.3)
```

### 1.2 CliffEstimate

```python
@dataclass(frozen=True)
class CliffEstimate:
    """Estimated location and character of the compression cliff."""
    compression_cliff: float | None    # θ where fidelity collapses (None = not detected)
    component_cliff: float | None      # θ where topology fragments
    provenance_cliff: float | None     # θ where provenance coverage drops below 0.80
    detection_method: str              # "full" | "sampled" | "gradient"
    confidence: float                  # [0.0, 1.0] — how reliable the estimate is
    timestamp: datetime                # when this estimate was computed
```

### 1.3 SafetyReport

```python
@dataclass(frozen=True)
class SafetyReport:
    """Current compression safety state. The primary output of the system."""
    safety_score: float          # [0.0, 1.0] — 0.0 = at cliff, 1.0 = no compression
    current_threshold: float     # active compression threshold θ
    estimated_cliff: CliffEstimate
    compression_ratio: float     # current original_nodes / retained_nodes
    retrieval_fidelity: float    # estimated current fidelity [0.0, 1.0]
    component_count: int         # current connected components
    stub_count: int              # active stub nodes
    headroom: float              # estimated_cliff.compression_cliff - current_threshold
    stub_ratio: float            # stub_count / (stub_count + dropped_count), 0.0 if no removals
    zone: CompressionZone        # categorical safety zone
    weights: SalienceWeights     # weights used for this assessment
```

### 1.4 CompressionZone

```python
class CompressionZone(Enum):
    """Categorical safety zones derived from the safety score."""
    SAFE = "safe"              # safety_score >= 0.50 — well below the cliff
    APPROACHING = "approaching"  # 0.30 <= safety_score < 0.50 — nearing the cliff
    DANGER = "danger"          # 0.10 <= safety_score < 0.30 — at the cliff edge
    CRITICAL = "critical"      # safety_score < 0.10 — past the cliff
```

### 1.5 CompressionDecision

```python
@dataclass(frozen=True)
class CompressionDecision:
    """A logged, auditable compression action."""
    decision_id: str               # unique identifier
    timestamp: datetime
    previous_threshold: float
    new_threshold: float
    nodes_removed: list[str]       # node IDs removed in this step
    stubs_created: list[str]       # node IDs converted to stubs
    safety_before: SafetyReport
    safety_after: SafetyReport
    trigger: str                   # "budget_pressure" | "scheduled" | "manual" | "rollback"
    audit_reason: str | None       # mandatory for force/override paths
```

### 1.6 ControllerConfig

```python
@dataclass(frozen=True)
class ControllerConfig:
    """Configuration for the adaptive compression controller."""
    safety_floor: float = 0.30          # minimum safety_score before compression halts
    max_step: float = 0.05              # maximum threshold increase per compression step
    cooldown_seconds: float = 5.0       # minimum time between compression steps
    weights: SalienceWeights = DEFAULT_WEIGHTS
    bridge_strategy: BridgeStrategy = BridgeStrategy.STUB
    cliff_refresh_interval: float = 30.0  # seconds between cliff re-estimation
    fidelity_sample_queries: int = 5     # number of query sets for fidelity estimation
    max_component_count: int = 3         # halt compression if components exceed this
    enable_auto_compress: bool = False   # if True, controller adjusts threshold automatically
    enable_rollback: bool = True         # if True, controller can lower threshold on safety breach
```

---

## 2. Interfaces

### 2.1 CliffDetector

Estimates the cliff location from the current graph state. This is the measurement instrument — it reads but never modifies the graph.

```python
class CliffDetector:
    """Estimates the compression cliff location for a given graph and weight config."""

    def estimate(
        self,
        graph: HolomemGraph,
        weights: SalienceWeights,
        query_sets: list[list[str]],
        method: str = "sampled",
    ) -> CliffEstimate:
        """
        Estimate the cliff location.

        Methods:
          "full"    — run a complete threshold sweep (accurate, slow, O(n_steps × V²))
          "sampled" — sample 5 threshold points around the last known cliff (fast, approximate)
          "gradient" — compute local fidelity gradient at current threshold (fastest, least accurate)

        Returns CliffEstimate with confidence reflecting method quality.
        """

    def detect_from_sweep(self, sweep_df: pd.DataFrame) -> CliffEstimate:
        """
        Detect cliff from a pre-computed threshold sweep DataFrame.
        Highest confidence — uses full data.
        """
```

**Latency targets:**
- `full`: ~5s target for ≤500 nodes (background refresh)
- `sampled`: ~500ms target for ≤500 nodes (inline checks)
- `gradient`: ~100ms target for ≤500 nodes (hot-path decisions)

### 2.2 SafetyScorer

Converts raw metrics into a normalised safety score. Pure function — no side effects.

```python
class SafetyScorer:
    """Computes a normalised safety score from graph metrics and cliff estimate."""

    def score(
        self,
        current_threshold: float,
        cliff: CliffEstimate,
        graph: HolomemGraph,
        compressed: CompressedGraph,
    ) -> SafetyReport:
        """
        Compute the safety report.

        Safety score formula:
          If cliff.compression_cliff is None:
            safety_score = 0.0  # fail-safe; no verified headroom
          Else:
            headroom = cliff.compression_cliff - current_threshold
            safety_score = clamp(headroom / cliff.compression_cliff, 0.0, 1.0)

        Zone assignment:
          >= 0.50 → SAFE
          >= 0.30 → APPROACHING
          >= 0.10 → DANGER
          <  0.10 → CRITICAL
        """
```

**Key design decision:** The safety score is a ratio of headroom to cliff location, not headroom to total range. This means a cliff at 0.40 with threshold at 0.30 gives safety = 0.25 (DANGER), while a cliff at 0.60 with threshold at 0.30 gives safety = 0.50 (SAFE). The score reflects proximity to *this graph's* cliff, not an absolute scale.

**Contract:** score is always in `[0, 1]` after clamping, and is always interpreted relative to `cliff.compression_cliff` for the active graph.

### 2.3 CompressionController

The feedback loop. This is the only component that modifies the compression threshold.

```python
class CompressionController:
    """
    Adaptive compression controller.

    Adjusts the compression threshold based on context budget pressure
    and safety score. Never compresses past the safety floor without
    explicit override.
    """

    def __init__(
        self,
        config: ControllerConfig,
        detector: CliffDetector,
        scorer: SafetyScorer,
        stub_manager: StubManager,
    ):
        self._config = config
        self._detector = detector
        self._scorer = scorer
        self._stubs = stub_manager
        self._current_threshold = 0.0
        self._last_cliff: CliffEstimate | None = None
        self._decision_log: list[CompressionDecision] = []

    def compress_step(
        self,
        graph: HolomemGraph,
        budget_pressure: float,     # [0.0, 1.0] — how urgently we need to compress
        query_sets: list[list[str]],
    ) -> tuple[CompressedGraph, CompressionDecision]:
        """
        Execute one compression step.

        Behaviour:
        1. Refresh cliff estimate if stale (> cliff_refresh_interval since last)
        2. Compute current safety report
        3. Determine target threshold:
           - target = current + (budget_pressure × max_step)
           - clamp: target ≤ estimated_cliff - (safety_floor × estimated_cliff)
        4. Enforce bounded movement:
           - advance <= max_step per call
           - target must not breach safety floor
        5. If target would breach safety floor → HALT, return current state unchanged
        6. If target would exceed max_component_count → HALT
        7. Execute compression at target threshold
        8. Verify post-compression safety
        9. If post-compression safety < safety_floor and enable_rollback:
           → rollback to previous threshold
        10. Log CompressionDecision
        11. Return compressed graph and decision

        Raises:
          SafetyBreachError — if compression would cross the floor and rollback is disabled
        """

    def rollback(
        self,
        graph: HolomemGraph,
    ) -> tuple[CompressedGraph, CompressionDecision]:
        """
        Roll back to the previous safe threshold.
        Only possible if decision log is non-empty.
        Returns the restored compressed graph and the logged rollback decision.
        """

    def force_compress(
        self,
        graph: HolomemGraph,
        target_threshold: float,
        query_sets: list[list[str]],
        reason: str,
    ) -> tuple[CompressedGraph, CompressionDecision]:
        """
        Force compression to a specific threshold, bypassing the safety floor.
        `reason` is mandatory and must be non-empty; reject otherwise.
        Logs the override with reason for audit.
        This is the "explicit user/agent override" from SF-5.
        """

    def get_safety_report(
        self,
        graph: HolomemGraph,
        query_sets: list[list[str]],
    ) -> SafetyReport:
        """Read-only safety assessment without modifying the graph."""

    @property
    def decision_log(self) -> list[CompressionDecision]:
        """Full audit trail of all compression decisions."""
        return list(self._decision_log)
```

**Critical invariant:** `compress_step` will never increase the threshold past the safety floor unless `force_compress` is called. This is the hard boundary from the paper: "the cliff is a hard boundary, not a suggestion."

**Rollback invariant:** if post-compression safety falls below floor and rollback is enabled, rollback is automatically triggered and logged with `trigger="rollback"`. Rollback events are part of the same `CompressionDecision` audit trail as normal and forced compression events.

### 2.4 StubManager

Manages the lifecycle of stub nodes. Stubs are immutable once created (SF-3).

```python
class StubManager:
    """
    Manages stub node creation, tracking, and cold-storage reconstruction.

    Stubs are immutable once created. They can be reconstructed (promoted
    back to full nodes by fetching from cold storage) but never further
    compressed.
    """

    def create_stub(
        self,
        node: Node,
        graph: HolomemGraph,
    ) -> StubNode:
        """
        Create a stub from an articulation point being compressed.
        Preserves: node_id, adjacency list, provenance_ref.
        Discards: label content, full metadata.
        """

    def is_stub(self, node_id: str) -> bool:
        """Check if a node is a stub."""

    def reconstruct(
        self,
        stub_id: str,
        cold_store: ColdStoreInterface,
    ) -> Node:
        """
        Reconstruct a full node from cold storage using the stub's provenance_ref.
        Returns the original node with full content.
        Raises: ReconstructionError if cold storage is unavailable or node not found.
        """

    def list_stubs(self) -> list[StubNode]:
        """All active stubs in the current graph."""

    @property
    def stub_count(self) -> int:
        """Number of active stubs."""
```

```python
@dataclass(frozen=True)
class StubNode:
    """Immutable stub; never mutated after creation."""
    node_id: str
    adjacency: tuple[str, ...]
    provenance_ref: str
    created_at: datetime
```

**Stub invariant:** stubs are immutable once created. Reconstruction creates/promotes a full node from cold storage via `provenance_ref`; it does not mutate stub payload in place.

---

## 3. Context Safety Meter API

The external-facing API that agents and dashboards consume.

### 3.1 Subscription interface

```python
class ContextSafetyMeter:
    """
    Public API for monitoring compression safety.
    This is what agent runtimes and developer dashboards consume.
    """

    def get_report(self) -> SafetyReport:
        """Current safety state. Cached, updated on cliff_refresh_interval."""

    def subscribe(
        self,
        callback: Callable[[SafetyReport], None],
        on_zone_change: bool = True,
    ) -> str:
        """
        Subscribe to safety updates.

        If on_zone_change=True, callback fires only when the zone changes
        (e.g., SAFE → APPROACHING). Otherwise fires on every refresh.

        Returns subscription_id for unsubscribe.
        """

    def unsubscribe(self, subscription_id: str) -> None:
        """Remove a subscription."""

    @property
    def is_safe(self) -> bool:
        """Quick check: is the current zone SAFE?"""

    @property
    def headroom(self) -> float:
        """How much threshold space remains before the cliff."""
```

### 3.2 REST API (for dashboard integration)

```
GET /api/v1/safety
  → SafetyReport (JSON)

GET /api/v1/safety/history?since=<ISO8601>&limit=100
  → list[SafetyReport] (time series)

GET /api/v1/compression/decisions?since=<ISO8601>&limit=100
  → list[CompressionDecision] (authoritative audit trail)

POST /api/v1/compression/step
  body: { "budget_pressure": 0.5 }
  → { "decision": CompressionDecision, "report": SafetyReport }

POST /api/v1/compression/force
  body: { "target_threshold": 0.55, "reason": "user override" }
  → { "decision": CompressionDecision, "report": SafetyReport }

POST /api/v1/compression/rollback
  → { "decision": CompressionDecision, "report": SafetyReport }

GET /api/v1/cliff/estimate
  → CliffEstimate (JSON)

POST /api/v1/stubs/{stub_id}/reconstruct
  → Node (JSON) — fetches from cold storage
```

**Endpoint count:** 8 total endpoints.

Included endpoints:
1. `GET /api/v1/safety`
2. `GET /api/v1/safety/history`
3. `GET /api/v1/compression/decisions`
4. `POST /api/v1/compression/step`
5. `POST /api/v1/compression/force`
6. `POST /api/v1/compression/rollback`
7. `GET /api/v1/cliff/estimate`
8. `POST /api/v1/stubs/{stub_id}/reconstruct`

---

## 4. Control Loop Behaviour

### 4.1 Normal operation

```
Agent session starts
  → threshold = 0.0 (no compression)
  → safety_score = 1.0, zone = SAFE

Tokens accumulate, budget pressure rises
  → controller.compress_step(graph, budget_pressure=0.3)
  → threshold moves to 0.015 (0.3 × max_step 0.05)
  → safety_score = 0.97, zone = SAFE

Budget pressure continues
  → gradual threshold increase, each step ≤ 0.05
  → safety report refreshes every 30s

Threshold reaches 0.25
  → component_cliff detected (topology fragmenting)
  → zone changes: SAFE → APPROACHING
  → subscriber callbacks fire
  → agent can react (e.g., reduce scope, offload to external store)

Threshold reaches 0.40
  → headroom to cliff is small
  → zone changes: APPROACHING → DANGER
  → controller will not increase threshold further (safety_floor = 0.30)
  → agent must either: reduce budget pressure, force_compress with reason, or accept current compression
```

### 4.2 Rollback scenario

```
Controller compresses to θ = 0.42
  → post-compression safety check: safety_score = 0.08 (CRITICAL)
  → enable_rollback = True
  → controller automatically rolls back to θ = 0.40
  → logs CompressionDecision with trigger = "rollback"
  → zone returns to DANGER (was CRITICAL)
```

### 4.3 Force compress scenario

```
Agent explicitly requests compression past the floor:
  → controller.force_compress(graph, target_threshold=0.55, reason="context window full")
  → safety_score = 0.02, zone = CRITICAL
  → decision logged with reason for audit
  → subscriber callbacks fire with CRITICAL zone
  → system continues operating but at degraded fidelity
```

---

## 5. Failure Modes and Recovery

| Failure | Detection | Response |
|---|---|---|
| Cliff detector times out | estimate() exceeds latency target | Fall back to last known cliff; set confidence = 0.0; if no valid cliff, halt compression (CRITICAL fail-safe) |
| Cliff not found (no drop > 0.15) | CliffEstimate.compression_cliff = None | Do not advance threshold; report CRITICAL fail-safe until a valid estimate is available |
| Component count exceeds max | component_count > config.max_component_count | Halt compression; fire CRITICAL callback; do not increase threshold |
| Stubs exhausted (all articulation points stubbed) | stub_count = articulation_point_count | Log warning; further compression will fragment topology |
| Cold store unavailable for reconstruction | ReconstructionError from stub_manager | Return stub as-is; surface error to agent; do not remove stub |
| Safety score computation fails | Exception in scorer.score() | Return last known SafetyReport; if unavailable, emit CRITICAL fail-safe |

---

## 6. Design Constraints

### From the paper

1. The hot-path safety computation target is ~100ms for graphs ≤ 5,000 nodes (requires Tarjan's for articulation detection and gradient detector in hot path).
2. Stubs are immutable once created — no further compression of stub nodes.
3. Every compression decision is logged for audit (CompressionDecision is authoritative).
4. The system never compresses past the cliff without explicit override (force_compress with reason).
5. The failure ordering (provenance → topology → semantics) should be surfaced in the SafetyReport as it provides graduated warning.

### From the control surface findings

6. The cliff location depends on the active SalienceWeights. Changing weights requires re-estimating the cliff.
7. Recency weight is the dominant control variable. Systems that need to shift the cliff can do so by adjusting recency weight, but this changes which nodes are retained — it's a trade-off, not a free parameter.
8. The component cliff and provenance cliff are relatively weight-insensitive (0.25–0.30 and 0.05 respectively). These can be treated as near-constant early warning thresholds.

### Implementation

9. The cliff detector must support multiple detection methods (full, sampled, gradient) with different latency/accuracy trade-offs.
10. The controller must be testable with deterministic inputs (no wall-clock dependencies in core logic).
11. All types are frozen dataclasses — immutable after creation — to prevent accidental mutation of safety-critical state.

---

## 7. Migration Path

### Phase 1: Read-only monitoring
- Integrate CliffDetector and SafetyScorer into GraphContext
- Expose ContextSafetyMeter API (read-only)
- Log safety reports alongside existing compression events
- No changes to compression behaviour

### Phase 2: Controller with manual override
- Deploy CompressionController with `enable_auto_compress = False`
- Controller provides recommendations but does not act
- Agents call `compress_step` explicitly
- Full audit logging active

### Phase 3: Adaptive compression
- Enable `enable_auto_compress = True`
- Controller adjusts threshold based on budget pressure
- Safety floor enforced
- Rollback active
- Agent receives zone change notifications

### Phase 4: Predictive cliff estimation
- Collect cliff estimates across production topologies
- Train a fast estimator: `graph_features → cliff_location`
- Replace sampled/gradient detection with learned estimator in hot path
- Full sweep runs as background validation
