# Transcript Ledger — Stage 0

**Source:** Garry Tan, *Own Your Intelligence*, YC Startup School 2026. Two mirrors, reconciled
(`RECONCILIATION.md`). Retrieved 2026-08-30.
**Gate passed:** both mirrors read in full; no substantive contradictions; no `single-source` rows.

Quotes are short excerpts for analysis. The full transcript is not reproduced here or anywhere
in this repo — see `../00-intake/transcript/SOURCES.md`.

`restated` adds nothing. `needs` contains questions only. Where Stage 0 wanted to infer, it
wrote a `SILENCE` row instead.

---

## DIRECTIVE — the five steps

The talk states these as a numbered sequence and then says *"Do those five things"* before the
90-day forecast. The count is exactly five, as expected.

### L-01 — Step one: harness on your own machine
- **type:** DIRECTIVE · **timestamp:** ~00:25 · **source:** both
- **quote:** "Step one tonight, pick a harness and run an agent on your own machine."
- **restated:** Obtain a harness and run an agent locally, on hardware you control.
- **note:** Specific products are named as examples and immediately relativised — the talk says
  any of them will do "99% of this" and that the concepts, not the repo, are the point. Mirror
  spellings of these product names are unreliable; treat as category pointers.
- **needs:** What must a harness provide for the later steps to be possible? Is "your own
  machine" a hard requirement or a preference — does step one fail on rented compute?

### L-02 — Step two: start the library
- **type:** DIRECTIVE · **timestamp:** ~00:25–00:26 · **source:** both
- **quote:** "start your library. Not a grand archive. One folder of markdown files"
- **restated:** Begin a personal corpus as one folder of markdown files. Export existing notes
  and email. Write one page per project and one per person you work with.
- **detail:** The pages should hold what you actually know — what you are building together,
  what they care about, what you owe them, what was said last time. Explicitly the material
  that "only exists in your head."
- **needs:** What structure, if any, do these pages have? Is there a schema, or is a page just
  prose? How does a page get updated versus superseded?

### L-03 — Step three: first skill file
- **type:** DIRECTIVE · **timestamp:** ~00:26 · **source:** both
- **quote:** "write your first skill file"
- **restated:** Choose the weekly task you most dislike, explain it to the agent in plain
  English as you would to a smart friend on their first day, and correct it when it gets it
  wrong until the corrections are captured in the file.
- **needs:** Where do corrections live — edited into the same file, or appended? What stops a
  file accumulating contradictory corrections over time?

### L-04 — Step four: make it recurring
- **type:** DIRECTIVE · **timestamp:** ~00:26–00:27 · **source:** both
- **quote:** "wired up to be a recurring job"
- **restated:** Attach the skill to a schedule — the example given is a fixed daily morning
  time and a weekly summary.
- **needs:** Scheduling is the *only* triggering mechanism the talk describes. What decides
  when anything other than a clock-driven job runs?

### L-05 — Step five: never do one-off work
- **type:** DIRECTIVE · **timestamp:** ~00:27 · **source:** both
- **quote:** "Never do one-off work." · "At the end of every task, ask the agent to skillify
  what it did."
- **restated:** After every task, convert what was done into a reusable markdown file rather
  than discarding the context. Named as the discipline separating "the compounders from the
  dabblers."
- **supporting:** "If you have to ask for something twice, you failed."
- **needs:** What decides whether a given task is *worth* skillifying? What prevents the skill
  library filling with near-duplicates? Who retires a skill?

## DIRECTIVE — other instructions

### L-06 — Own the repo from day one
- **type:** DIRECTIVE · **source:** both
- **quote:** "keep your brain and your skills in a repo you control from day one"
- **restated:** Custody of the library and the skills must be established at the start, before
  any external party has a claim on them.
- **needs:** What does "control" require concretely — local disk, own keys, own hosting, all
  three?

### L-07 — Split latent from deterministic computation
- **type:** DIRECTIVE · **source:** both
- **quote:** "Some computation belongs in latent space" · "some computation belongs in
  deterministic space"
- **restated:** Judgment, taste, and interpreting vague requests belong in the model. Arithmetic,
  queries, and exact bookkeeping belong in code and a database. The markdown files call the code.
- **strength:** The talk asserts confusing these "causes every agent failure I've ever seen" —
  an unusually strong claim, and the nearest thing in the talk to an architectural law.
