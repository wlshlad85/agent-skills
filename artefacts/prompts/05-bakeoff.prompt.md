# Stage 4 — Bakeoff (deep research)

**Reads:** `04-recipe-prd/recipe.md`
**Writes:** `05-bakeoff/dossiers/<component>.md`

For each recipe component, find real candidate implementations and choose between them by
prediction and measurement rather than by taste.

Run this **only after Stage 3 exists.** Researching candidates for undefined components is how
research budgets get spent on the wrong questions.

## Per component

**1 — Candidates.** Find 3–6 that actually exist: named projects, papers with code, or
documented patterns. Include the boring option (a file, a cron, a SQL table) — it is often
right, and a bakeoff that never considers it is theatre. Include one deliberately unlike the
others; a field of near-identical candidates is not a comparison.

**2 — Predict before testing.** Write down which will win and why, *before* running anything.
Then score. Where the result contradicts the prediction, that gap is the most informative thing
the exercise produced — record it explicitly rather than quietly updating the prediction.

**3 — Score** against `../rubrics/component-rubric.md`. Weight the dimensions per component and
justify the weighting; an unweighted average hides the tradeoff that actually matters.

**4 — Eval.** A concrete, runnable test with a pass threshold set in advance. "Feels better" is
not a result.

**5 — Decide** — adopt, adapt, build, or defer — with a **kill criterion**: the observation that
would make us abandon this choice. And name at least one explicit **don't-bother**: a candidate
that looks attractive and should be skipped, with the reason.

## Dossier format

```
### Component: R-04 Attention-budget governor
| Candidate | Origin | Fit | Cost | Risk | Score |
- **predicted winner:** <name> — because <reason>   [written before testing]
- **actual winner:** <name>
- **prediction gap:** <what we got wrong and what that teaches>
- **eval:** <runnable test, threshold set in advance, result>
- **decision:** adopt | adapt | build | defer
- **kill criterion:** <what would reverse this>
- **don't bother:** <candidate> — <why>
```

## Honesty rules

Separate **observed** (we ran it), **documented** (the project claims it), and **inferred** (we
reason it should hold). Never let the second silently become the first — a README benchmark is a
claim, not a measurement.

State confidence and what would raise it. Where the answer is "we cannot tell without building
it", say that and scope the smallest probe that would settle it.
