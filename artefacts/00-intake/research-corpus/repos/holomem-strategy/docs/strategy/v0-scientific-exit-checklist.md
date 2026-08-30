# Holomem V0 Scientific Exit Checklist

**Status:** Active execution checklist  
**Date:** 18 March 2026  
**Revision:** 2 — tightened acceptance criteria, explicit artifact manifest

---

## Scope lock

Complete **exactly three more experiment tasks**, then freeze V0 science.

---

### Task 1 — Upgrade cliff detection

**Goal:** Replace the current single-method cliff detector with a multi-signal detector that returns structured output and handles edge cases observed in V0 evidence.

**Acceptance criteria:**

- [ ] `detect_cliff()` returns a structured result with all of: `step_cliff`, `gradient_cliff`, `component_cliff`, `provenance_cliff`, `cliff_magnitude`, `notes`
- [ ] **Step detector:** identifies the single largest fidelity drop between adjacent threshold steps (currently: 27.6pp at 0.55 in Run 001)
- [ ] **Gradient detector:** rolling-window gradient with configurable window size and cumulative-drop threshold; reports cliff as the midpoint of the steepest window
- [ ] **Fallback behavior:** if step and gradient disagree by more than one threshold step (>0.05), return both with a `detector_disagreement` flag in `notes`
- [ ] `cliff_magnitude` reports the absolute fidelity drop at the detected cliff (pp), not just the threshold location — this is essential for distinguishing sharp cliffs (27.6pp in Run 001) from soft knees
- [ ] **Non-monotonic component handling:** component cliff detection must handle the non-monotonic component count observed in cliff-analysis.md (components drop back to 1 at θ=0.45 due to stub re-bridging). Report the *first* component increase, not the maximum
- [ ] **Provenance cliff caveat:** provenance cliff is reported but `notes` must flag that the current metric (stub_count / total_removed) is structurally biased toward low values (see cliff-analysis.md: only 6.9% of nodes are articulation points). This prevents downstream consumers from misinterpreting the signal
- [ ] **Regression tests pass:** detector reproduces known cliffs from published runs:
  - Run 001 synthetic: compression_cliff=0.55, component_cliff=0.25, provenance_cliff=0.05
  - Run 002 real data: compression_cliff=0.40, component_cliff=0.25, provenance_cliff=0.05
- [ ] Tests pass in `holomem-v0` test suite (all existing tests + new detector tests)

**Published artifacts (expected filenames):**

| Artifact | Description |
|----------|-------------|
| `detect_cliff_upgrade_summary.md` | Summary of detector design, test results, and regression validation |
| Updated `detect_cliff()` source | In holomem-v0 codebase (not published to strategy repo) |

---

### Task 2 — Run cliff surface (with upgraded detector)

**Goal:** Re-run the control-surface sweep using the upgraded multi-signal detector. Validate that the new detector agrees with Run 006 results and produces richer output.

**Acceptance criteria:**

- [ ] Sweep uses the upgraded `detect_cliff()` from Task 1
- [ ] Minimum 6 weight configurations (same simplex as Run 006: step 0.2)
- [ ] Each configuration reports: `step_cliff`, `gradient_cliff`, `cliff_magnitude`, `component_cliff`, `provenance_cliff`, `detector_disagreement` (true/false)
- [ ] **Detector agreement rate:** step and gradient detectors agree (within ±0.05) on ≥5 of 6 configurations. If agreement is <5/6, the `notes` field must explain the divergence
- [ ] **Cliff magnitude range:** report min/max/mean `cliff_magnitude` across configurations. This is new data — Run 006 only reported cliff *location*, not cliff *severity*
- [ ] **Regression check:** compression cliff locations must match Run 006 within ±0.05 for configurations with identical weights (same graph, same weights → same cliff). Any deviation beyond ±0.05 indicates a detector or harness bug
- [ ] Failure ordering (provenance → topology → semantics) must hold for all configurations. If violated in any configuration, report as a finding — this would weaken the "invariant ordering" claim in the whitepaper

**Published artifacts (expected filenames):**

| Artifact | Description |
|----------|-------------|
| `run_007_cliff_surface_summary.md` | Summary with detector-agreement analysis |
| `run_007_cliff_surface_sweep.csv` | Full sweep data including magnitude and agreement columns |
| `run_007_cliff_surface_heatmap.png` | Heatmap: cliff location by weight configuration |
| `run_007_cliff_surface_magnitude.png` | Heatmap or bar chart: cliff *magnitude* by weight configuration (new) |

---

### Task 3 — Run one larger real corpus

**Goal:** Validate that the compression cliff and failure ordering persist on a corpus materially larger than Run 002's 344-node Constitution graph.

**Acceptance criteria:**

