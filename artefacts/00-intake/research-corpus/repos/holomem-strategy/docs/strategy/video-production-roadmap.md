# GraphContext Presentation Video — Production Roadmap

**Status:** Draft
**Date:** 17 March 2026
**Client:** Steve / Pensaer
**Source material:** `docs/strategy/graphcontext-master-plan.md`
**Recommended studio:** Robot Mascot (robotmascot.co.uk)

---

## Why Robot Mascot

Robot Mascot is the UK's leading pitch agency and startup consultancy, founded in 2013 by Nicolas Ruston and co-founded by James Church (COO). They've helped clients raise over £200M through their "Six Principles of the Perfect Pitch" methodology. Their clients are reported to be 40x more likely to raise investment than the average startup. They are the preferred pitch partner to Crowdcube, Seedrs, SeedLegals, Swoop Funding, and Dent Global.

Critically, Robot Mascot is not a generic animation studio. They are a pitch agency that builds investor-facing assets — pitch decks, business plans, financial projections, and pitch videos — with a methodology specifically designed to convince investors. This is what makes them the right fit for GraphContext: we are not making a product demo video. We are making a video that convinces technical buyers and investors that the compression cliff is a real, measurable problem and that GraphContext is the inevitable solution.

Their process follows three stages: **Prepare** (assemble evidence, formalise the business case), **Construct** (structure, clarity, content), **Create** (design that brings the information to life). This maps naturally to our stage-gated master plan.

---

## Robot Mascot Team — Who You Will Work With

Based on their published team and methodology, here are the personas you will encounter at each stage of the engagement, what they care about, and how to work with them effectively.

### NICOLAS RUSTON — Founder & CEO, Brand Strategist

**Background:** 20+ years as a creative director at leading global agencies. Campaigns for Jaguar, Barclays, Sky, Diesel, Havas, Tesco, Diageo, Virgin. Shortlisted for the European Art Prize. Hosts the Art and Communication Podcast.

**Role in your engagement:** Nicolas sets the creative vision. He will challenge your positioning, sharpen the one-liner, and ensure the video has a clear emotional arc — not just information. He thinks in brand systems, not slides.

**What he cares about:** Clarity of the core message. If you can't explain the compression cliff in one sentence that a non-technical investor feels in their gut, he will push you until you can. He also cares about visual distinctiveness — he will not let the video look like every other SaaS explainer.

**When you interact:** Kickoff call, creative direction review, final sign-off. He's involved at the bookends, not the middle.

**How to prepare for him:** Have the one-liner locked. Ours is: "GraphContext tells AI systems exactly how much they can compress before memory breaks." Be ready for him to rephrase it. That's his job. Let him.

### JAMES CHURCH — Co-founder & COO, Pitch Strategist

**Background:** Author of "Investable Entrepreneur." Developed the Six Principles of the Perfect Pitch methodology. 10+ years of pitch consulting. Deep expertise in translating founder-speak into investor-speak.

**Role in your engagement:** James is the structural brain. He will take the master plan and extract the narrative spine — the five-act structure that makes the video persuasive rather than informative. He understands that investors speak the "language of risk, assets, proof, and implementation" while founders speak the "language of possibilities." His job is to bridge that gap.

**What he cares about:** Evidence. He will want to see the V0 data, the cliff plots, the three-stage failure ordering. He will ask: "What is the single most compelling proof point?" For us, that is the 27.6 percentage-point fidelity collapse in one threshold step (Run 001). He will build the video's emotional peak around that moment.

**When you interact:** Strategy session (deep dive into the master plan), script review, narrative structure approval. He's the person you have the most substantive conversations with.

**How to prepare for him:** Bring the master plan and the published artefacts. Don't pre-digest — he prefers raw evidence so he can find the story himself. Have answers ready for: "Why should anyone care about this right now?" and "What happens if someone ignores this?"

### BASIL — Investment & Business Case Advisor

**Background:** 10+ years advising startups and scaleups. Specialist in transforming ideas into investor-ready business cases.

**Role in your engagement:** Basil pressure-tests the commercial narrative. If the video claims a market exists, he'll want to see the ICP definition and qualifying signals. If the video implies a business model, he'll want to see the pricing tiers and unit economics.

**What he cares about:** Credibility of the business case. He is the person who will catch if the video overpromises relative to the evidence. For us, this means he'll flag any claim that goes beyond the published V0 data — which is exactly the discipline our master plan already enforces.

