# Friction Inventory — designing the agent-native substrate

**Writes:** `07-substrate/friction-inventory.md`, then `07-substrate/substrate-spec.md`

## The premise

Almost every environment an agent works in was built for a human: stateless sessions, tools that
assume a person is watching, output formatted for eyes, permission models built around a human
operator, context that must be rebuilt from nothing every time. An agent working there spends a
large share of its effort on the environment rather than the task.

This document asks what the environment looks like if it were built for the agent instead —
where the tools, the workspace, the state model, and the feedback loops are all tuned for the
thing actually doing the work.

## Protocol — structured elicitation, not vibes

Ask multiple agents the same fixed question set. Aggregate by frequency and severity. One
agent's opinion is an anecdote; the same friction named independently by six is a finding.

### The question set

Ask each verbatim; do not paraphrase between runs or the answers stop being comparable.

1. In your last ten tasks, where did effort go to *the environment* rather than the task?
2. What did you have to reconstruct that should have been waiting for you?
3. What did you do more than twice that should have been one action?
4. Where did you have to guess because state was unavailable — and what would you have read?
5. Which tool output was formatted for a human reading it, and what shape did you actually want?
6. Where did you have to ask permission for something you could have done safely and reversibly?
7. What could you not undo, that made you slower because you could not risk being wrong?
8. If you could change one invariant of the environment, which, and what would it unlock?
9. What did you learn in this task that will be lost when it ends?
10. Where were you forced to be synchronous when the work was actually asynchronous?

### Scoring each friction

```
- **friction:** <one line>
- **named by:** 6 of 8 agents
- **costs:** time | precision | correctness | ability-to-attempt
- **severity:** blocks | slows | irritates
- **fix shape:** state | tooling | interface | permission | protocol
- **cheap probe:** <smallest change that would test the fix>
```

`ability-to-attempt` is the most important cost class and the easiest to miss: friction that
stops an agent from *trying* an approach never appears in the logs of what it did. Probe for it
directly — question 7 exists for this.

## From inventory to spec

Group frictions by `fix shape`. Each group becomes a substrate-spec section: what the
environment provides so that friction cannot occur, rather than a workaround the agent must
remember to apply.

Feed the result into the Recipe PRD as constraints — substrate decisions constrain component
design, so they are inputs to Stage 3, not decoration around it.

## Honesty note

Agents asked what would help them will produce plausible, confident, and sometimes wrong
answers — an agent's self-report of its own bottleneck is a hypothesis, not a measurement.
Treat every item as a claim to be tested by the cheap probe, and weight items that show up in
*run logs* above items that only show up in self-reports.