- **needs:** What is the decision rule at the boundary? Who decides, per task, which side a
  given sub-problem falls on?

### L-08 — Memory hygiene as a primitive
- **type:** DIRECTIVE · **source:** both
- **quote:** "the primitive is memory plus hygiene" · "Provenance on every fact"
- **restated:** Three named requirements: provenance attached to every fact; contradiction
  checks when new information collides with old; and a librarian function whose actual job is
  pruning. The library is to be treated as production infrastructure.
- **needs:** All three are named and none is specified. What records provenance, what detects a
  contradiction, and what authorises a deletion? **This is the densest cluster of unspecified
  mechanism in the talk.**

---

## TIMELINE

### L-10 — Week one
- **type:** TIMELINE · **timestamp:** ~00:28 · **source:** both
- **quote:** "honestly, it's a toy. The library's thin. The skills are clumsy. You're fixing
  more than you're saving."
- **restated:** At week one the system costs more effort than it returns, and this is stated as
  expected rather than as failure.
- **needs:** What is the correction path that makes "fixing" cheap enough to sustain for four
  weeks? If correction is the dominant activity early, is it a first-class feature?

### L-11 — Week two: the quit point
- **type:** TIMELINE · **source:** both
- **quote:** "Most people who try this will quit this in week two"
- **restated:** Attrition is predicted to peak at week two — after the novelty and before the
  return.
- **needs:** Week two sits between "it's a toy" and "the flywheel catches" and is the only
  interval characterised solely by attrition. What, if anything, is supposed to be built during
  it?

### L-12 — Week four: the flywheel catches
- **type:** TIMELINE · **timestamp:** ~00:28 · **source:** both
- **quote:** "the flywheel catches. The agent starts answering with your context. The morning
  job produces something you actually read and you write your third and fourth skill because
  the first two worked."
- **restated:** Three distinct things are asserted at week four: retrieval over personal
  context begins working; the scheduled job produces output worth reading; and the user writes
  more skills *because the earlier ones succeeded*.
- **needs:** This is the load-bearing transition. Why four weeks — is it corpus density, skill
  count, or accumulated corrections? What is the minimum library size at which retrieval starts
  returning better answers than the model alone?

### L-13 — Week 12: answers before you finish asking
- **type:** TIMELINE · **timestamp:** ~00:28–00:29 · **source:** both
- **quote:** "you have a library that answers before you finish asking. A dozen skill files
  running the parts of your week you used to dread and one or two tools that other people keep
  asking to borrow."
- **restated:** Three end-state markers: anticipatory retrieval; roughly a dozen working skill
  files; and one or two tools with external demand.
- **needs:** "A dozen" is the only quantity given for skills. Is twelve a target or an
  observation? What makes a tool borrowable by someone who lacks your library?

### L-14 — The shape of the curve
- **type:** TIMELINE · **source:** both
- **quote:** "Flat, flat, flat, then not."
- **restated:** The return is asserted to be compounding, not linear — near-zero visible
  progress for an extended period, then a sharp inflection.
- **needs:** If the curve is genuinely flat for weeks, what intermediate signal tells you it is
  working before the inflection? Without one, week two attrition is unavoidable.

---

## PHENOMENOLOGY

These rows describe behaviour and felt experience without mechanism. **Stage 2 works backwards
from every one of them.**

### L-20 — Retrieval before the request completes
- **type:** PHENOMENOLOGY · **timeline_anchor:** week 12 · **source:** both
- **quote:** "answers before you finish asking"
- **needs:** What fires retrieval on a partial or truncated input? Is this prediction from
  incomplete text, or standing pre-computation over likely topics?

### L-21 — Context arrives before the human finishes reading
- **type:** PHENOMENOLOGY · **source:** both
- **quote:** "Before I finish reading the email. My agent has already pulled every prior
  conversation I've had with that founder"
- **restated:** Inbound arrival triggers retrieval of prior related material, plus analogous
  cases from other parties, before the human has processed the item.
- **needs:** This is **event-triggered, not scheduled** — and it is the only clearly
  event-triggered behaviour described. What is watching the inbound channel? How is "analogous
  case" computed across other people's histories?

### L-22 — Overnight processing, morning briefing
- **type:** PHENOMENOLOGY · **source:** both
- **quote:** "While I slept last night, my agent processed my inbox. Not sorted it. Processed
  it." · "I wake up to a briefing. Not a pile of emails."