**When you interact:** Business case review (mid-process). He reviews the script for commercial claims and flags anything unsupported.

**How to prepare for him:** Have the pricing model ($200/mo Pro, 91–97% gross margin, break-even at 5 tenants) and the TAM framing ready. He will want to know: "How do you know people will pay for this?" Our answer: Gate G2.3 requires 10+ teams to explicitly request enforcement before we build the paid tier. He'll like that.

### DENNIS — Senior Presentation Designer

**Background:** 10+ years in graphic design, specialising in presentation design. Creates pitch decks that create impact with investors.

**Role in your engagement:** Dennis translates the narrative into visual frames. He designs the storyboard — the frame-by-frame visual plan that maps every scene of the video. He decides how the compression cliff looks, how the safety meter animates, how the zone transitions feel.

**What he cares about:** Visual hierarchy and information density. A 90-second video can communicate approximately 12–15 distinct visual ideas. Dennis will ruthlessly cut anything that doesn't serve the core message. He will also care about brand consistency — colours, typography, motion style.

**When you interact:** Storyboard presentation and revision. This is the critical visual review — changes after storyboard approval are expensive.

**How to prepare for him:** Provide all source visuals: the cliff plot (Run 001 fidelity drop), the heatmap (Run 006 weight surface), the safety meter diagram, the SaaS architecture diagram. Annotate each one with what it communicates and why it matters. He doesn't need to understand the maths — he needs to understand the feeling each visual should evoke.

### ELENA — Presentation Designer

**Background:** Created presentations for Volvo, Ericsson, IATA. Specialises in making complex information visually compelling.

**Role in your engagement:** Elena works alongside Dennis on visual production. She is likely to handle the polished design execution — taking Dennis's storyboard frames and producing the final visual assets that go to animation.

**What she cares about:** Precision and polish. She will want exact data labels, correct axis scales on any charts, and consistent visual language throughout.

**When you interact:** Design review (post-storyboard). She may present refined mockups of key frames before animation begins.

**How to prepare for her:** Provide clean data files. The cliff_surface_sweep.csv and the cliff plot images should be export-ready. If she's recreating the charts in their visual style, she needs the raw numbers, not just screenshots.

---

## The Production Roadmap — Gate by Gate

Each production stage has a **gate** — a binary pass/fail checkpoint. The video does not advance to the next stage until the gate passes. This mirrors the master plan's own stage-gate philosophy.

---

### STAGE 1: PREPARE — Strategy & Evidence Assembly

**Duration:** 1–2 weeks
**Robot Mascot leads:** James Church (pitch strategy), Basil (business case)
**Your work:** Heavy — this is where you do most of the thinking

#### What happens

James and Basil conduct a deep-dive strategy session with you. They read the master plan and ask hard questions. James extracts the narrative spine: what is the problem, why does it exist now, what is the insight, what is the solution, why should anyone believe you. Basil stress-tests the commercial claims: who pays, how much, why now, what's the evidence.

You provide the full evidence pack:

| Asset | Source file | What it communicates |
|-------|------------|---------------------|
| Cliff fidelity plot (Run 001) | `data/inputs/cliff-analysis.md` | The "oh shit" moment: fidelity drops 0.621→0.345 in one step |
| Heatmap (Run 006) | `data/inputs/cliff_surface_heatmap.png` | The cliff moves — fixed thresholds are provably wrong |
| 3D surface (Run 006) | `data/inputs/cliff_surface_3d.png` | Recency weight is the dominant control axis |
| Safety meter diagram | `diagrams/context_safety_meter.mermaid` | The product: detect → score → zone → enforce |
| SaaS architecture diagram | `diagrams/saas_architecture.mermaid` | The system: clean, inevitable, scalable |
| Pricing tiers | `go-to-market.md` | Free → Free Cloud → Pro $200/mo → Enterprise |
| Unit economics | `system-map.md` | 91–97% gross margin, break-even at 5 tenants |
| ICP definition | `product-positioning.md` | Series B+ AI infra teams, 2–10 engineers on memory layer |

James produces a **narrative outline** — the five-act structure of the video. Basil signs off on commercial claims.

#### Stage 1 deliverables

- Narrative outline (from James)
- Approved evidence pack (from you)
- Commercial claims sign-off (from Basil)

#### GATE 1: STRATEGY APPROVED

