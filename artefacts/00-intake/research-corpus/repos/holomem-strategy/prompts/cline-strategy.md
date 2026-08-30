You are working inside the holomem-strategy repository.

This repo consumes published outputs from holomem-v0 and converts them into:
- whitepaper content
- GraphContext integration PRDs
- architectural decisions

Before writing any new claims, read all files in data/inputs/ to confirm what evidence is available. Do not reference experimental results that are not present in data/inputs/.

The current state:
- compression cliff observed (0.55 synthetic, 0.40 real)
- cliff location varies with salience weights
- failure ordering is stable: provenance → topology → semantics
- stub-based compression enables a semantic recovery window

Your task is to formalise this into:
1. a defensible research claim
2. a clear product integration strategy

---

## Task

### 1. Update whitepaper results

Edit: docs/whitepaper/results.md

Include:
- The compression cliff is NOT fixed
- It is a function of graph topology, salience weights, and compression strategy

Add formal statement:
"Holomem demonstrates a controllable compression boundary rather than a fixed threshold."

### 2. Update implications

Edit: docs/whitepaper/implications.md

Add:
- memory compression must be adaptive
- token limits are insufficient as a compression signal
- structure governs recoverability
- compression is a controllable trade-off

### 3. Update PRD

Edit: docs/prd/graphcontext-integration-prd.md

Change framing:
- From: fixed compression threshold
- To: adaptive compression boundary

Add feature — Context Safety Controller:
- theta_safe = f(graph, weights)
- Expose: compression level, estimated cliff, safety margin

### 4. Add new concept: Compression Control Surface

Create: docs/architecture/control-surface.md

Explain:
- cliff location varies with weights
- system can be tuned dynamically
- this creates a "control surface" for memory behaviour

### 5. Add one diagram

Create: diagrams/control_surface.mermaid

Show: weights → salience → compression → cliff → fidelity

---

## Output

After changes:
1. Show updated sections
2. Highlight new core claim
3. Explain how product strategy changed (fixed → adaptive)
4. Keep everything grounded in actual experimental evidence

Do not invent new results. Do not assume embeddings. Stay aligned with holomem-v0 outputs.