- **restated:** Unattended overnight work that classifies by intent — who is in trouble, who is
  selling, what is noise — and produces a synthesised briefing rather than a sorted list.
- **needs:** Classification by *intent* requires knowing the person and the history. What
  supplies that judgement, and what happens when it misclassifies something important?

### L-23 — Anticipatory preparation
- **type:** PHENOMENOLOGY · **source:** both
- **quote:** "Before every meeting a prep doc. Who I'm meeting. What we said last time. What
  changed since. And what I should ask."
- **needs:** "What changed since" requires diffing state between two points in time. What stores
  the earlier state such that a delta can be computed at all?

### L-24 — Work completes while unattended
- **type:** PHENOMENOLOGY · **source:** both
- **quote:** "Research I was curious about at midnight is finished by morning."
- **needs:** Curiosity expressed at midnight is not a scheduled job. What captures an offhand
  interest and converts it into queued work?

### L-25 — The unit of work changes
- **type:** PHENOMENOLOGY · **timeline_anchor:** after step four · **source:** both
- **quote:** "The first time you wake up to work that finished while you're slept, something
  shifts in your head permanently. That's the day the day stops being the unit of work"
- **restated:** A named, dateable psychological transition tied to the first successful
  unattended run.
- **needs:** This is asserted to happen on a *specific first occurrence*, not gradually. What
  must that first run produce for the shift to land rather than disappoint?

### L-26 — The click
- **type:** PHENOMENOLOGY · **source:** both
- **quote:** "The first time an agent answers a question using your context instead of the
  internet, you'll feel the click and you won't go back."
- **needs:** Same shape as L-25 — a single first occurrence carrying disproportionate weight.
  What is the smallest library that can produce a genuine "click"? This bears directly on the
  cold-start path.

### L-27 — Colleague, not assistant
- **type:** PHENOMENOLOGY · **source:** both
- **quote:** "When my agent does anything, it does knowing everything I know. And that's the
  difference between an assistant and a colleague."
- **needs:** "Knowing everything I know" cannot mean loading everything. What creates the
  *impression* of total recall from selective retrieval?

### L-28 — Joy as the technical marker
- **type:** PHENOMENOLOGY · **source:** both
- **quote:** "the first time an agent does a week of your work in an afternoon, it doesn't feel
  like a convenience, it feels like joy"
- **restated:** Framed via Spinoza's definition — joy as the felt increase in one's power of
  acting — and offered as a technical term rather than decoration.
- **needs:** Offered as a *measurable* signal. Is felt power-of-acting usable as an evaluation
  metric, or only as motivation?

### L-29 — Feels like cheating
- **type:** PHENOMENOLOGY · **timeline_anchor:** week 12 · **source:** both
- **quote:** "the ones who don't feel like they're cheating by week 12"
- **needs:** What produces "cheating" rather than merely "efficient"? Likely the gap between
  effort expended and output produced — is that ratio worth instrumenting?

---

## ARTEFACT

### L-30 — The library
- **quote:** "a Carpathy-Stone knowledge wiki with about 220,000 markdown pages. 25 years of my
  life diorized." *(both mirrors garble the descriptor; the number and the format are consistent)*
- **restated:** ~220,000 markdown pages covering 25 years — email, meetings, notes, photos,
  drafts, and explicitly "the things I got wrong." Compiled, curated, and searched by agents.
- **note:** Growth is explicitly incremental — the talk says it began as a folder of a few
  markdown files about companies and people, and stresses building one shelf before the
  warehouse.
- **needs:** 220k pages is far beyond any context window. What indexes it? **The talk never says.**

### L-31 — Skill files
- **quote:** "It's a page of English." · "A skill file is an employee"
- **restated:** One capability per file, written plainly enough that a competent newcomer could
  execute it. The stated test: if a smart intern could follow it, an agent can run it.
- **example given:** a meeting-recording skill — transcribe with speaker labels, extract
  commitments with owner and deadline, cross-check named people against the library and link
  their pages, and **flag contradictions with existing beliefs rather than overwriting them.**
- **needs:** The example encodes a non-destructive-write rule as an instruction *inside* a
  skill file. Should that be a system invariant instead of per-file discretion?