| # | Criterion | Who decides |
|---|-----------|-------------|
| SG1.1 | One-liner locked and agreed | Nicolas + James |
| SG1.2 | Narrative outline covers: hook, problem, insight, solution, credibility, CTA | James |
| SG1.3 | Every commercial claim in the outline maps to a published artefact | Basil |
| SG1.4 | Target audience confirmed (technical buyers, not general consumers) | James + you |
| SG1.5 | Video duration agreed (recommended: 90 seconds) | All |

**STOP if:** The team cannot agree on a one-liner. This means the positioning is not clear enough. Go back to the master plan and sharpen.

---

### STAGE 2: CONSTRUCT — Script & Voiceover

**Duration:** 1–2 weeks
**Robot Mascot leads:** James Church (script), Nicolas Ruston (creative review)
**Your work:** Medium — review and approve

#### What happens

James writes the voiceover script. This is the exact text that will be spoken over the video. It follows the narrative outline but is now timed, paced, and written for ear (not eye).

Recommended script structure (90 seconds):

| Section | Duration | Content | Key visual |
|---------|----------|---------|------------|
| **Hook** | 0:00–0:10 | "Every AI agent with memory hits the same wall. The longer it remembers, the more it has to forget. The question is: how much can it forget before it breaks?" | Graph filling up, nodes pulsing |
| **Problem** | 0:10–0:30 | Static thresholds fail. Token budgets fail. Both assume the safe limit is a constant. It isn't. Show the cliff — fidelity drops 27.6 points in one step. | The cliff plot animating: fidelity line drops off a cliff |
| **Insight** | 0:30–0:45 | "And the cliff moves." Show the heatmap. Different weights, different graphs, different cliff locations. Range: 0.45 to 0.65 across six configurations. A fixed threshold is provably wrong. | Heatmap animating across weight configurations |
| **Solution** | 0:45–1:05 | GraphContext estimates the boundary per graph, enforces safety margins at runtime, and preserves recoverability through bridge-aware stubbing. Show the safety meter: SAFE → APPROACHING → DANGER → CRITICAL. | Safety meter animating through zones |
| **Credibility** | 1:05–1:15 | "Grounded in peer-reviewed research. Two corpora. Six weight configurations. Three independently validated failure modes." | Data mosaic: plots, tables, run summaries |
| **CTA** | 1:15–1:25 | "See your own compression cliff. pip install holomem-cli." | Terminal typing the install command, cliff report appearing |

Nicolas reviews the script for creative sharpness. Is the hook strong enough? Does the emotional arc land? Is the language too technical or too vague?

#### Stage 2 deliverables

- Voiceover script (timed, paced)
- Nicolas's creative notes
- Your approval

#### GATE 2: SCRIPT APPROVED

| # | Criterion | Who decides |
|---|-----------|-------------|
| SG2.1 | Script reads aloud in ≤95 seconds at natural pace | James (timed reading) |
| SG2.2 | Hook creates curiosity in the first 5 seconds | Nicolas |
| SG2.3 | Every quantitative claim in the script maps to a published artefact | You |
| SG2.4 | CTA is specific and actionable | James + you |
| SG2.5 | Technical accuracy confirmed — no claims beyond evidence boundary | You |
| SG2.6 | Language appropriate for target audience (technical but not academic) | Nicolas + James |

**STOP if:** You cannot verify every number in the script against published artefacts. Our master plan rule applies to the video too: no claim without evidence.

---

### STAGE 3: CREATE — Storyboard & Visual Design

**Duration:** 1–2 weeks
**Robot Mascot leads:** Dennis (storyboard design), Elena (visual execution), Nicolas (creative direction)
**Your work:** Medium — review and approve visuals

#### What happens

Dennis translates the approved script into a frame-by-frame storyboard. Each scene gets a visual composition, colour palette, and motion direction. This is where the cliff plot becomes a dramatic animated sequence, where the safety meter becomes a real-time instrument panel, and where the architecture becomes a clean, inevitable diagram.

Key visual decisions at this stage:

