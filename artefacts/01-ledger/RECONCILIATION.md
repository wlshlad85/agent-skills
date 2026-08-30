# Mirror reconciliation

Stage 0 read two independent mirrors. Neither is authoritative; agreement between them is
what promotes a row past `single-source`.

| | Podscripts | PodcastTranscript.ai |
|---|---|---|
| Extracted words | 6,962 | 7,613 |
| Timestamps | **yes** — inline `Starting point is HH:MM:SS` | no |
| Editorial extras | none | summary, key points, FAQs appended |
| Prose quality | rougher; sentence breaks mid-clause | cleaner |

## How they differ

**No substantive contradictions found.** Every claim in the ledger appears in both. The
differences are transcription artefacts:

- **Timestamps.** Podscripts interleaves them mid-sentence, which fragments passages but gives
  each claim a position in the talk. Ledger `timestamp` values come from Podscripts.
- **Filler and speech repair.** PodcastTranscript smooths; Podscripts preserves. Quotes are
  taken from PodcastTranscript where the two agree in substance, on the grounds that it reads
  as the cleaner speech-to-text.
- **Proper nouns are unreliable in both.** Both mirrors mangle names — the harness, the brain
  project, and at least one philosopher's name appear in variant spellings across the two, and
  some are plainly wrong (one renders Leibniz phonetically). **No ledger row depends on a
  proper noun's exact spelling.** Product names in `L-01` are recorded as *reported by the
  mirrors*, flagged, and should be verified against the video before being carried into the
  constitution or a bakeoff.
- **One date is wrong in both.** The Einstein telegram is given as 1929; the exchange is
  usually dated 1929, so this is consistent, but the "1673 Heidelberg offer" and the
  excommunication date 1656 are stated only once each and are not load-bearing for the build.

## Consequence for downstream stages

No row is marked `single-source`. No row is marked contradictory. Stage 1 may proceed against
the full ledger.

The one caution to carry forward: **specific tool and product names are the least reliable
content in this transcript.** They are also the least important — the talk says so itself,
insisting the concepts travel to whatever stack you use. Treat every named product as a
pointer to a category, not a dependency.