### L-32 — The resolver
- **quote:** "A resolver is an org chart, a task comes in and it decides which markdown file or
  who handles it."
- **restated:** A dispatch component routing an incoming task to the appropriate skill.
- **needs:** Named once, in one sentence, and never explained. **How does it decide?** This is
  a central component mentioned in passing.

### L-33 — Scheduled jobs and the morning briefing
- **restated:** Recurring jobs on a clock, producing the briefing and prep docs of L-22/L-23.
- **needs:** Are the briefing and prep docs skills, or a distinct kind of thing?

### L-34 — The compendium skill
- **quote:** "a personal skill that is a mega mega version of deep research"
- **restated:** A skill that acquires a large corpus on a topic and returns a synthesis — the
  worked example is three biographies, ~1,500 pages, producing a dated chronology, an explicit
  record of **where the sources disagree with each other**, verbatim quotes with citations, and
  a ranked shortlist tuned to the requester's purpose.
- **needs:** Disagreement between sources is surfaced rather than resolved. Is that a general
  principle for the whole system, and does it belong in the constitution?

### L-35 — Hot versus cold memory
- **quote:** "what gets promoted to hot memory versus filed as cold reference"
- **restated:** At least two tiers, distinguished by promotion status.
- **needs:** Named as one of the hard parts and left entirely unspecified. **What promotes?
  What demotes? On what signal?** Directly relevant to the memory-tier decomposition.

---

## CLAIM

### L-40 — Owned compounds, rented resets
- **quote:** "It resets when you close the tab." · "Your personal AGI gets better every single
  day you use it"
- **restated:** The central thesis. Rented intelligence improves only when its vendor ships;
  owned intelligence improves daily because it accumulates your life. One is consumed, one is built.

### L-41 — Leverage is in context, not weights
- **quote:** "the leverage is not in the weights. It's in what context you give it, how relevant
  it is, and does it happen at the right step."
- **restated:** Three variables — what context, how relevant, and **timing**. The third is
  named and never developed.
- **needs:** "At the right step" is a claim about *when* context is injected. What decides that?

### L-42 — Working memory asymmetry
- **quote:** "seven plus or minus two" versus an agent holding "a million tokens... about a
  thousand pages"
- **restated:** Human working memory is ~7 items; an agent's is ~1,000 pages. Human institutions
  — checklists, org charts, filing cabinets, stand-ups — are characterised as prosthetics for
  the human limit.
- **implication stated:** A thousand pages is simultaneously a lot and very little, because "your
  life is not three books. Your life is a library."

### L-43 — The librarian question
- **quote:** "Who decides or what decides which three books are open on the desk?"
- **restated:** Explicitly named as *the* question determining "whether your agent is a genius or
  a goldfish." The architecture is summarised as "the library plus the librarian."
- **needs:** **The talk poses this as the central question and never answers it.** Every
  retrieval decision in the system depends on it. See `L-50`.

### L-44 — Markdown is code
- **quote:** "Markdown is actually code. If you can write clear instructions in English, you're
  a programmer. The compiler is a language model."
- **restated:** Natural-language instructions are executable, which extends authorship of
  automation to non-programmers. The example given is a finance colleague consolidating ~100
  spreadsheets into an internal app.

### L-45 — Curation or garbage
- **quote:** "A brain nobody curates as a garbage dump with great search." · "Retrieval will
  surface a stalemate with total confidence."
- **restated:** Uncurated accumulation produces confident wrong answers that cannot be traced.
  A bad skill file is said to encode a bad process indefinitely.
- **note:** *(Mirrors garble one word here; the sense — stale material surfaced confidently — is
  consistent across both.)* This is the talk's own strongest counter-argument to itself and the
  clearest statement of a failure mode.

### L-46 — Being worth retrieving from is the product
- **quote:** "Retrieval is the primitive, not the product." · "Retrieval is easy. Being worth
  retrieving from is the product."
- **restated:** Answering the "is this just RAG" objection: the hard parts are what gets written
  down at all, how it is enriched and linked, the hot/cold promotion decision, and **arbitration
  when two facts disagree**.
- **needs:** Four hard problems named in one breath, none specified. Arbitration between
  conflicting facts is the fourth appearance of the contradiction theme (L-08, L-31, L-34).

