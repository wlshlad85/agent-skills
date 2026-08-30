# Transcript sources

The talk: **Garry Tan — "Own Your Intelligence"**, Y Combinator Startup School 2026.

| Mirror | URL | Retrieved | Extracted words |
|---|---|---|---|
| Podscripts | https://podscripts.co/podcasts/y-combinator-startup-podcast/garry-tan-own-your-intelligence | 2026-08-30 | 6,962 |
| PodcastTranscript.ai | https://podcasttranscript.ai/library/garry-tan-own-your-intelligence | 2026-08-30 | 7,613 |
| Official (JS-rendered, not machine-fetchable) | https://www.ycombinator.com/library/WX-garry-tan-own-your-intelligence | 2026-08-30 | — |
| Video | https://www.youtube.com/watch?v=eRrc1pUY5oU | — | — |

Episode date: 2026-08-06.

## Why the raw text is not in this repo

`agent-skills` is public. Storing the full verbatim transcript here would republish a
third-party copyrighted talk. The raw files are gitignored and kept locally as pipeline
input only. What gets committed is `01-ledger/ledger.md` — typed claims carrying short
verbatim quotes for analysis, each citing its source URL so the original is retrievable.

## Reproducing the local inputs

    cd artefacts/00-intake/transcript
    curl -sSL -A "Mozilla/5.0" "<mirror URL>" -o raw-<name>.html
    # then strip tags to raw-<name>.txt

## Two mirrors, deliberately

The mirrors differ in length (~650 words) — filler words, music cues, and speaker
labels are transcribed differently. Any ledger row whose wording differs between
mirrors is flagged in `RECONCILIATION.md`. A claim that appears in only one mirror is
marked `single-source` and never promoted to a constitution article without review.
