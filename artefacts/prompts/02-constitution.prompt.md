# Stage 1 — Constitution

**Reads:** `01-ledger/ledger.md`
**Writes:** `02-constitution/constitution.md`

Produce 20–30 **invariants**: things that must always be true of the system.

## Laws, not features

An article says what must hold, never what to build. "Every memory write records its
provenance" is an article. "Use SQLite for the memory store" is not — that is Stage 3's job,
and putting it here freezes an implementation choice before the bakeoff has evaluated one.

Test each candidate: *could a reviewer hold a future design up against this and say yes or no?*
If not, it is a slogan. Cut it.

## Every article carries a provenance tag

| Tag | Meaning |
|---|---|
| `gary` | Garry states this. Cites a `DIRECTIVE` or `CLAIM` row. |
| `derived` | Follows from something he describes, usually a `PHENOMENOLOGY` row. Cites the row **and** states the inference step. |
| `ours` | Our ambition. He does not say it. Cites nothing — and says plainly why we want it anyway. |

An untagged article is a failure of the stage, not a stylistic lapse. The tags are the whole
point: they are what lets someone in month three ask "whose idea was this?" and get an answer.

Be honest with `ours`. Tagging our ambition as `derived` to borrow Garry's authority is the
exact corruption this scheme exists to catch. If we want something because we want it, say so —
that is a perfectly good reason, and a labelled one can be argued with.

## Article format

```
### A-07 — Provenance on every write
- **tag:** derived
- **cites:** L-042, L-051
- **inference:** he describes the agent answering *with your context* by week 4; context that
  cannot be traced to a source cannot be corrected when wrong, so writes must carry origin
- **article:** Every memory write records its source, timestamp, and the actor that caused it.
- **violated when:** any store accepts an anonymous write.
```

`violated when` is mandatory. An invariant nobody can catch you breaking is decoration.

## Required coverage

The constitution must take a position on each of these, because the build cannot proceed
without one:

- Ownership and locality of memory and compute
- Provenance and correctability of stored knowledge
- The attention-budget governor — who decides when the system acts, and within what limit
- What the system may do unattended, and what always requires a human
- How skills are created, versioned, and retired
- What compounding means here, and how it is measured
- Failure posture: what happens when the system is wrong, and how that becomes visible

## Refusal condition

If the ledger has no row supporting an area above, write the article tagged `ours` and add a
`SILENCE` reference. **Do not invent a Garry quote to justify it**, and do not quietly skip the
area — a missing position is a decision made by default later, under worse conditions.