| Visual moment | Design challenge | What to push for |
|---------------|-----------------|-----------------|
| The cliff drop | Must feel visceral, not just informational | Animate the fidelity line in real-time, then sudden collapse. Sound design: silence, then impact. |
| The heatmap morph | Must show the cliff moving without being confusing | Animate one cell at a time, highlighting how recency weight shifts the cliff location |
| Safety meter | Must feel like a real instrument, not a toy | Borrow visual language from aviation or industrial control panels. Operators trust what looks like an instrument. |
| Architecture | Must feel simple and inevitable | Minimal boxes, clean lines. The viewer should think "of course it's built this way" |
| CTA / terminal | Must feel actionable and cool | Real terminal aesthetic. The viewer should want to type that command themselves. |

Elena produces refined mockups of the hero frames. Nicolas provides creative direction throughout.

#### Stage 3 deliverables

- Full storyboard (frame-by-frame, annotated with timing and motion notes)
- Hero frame mockups (3–5 key moments at high fidelity)
- Colour palette and typography spec
- Motion direction notes

#### GATE 3: STORYBOARD APPROVED

| # | Criterion | Who decides |
|---|-----------|-------------|
| SG3.1 | Every frame in the storyboard maps to a script section | Dennis + James |
| SG3.2 | The cliff drop scene is the visual climax of the video | Nicolas |
| SG3.3 | Data visualisations are accurate (correct axis labels, correct numbers) | You |
| SG3.4 | Visual style is distinctive, not generic SaaS explainer | Nicolas |
| SG3.5 | Storyboard has ≤15 distinct scenes (information density limit) | Dennis |
| SG3.6 | Brand colours and typography are defined and consistent | Elena |

**STOP if:** The storyboard has more than 15 scenes. This means the script is trying to say too much. Cut. A 90-second video that communicates 5 things clearly beats one that communicates 15 things poorly.

---

### STAGE 4: PRODUCE — Voiceover, Animation, Sound

**Duration:** 2–3 weeks
**Robot Mascot leads:** Nicolas (creative oversight), Dennis + Elena (animation direction)
**External:** Professional voiceover artist, animator, sound designer
**Your work:** Light — one mid-production check-in, final review

#### What happens

This is the execution stage. The storyboard becomes a moving, sounding, feeling video.

**Voiceover recording.** A professional voice artist records the approved script. Voice selection matters: the voice should be calm, confident, technical but not cold. Think "senior engineer explaining something important" not "marketing announcer."

**Animation.** The storyboard frames are animated. Motion design brings the cliff plot to life, makes the safety meter pulse, makes the architecture assemble itself. This is the longest stage and the hardest to change — which is why gates 1–3 exist.

**Sound design.** Music and sound effects. The cliff drop needs an audible impact. The safety meter should hum. The overall soundtrack should feel precise and modern, not dramatic or cinematic.

**Mid-production check-in.** At roughly 50% animation completion, the studio shares a rough cut (animatic). This is your chance to catch any misinterpretations before full production.

#### Stage 4 deliverables

- Rough cut / animatic (mid-production)
- Full draft video (v1)

#### GATE 4: ROUGH CUT APPROVED

| # | Criterion | Who decides |
|---|-----------|-------------|
| SG4.1 | Voiceover pacing matches script timing (±3 seconds) | James |
| SG4.2 | Cliff drop scene creates the intended emotional impact | Nicolas + you |
| SG4.3 | All data visualisations are accurate in the animated version | You |
| SG4.4 | Sound design supports rather than distracts | Nicolas |
| SG4.5 | CTA moment is clear and the pip install command is readable | You |

**STOP if:** The voiceover feels wrong. Recasting at this stage is cheaper than living with a voice that undermines credibility for the entire video's lifetime.

---

### STAGE 5: REFINE — Revisions & Final Delivery

**Duration:** 1 week
**Robot Mascot leads:** Nicolas (final sign-off), Dennis + Elena (revisions)
**Your work:** Final review and approval

#### What happens

Two rounds of revisions are standard. You review the full draft, provide specific timestamped feedback, and the studio revises.

**Round 1:** Substantive changes — timing, pacing, scene order, visual accuracy. This is the last chance for meaningful structural changes.

**Round 2:** Polish — colour adjustments, text corrections, sound mix, transitions.

Final delivery in multiple formats:

| Format | Dimensions | Use |
|--------|-----------|-----|
| 16:9 landscape | 1920×1080 | Website hero, YouTube, conference presentations |
| 1:1 square | 1080×1080 | LinkedIn feed, Twitter/X |
| 9:16 vertical | 1080×1920 | Mobile, Instagram Stories, TikTok |
| Thumbnail | 1280×720 | YouTube thumbnail, social preview |