### L-47 — Custody is the security model
- **quote:** "Custody is the security model."
- **restated:** Answering the leak objection: consolidation does not create the risk, since the
  data is already scattered across many external services; it takes custody of it. Own infra,
  own repo, own keys.

### L-48 — Skill files are cognition, and ownership is political
- **quote:** "A skill file is not a document. It's a piece of your cognition." · "Own your
  skills because if you don't, your job becomes a skill file."
- **restated:** Extracted judgement is portable if you hold it and extractive if an employer
  does. Same artefact, opposite outcomes, one variable: who controls the repo.

---

## SILENCE

Where the build needs something the talk does not supply. **These are research targets, not
licences to invent.** Ranked by how much downstream work they block.

### L-50 — The librarian is never specified
- **blocks:** every retrieval behaviour (L-20, L-21, L-23, L-27)
- The talk names "the library plus the librarian," calls the selection question decisive
  (L-43), and never describes the selection mechanism. No index type, no ranking, no
  embedding scheme, no query construction. This is the single largest gap in the transcript.

### L-51 — Hot/cold promotion has no criterion
- **blocks:** memory tier design
- L-35 names the distinction as one of the hard parts, then moves on. Nothing on what promotes,
  what demotes, what decays, or on what signal.

### L-52 — Provenance and contradiction have no mechanism
- **blocks:** L-08, L-31, L-34, L-46 — the theme recurs four separate times
- Provenance on every fact, contradiction checks, non-destructive writes, and arbitration
  between conflicting facts are all asserted as requirements. None is given an implementation,
  a data shape, or an arbiter.

### L-53 — Triggering beyond the clock
- **blocks:** the attention/heartbeat design entirely
- Step four (L-04) gives fixed schedules. L-21 and L-24 describe behaviour that is clearly *not*
  clock-driven — inbound-triggered retrieval, and midnight curiosity becoming completed morning
  research. **The talk never reconciles these.** There is no account of what watches for events,
  what queues self-directed work, or what decides how often the system acts.
- **note:** Nothing in the talk describes a system setting its own rate of activity within a
  budget. That concept is entirely **ours** and must be tagged as such in Stage 1.

### L-54 — No evaluation of skill quality
- **blocks:** Stage 4 methodology
- L-45 states a bad skill file encodes a bad process indefinitely. Nothing describes how you
  would *detect* that. No tests, no evals, no review, no retirement path. The only quality
  signal offered is the user noticing the earlier skills "worked" (L-12).

### L-55 — The librarian's pruning authority
- **blocks:** L-08
- A librarian "whose actual job is pruning" is named. Nothing on what may be deleted, who
  authorises it, or whether deletion is recoverable — in a system that elsewhere insists on
  provenance and non-destructive writes.

### L-56 — Multi-agent coordination
- L-32's resolver dispatches to skills. Nothing describes agents running concurrently, sharing
  state, or conflicting. Whether the target is one agent or several is left open.

### L-57 — Failure and recovery
- Week one is characterised as "fixing more than you're saving" (L-10), which makes correction
  the dominant early activity. Nothing describes how a correction is captured, how a wrong
  stored fact is repaired, or what happens when an unattended overnight run fails silently.

### L-58 — Why four weeks
- L-12 asserts the inflection at week four. No account of what makes it four rather than two or
  ten — corpus size, skill count, correction volume, or habit. Without this the timeline cannot
  be planned against, only hoped for.

---

## Stage 0 exit check

- 5 of 5 prescribed steps captured as separate `DIRECTIVE` rows; the "five things" count is
  confirmed, not forced.
- All week anchors captured: one, two, four, twelve, plus the curve shape.
- Every `PHENOMENOLOGY` and `TIMELINE` row carries a `needs` field.
- No row required inference. Nine ambiguities were emitted as `SILENCE` rather than resolved.
- **Gate to Stage 1: passed.**

### Standing observation for Stage 1

Four of the nine silences (L-50, L-51, L-52, L-55) are all facets of one thing: **the talk
specifies the library and never specifies the librarian.** It names the selection problem as
decisive, names provenance and contradiction handling as primitives, names hot/cold promotion
as a hard part, names pruning as a job — and gives a mechanism for none of them.

That is where the build actually is. It is also where our own ambition will be most tempted to
masquerade as his instruction, so Stage 1 should expect most articles in this area to be tagged
`ours` or `derived`, and should be suspicious of any that claim `gary`.
