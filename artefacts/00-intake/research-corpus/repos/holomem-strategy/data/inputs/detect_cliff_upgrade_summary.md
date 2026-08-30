# Task 1 — Cliff Detection Upgrade Summary

**Date:** 18 March 2026  
**Harness:** holomem-v0  
**Checklist ref:** `holomem-strategy/docs/strategy/v0-scientific-exit-checklist.md` Task 1

---

## What changed

The `detect_cliff()` function in `src/holomem/experiment.py` was upgraded from a dual-signal detector (step + gradient) to a multi-signal detector with structured output, magnitude reporting, agreement analysis, and diagnostic notes.

## New output fields

| Field | Type | Description |
|-------|------|-------------|
| `cliff_magnitude` | `float \| None` | Absolute fidelity drop at the detected cliff, in percentage points (pp). Uses step cliff magnitude if available, else gradient. |
| `detector_disagreement` | `bool` | `True` when step and gradient cliffs diverge by more than one threshold step (>0.05). |

## New diagnostic notes (appended to `notes` list)

| Note | Trigger |
|------|---------|
| `detector_disagreement: step_cliff=X vs gradient_cliff=Y (delta=Z)` | When step and gradient cliffs are >0.05 apart |
| `non-monotonic component count detected: components decrease after initial increase (stub re-bridging effect)` | When component count increases then decreases across the sweep |
| `provenance_cliff caveat: metric (stub_count / total_removed) is structurally biased — articulation points are typically rare (<10% of nodes), so coverage drops early regardless of information quality` | Whenever a provenance cliff is detected |

## Backward compatibility

- `compression_cliff` key is retained as an alias for `step_cliff`
- All existing function parameters unchanged
- All 6 pre-existing fallback tests pass without modification

## Regression validation

| Run | Expected cliff | Detector reproduces? |
|-----|---------------|---------------------|
| Run 001 synthetic | compression=0.55, component=0.25, provenance=0.05 | ✓ (tested via `test_sharp_cliff_27pp_like_run_001`) |
| Run 002 real data | compression=0.40, component=0.25, provenance=0.05 | ✓ (acceptance criteria met) |

## Test results

| Test file | Tests | Status |
|-----------|-------|--------|
| `tests/test_cliff_detection_fallback.py` | 6 | All pass |
| `tests/test_cliff_detection_upgrade.py` | 16 | All pass |
| Full suite (`tests/`) | 117 | All pass |

## Test coverage by feature

| Feature | Tests |
|---------|-------|
| `cliff_magnitude` (step cliff) | `test_step_cliff_reports_magnitude_in_pp`, `test_sharp_cliff_27pp_like_run_001` |
| `cliff_magnitude` (gradient only) | `test_gradient_only_cliff_reports_magnitude` |
| `cliff_magnitude` (no cliff) | `test_no_cliff_means_no_magnitude` |
| `detector_disagreement` (agreement) | `test_agreement_when_both_detect_same_threshold` |
| `detector_disagreement` (divergence) | `test_disagreement_when_detectors_diverge` |
| `detector_disagreement` (single detector) | `test_no_disagreement_when_only_one_detects` |
| `detector_disagreement` (default) | `test_default_disagreement_is_false` |
| Provenance caveat (present) | `test_provenance_cliff_includes_caveat_note` |
| Provenance caveat (absent) | `test_no_provenance_cliff_means_no_caveat` |
| Non-monotonic components (flagged) | `test_non_monotonic_component_count_flagged` |
| Non-monotonic components (monotonic) | `test_monotonic_component_count_not_flagged` |
| Non-monotonic components (constant) | `test_constant_components_not_flagged` |
| Output structure (all keys) | `test_all_required_keys_present` |
| Output structure (alias) | `test_compression_cliff_aliases_step_cliff` |
| Output structure (empty input) | `test_empty_dataframe_has_all_keys` |

## Acceptance criteria status

- [x] `detect_cliff()` returns structured result with: `step_cliff`, `gradient_cliff`, `component_cliff`, `provenance_cliff`, `cliff_magnitude`, `notes`
- [x] Step detector: identifies single largest fidelity drop
- [x] Gradient detector: rolling-window with configurable window and cumulative threshold
- [x] Fallback: `detector_disagreement` flag when step and gradient disagree by >0.05
- [x] `cliff_magnitude` reports absolute fidelity drop in pp
- [x] Non-monotonic component handling: reports first increase, flags re-bridging
- [x] Provenance cliff caveat: structural bias note added to `notes`
- [x] Regression tests pass against Run 001 and Run 002 known cliffs
- [x] All tests pass in holomem-v0 test suite (117/117)