Plus: raw project files (for future edits), subtitle file (.srt), and a 15-second teaser cut for social ads.

#### Stage 5 deliverables

- Final video (all formats)
- Subtitle file
- 15-second teaser cut
- Raw project files
- Thumbnail image

#### GATE 5: VIDEO SHIPPED

| # | Criterion | Who decides |
|---|-----------|-------------|
| SG5.1 | All quantitative claims verified one final time against published artefacts | You |
| SG5.2 | Nicolas signs off on creative quality | Nicolas |
| SG5.3 | James confirms the narrative lands with the target audience | James |
| SG5.4 | All delivery formats render correctly | Dennis / Elena |
| SG5.5 | CTA URL / pip command is correct and functional | You |
| SG5.6 | Legal review: no unlicensed assets, music, or fonts | Studio |

**STOP if:** Any quantitative claim in the final video cannot be traced to a published artefact. Re-record or re-animate. The video inherits the master plan's evidence discipline.

---

## Full Timeline Summary

| Stage | Duration | Your effort | RM leads | Gate |
|-------|----------|------------|----------|------|
| 1. Prepare | 1–2 weeks | Heavy | James, Basil | Strategy approved |
| 2. Construct | 1–2 weeks | Medium | James, Nicolas | Script approved |
| 3. Create | 1–2 weeks | Medium | Dennis, Elena, Nicolas | Storyboard approved |
| 4. Produce | 2–3 weeks | Light | Nicolas, Dennis, Elena + external | Rough cut approved |
| 5. Refine | 1 week | Medium | Nicolas, Dennis, Elena | Video shipped |
| **Total** | **6–10 weeks** | | | |

## Budget Estimate

| Component | Range | Notes |
|-----------|-------|-------|
| Robot Mascot pitch strategy + creative | £5,000–£8,000 | Their core service: narrative, script, brand |
| Animation production | £3,000–£7,000 | Depends on complexity; 2D motion graphics at the lower end, custom illustration at the higher end |
| Professional voiceover | £300–£800 | Single voice, 90 seconds, studio-recorded |
| Sound design + music | £500–£1,500 | Licensed track + custom SFX |
| **Total estimated range** | **£8,800–£17,300** | |

Robot Mascot's pricing for a full pitch package (deck + video + business plan) is typically in the £8K–£15K range. A video-only engagement may be negotiable at the lower end.

---

## Visual Asset Pack — What to Send the Studio

These are the files from holomem-strategy that the studio needs, with annotation guides.

### Asset 1: Cliff Fidelity Plot (Run 001)

**File:** `data/inputs/cliff-analysis.md` (data), `data/inputs/latest_cliff_plot.png` (visual)
**What it shows:** Fidelity drops from 0.621 to 0.345 in one threshold step — a 27.6 percentage-point collapse.
**Why it matters for the video:** This is the hero visual. The "oh shit" moment. The viewer should feel the drop.
**Annotation for designer:** The x-axis is compression threshold (0.0 to 1.0). The y-axis is retrieval fidelity (0.0 to 1.0). The cliff happens at θ ≈ 0.55. Everything to the left of the cliff is safe. Everything to the right is broken. The line should animate left-to-right, building confidence, then suddenly collapse.

### Asset 2: Control Surface Heatmap (Run 006)

**File:** `data/inputs/cliff_surface_heatmap.png`
**What it shows:** Cliff location varies from 0.45 to 0.65 across six salience-weight configurations.
**Why it matters for the video:** This proves the cliff is not fixed. A static threshold cannot work because the cliff moves.
**Annotation for designer:** The axes are weight configurations. The colour represents cliff location. Warm colours = cliff happens later (more headroom). Cool colours = cliff happens earlier (danger). The key insight: recency weight dominates. Animating one axis while holding the other still shows the cliff sliding.

### Asset 3: 3D Surface (Run 006)

**File:** `data/inputs/cliff_surface_3d.png`
**What it shows:** The same data as the heatmap but in 3D — the cliff location as a surface over the weight simplex.
**Why it matters for the video:** Optional — if the studio wants a dramatic rotating 3D shot. More visually impressive but harder to read quickly.
**Annotation for designer:** This can be a 2–3 second transitional shot. Rotate slowly. Don't linger — the heatmap communicates the same thing more clearly.

### Asset 4: Safety Meter Diagram

