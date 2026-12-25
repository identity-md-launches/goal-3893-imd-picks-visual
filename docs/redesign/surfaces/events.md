# Events in the integrated redesign

The shared entry in `web/src/redesign/index.ts` loads `events.css` after tokens and base. The sports partial follows it and owns the banner, picker, chip rail and outer filter padding. The builder owns the selection panel. This surface uses their existing markup and inherited colors. All rules are screen-only and scoped to `#main`.

## Reading the schedule

- GamesList uses a native Date select and day headings. The filter row has its own divider and labels. A short sport-colored mark introduces each day.
- GameCard retains the full selection button and separate comparison disclosure. The selected rail keeps the sport hue. Small accent text uses the sports layout's lighter color, with a matching fallback outside that layout.
- The fixture itself is the query container. At 380 CSS pixels or narrower, comparison facts stack and padding tightens even when a wide viewport also contains the builder. At 270 pixels or narrower, records move below names and comparison sides stack. The original logo or initial stays with each participant.
- The comparison fallback mark matches the 44 px image slot. Favorite buttons keep their own focus rings. Existing odds weights, label order, disabled states and status wording remain intact.
- ScoreDetails uses the same two-column grid in the board and inline results. The participant and winner label occupy the flexible column, the score spans their rows, and set details use the full width. Board status messages and retry actions wrap together. MLB stat values stack below labels within each team panel.
- Only the existing no-preference media query enables fixture transitions. The live signal remains static. No new asset, gold highlight, text, route or interaction was introduced.

## Integrated browser review

Chromium 158 rendered the production bundle at 390 × 844, 768 × 1024 and 1440 × 900. See [the screenshots](../screenshots/events/) for the current review. Each filename ends in the CSS viewport width.

- The MLB Stats API supplied 111 listings. Open the `finals`, `view` and `stats` captures for the official score disclosure, view-only cards and team comparison. The team headings now use the panel grid spacing without the browser's additional heading margins.
- The `nhl`, `ufc`, `tennis` and `live` captures show genuine unavailable states. Live Retry now matches the 44 px schedule Retry target. No populated ESPN scoreboard was available to verify winner, long-name or set rows.
- The `loading` captures hold requests pending. Sports placeholders reserve 316 px, close to the observed 314 px NHL and 318 px MLB cards at phone width.
- The `selected`, `compare` and `closed` captures replay the four listings from `web/tests/fixtures/real-nhl-4.report.md` using the recorded names, starts and ESPN IDs. The browser clock was set to 2026-11-29 18:56:08 UTC, then 21:59 UTC for closure. These are historical listings. No scores, bookmaker lines or logos were supplied by the harness.

The Date filter is a native select. The separate Add event dialog exposes native date and time inputs. The calendar review covered keyboard focus and layout, excluding the operating system picker. The item result contains the complete evidence index and test comparison.