- [ ] **Corpus scale:** ≥500 nodes after graph construction (>1.4× Run 002's 344 nodes). This deliberately pushes toward the naive articulation bottleneck documented in assumptions.md (~500 nodes), which is a useful stress test
- [ ] **Corpus source:** a real-world document or dataset, not synthetic. Must be identified and documented before the run
- [ ] Uses the upgraded `detect_cliff()` from Task 1
- [ ] Reports all detector outputs: `step_cliff`, `gradient_cliff`, `cliff_magnitude`, `component_cliff`, `provenance_cliff`, `detector_disagreement`
- [ ] **Failure ordering check:** explicitly verify whether provenance → topology → semantics ordering holds. If it holds, this strengthens the invariant claim from N=2 to N=3 real/synthetic corpora. If it breaks, this is a critical finding that must be documented and the whitepaper claim must be qualified
- [ ] **Cliff location comparison:** report cliff location relative to Run 001 (0.55) and Run 002 (0.40). The cliff location may differ — the important finding is whether a cliff *exists*, not where it falls
- [ ] **Runtime reporting:** report wall-clock time for the full sweep. At ~500 nodes with naive articulation detection, this should be 30–120 seconds (per assumptions.md). If >120s, note this as evidence for Tarjan's priority
- [ ] **Articulation point density:** report articulation_points / total_nodes. Run 001 was 7/102 (6.9%), Run 002 was 78/344 (22.7%). This ratio may affect cliff behavior and is worth tracking across corpora

**Published artifacts (expected filenames):**

| Artifact | Description |
|----------|-------------|
| `run_008_large_corpus_summary.md` | Full run summary with cross-run comparison table |
| `run_008_large_corpus_sweep.csv` | Threshold sweep data |
| `run_008_large_corpus_sweep.png` | 2×2 multi-panel figure (matching Run 001/002 format) |

---

## Freeze gate (V0 science)

Freeze V0 science once **all** conditions below are true:

- [ ] All three tasks above are complete with all acceptance criteria met
- [ ] All published artifacts are copied into `holomem-strategy/data/inputs/`
- [ ] **Cross-run comparison table** exists in `data/inputs/` with columns: run, corpus, nodes, edges, articulation_points, artic_density, compression_cliff, cliff_magnitude, component_cliff, provenance_cliff, failure_ordering_holds, detector_agreement
- [ ] **Core V0 result statement** (`data/inputs/latest_result.md`) is updated to include:
  - The larger-corpus cliff value (from Task 3)
  - Cliff magnitude range across all runs
  - Detector agreement summary
  - Updated failure-ordering claim (N=3 if invariant holds, or qualified if it doesn't)
- [ ] Result statement is then **locked** — no further edits without a new experiment justification

After this gate, do **not** add new V0 experiment branches before pilots.

---

## Post-freeze execution order (locked)

1. **Write the whitepaper** — final pass incorporating Tasks 1–3 evidence
2. **Build the controller** — runtime compression controller per roadmap Phase 3
3. **Start pilots** — first external integrations

This is the stopping point for V0 science and the handoff point to product execution.

---

## Refinement rationale

Changes from v1 of this checklist, with justification:

| Refinement | Source evidence | Why it matters |
|-----------|----------------|----------------|
| Require `cliff_magnitude` (not just location) | cliff-analysis.md: 27.6pp drop at θ=0.55 is the *severity* signal; location alone doesn't distinguish sharp cliffs from gradual knees | Magnitude is essential for the "phase transition" claim in the whitepaper. Without it, the cliff could be a smooth curve that happens to be steep. |
| Require detector agreement rate | Introducing two detection methods creates an internal consistency check | If step and gradient disagree frequently, neither is reliable — this must be known before freeze |
| Require non-monotonic component handling | cliff-analysis.md: component count drops back to 1 at θ=0.45 | Naive "first increase" detection could miss the actual fragmentation pattern |
| Flag provenance metric limitation | cliff-analysis.md: "not a useful quality signal" (6.9% artic density) | Downstream consumers and whitepaper readers need this caveat or they will misinterpret provenance cliff as a quality signal |
| ≥500 nodes for Task 3 | assumptions.md: ~500 node bottleneck | Stress-tests the harness at its documented limits; validates runtime extrapolation |
| Require failure-ordering verification per run | Only 2 corpora show the invariant so far | N=2 is suggestive but N=3 is meaningfully stronger. If it breaks, the whitepaper must say so |
| Explicit artifact filenames | Previous runs had inconsistent naming | Reproducibility and data-contract compliance require predictable artifact names |
| Cross-run comparison table at freeze | No systematic comparison exists yet | The V0 evidence set needs a single structured summary for the whitepaper and future researchers |
| Articulation point density tracking | Run 001: 6.9%, Run 002: 22.7% — 3× difference | This 3× difference may partly explain the cliff location shift (0.55→0.40). Tracking it enables future analysis |