**File:** `diagrams/context_safety_meter.mermaid`
**What it shows:** The full pipeline: Inputs → Cliff Detection → Safety Assessment → Controller → Compression → Outputs.
**Why it matters for the video:** This is the product. The viewer should understand: graph goes in, safety report comes out, compression respects the boundary.
**Annotation for designer:** Simplify for the video. The viewer needs to see three things: (1) graph state goes in, (2) safety score comes out with a colour-coded zone, (3) compression is gated by the safety score. The four zones (SAFE green, APPROACHING amber, DANGER orange, CRITICAL red) should feel like a traffic light system.

### Asset 5: SaaS Architecture Diagram

**File:** `diagrams/saas_architecture.mermaid`
**What it shows:** Seven system components: API Gateway, Estimation Service, Controller Service, Graph State Store, Audit Log, Webhooks, Dashboard.
**Why it matters for the video:** Shows this is a real, buildable system — not vapourware.
**Annotation for designer:** This should appear briefly (3–5 seconds) and feel clean and inevitable. Don't animate each component separately — fade the whole system in as a single confident reveal. The viewer should think "this is well-architected" not "this is complicated."

### Asset 6: Pricing Tiers

**Source:** `docs/strategy/go-to-market.md`
**Data:** Open Source (free) → Free Cloud ($0, 3 graphs) → Pro ($200/mo, 25 graphs) → Enterprise (custom)
**Why it matters for the video:** Only include if the video targets investors. For technical buyers, the CTA (pip install) is more powerful than pricing.
**Annotation for designer:** If used, show as a simple 4-column comparison. Don't linger. The pricing validates that this is a business, not a research project.

---

## Creative Brief — For Studio Handoff

### Project

90-second explainer video for GraphContext by Pensaer.

### Audience

Primary: AI infrastructure engineers and engineering managers at Series B+ companies building agent memory systems. Secondary: investors evaluating Pensaer. The video must be credible to the primary audience — if engineers dismiss it, investors will too.

### Core message

"Your compression threshold is wrong — and we can prove it. GraphContext estimates the safe boundary per graph and enforces it at runtime."

### Emotional arc

Frustration (we've all hit this wall) → revelation (the cliff is real and it moves) → confidence (there's a principled solution backed by evidence).

### Tone

Technical credibility, not hype. Think Stripe's developer marketing or Vercel's product announcements. Clean, precise, confident. No buzzwords. No "revolutionary" or "game-changing." Let the data speak.

### The one thing the viewer should remember

The compression cliff: fidelity drops 27.6 points in one step. If your agent compresses past that point, memory is gone. GraphContext tells you where the cliff is and keeps you above it.

### Hero visual

The cliff plot. Fidelity line tracking smoothly, then sudden collapse. This is the moment the viewer leans in.

### CTA

"See your own compression cliff. pip install holomem-cli." URL: github.com/pensaer/holomem-cli (planned).

### What we do NOT want

- Generic SaaS explainer style (floating screens, happy office workers, etc.)
- Oversimplified metaphors (no "imagine your memory is like a filing cabinet")
- Claims beyond the published evidence
- The word "revolutionary"

### Reference videos

- Stripe's API product videos (clean, technical, confident)
- Vercel's v0 launch video (developer-first, shows the product)
- Linear's product announcements (minimal, precise)

---

## Sources

- Robot Mascot team and methodology: [robotmascot.co.uk/team](https://www.robotmascot.co.uk/team/), [Six Principles](https://www.robotmascot.co.uk/the-six-principles-of-the-perfect-pitch/), [SeedReady interview](https://www.seedready.org/interviews/convos-w-founder-friends-2-james-church-co-founder-and-coo-at-robot-mascot/)
- Nicolas Ruston profile: [robotmascot.co.uk/nicolas-ruston](https://www.robotmascot.co.uk/nicolas-ruston/)
- James Church profile: [robotmascot.co.uk/james-church](https://www.robotmascot.co.uk/james-church/)
- Three-stage process: [Three vital stages](https://www.robotmascot.co.uk/blog/three-vital-stages-of-turning-your-pitch-into-an-investment-winner/)
- PitchReady programme: [PitchReady Sprint](https://www.robotmascot.co.uk/services/startup-consultancy/pitchready-sprint/)
- All GraphContext data: `docs/strategy/graphcontext-master-plan.md` and `data/inputs/` published artefacts
