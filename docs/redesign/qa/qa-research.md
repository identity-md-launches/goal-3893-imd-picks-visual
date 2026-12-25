# IMD PICKS · research and account regression walk

**Hold browser printing for repair.** All six walks reached the disconnected chooser. The redesigned browser printout hides the teams, selection and explanation while leaving a probability visible. The separate report downloads still work. No wallet was selected, no message shared and no research order, signature or payment sent.

[Browser print, first page](qa-research/plain-390-page1.webp) · [App PDF, first page](qa-research/compact-390-page1.webp) · [Checkout before scroll](qa-research/checkout-768.webp) · [After scroll](qa-research/cta-768.webp)

## Scope and evidence

- **Original** on the left is `716b41baf0590ab0860000371592cd702157fcf3`. **Redesign** on the right is `c7f8eb93ba6a5561b787c2ac3f876039e353f4cf`. Separate Git archives of `web/`, separate production builds, no dev server or source overrides. The latter imports the full layer at `web/src/main.tsx:35` through `redesign/index.ts`. No branch, application change, publication or persistent preview in this QA item.
- **Measured** in headless Chromium with Playwright, English, UTC, CSS viewports 390 × 844, 768 × 1024 and 1440 × 900 at 1×. A temporary local HTTP origin served only each build's root `dist/`. Browser requests outside that origin and non-GET requests were blocked. No service worker. These are real disconnected and unavailable states, not evidence of live service status. No forced clicks. Viewport captures may be scrolled to a control. At the main walk checkpoints the document width matched the viewport. A scan of visible-width main/dialog descendants with hidden or clipped horizontal overflow found no non-input box overrun greater than 3 px. This does not certify all text or internal scroll regions.
- **D** means the app's own disconnected, empty, validation or failed-read UI. **R** means the bundled route `#/recovered/2ca87b37-1f36-4fad-a9c5-abc236b42cdf` using `web/public/recovered/2ca87b37-1f36-4fad-a9c5-abc236b42cdf/{manifest.json,research.md}` through the normal file hash check. Preliminary research only.
- **S** means a local replay from that Markdown, lines 1–3, 59–61 and 75. Browser time fixed at 2026-12-02 01:35 UTC for the selection sequence. Use NHL, Florida Panthers vs Toronto Maple Leafs, 2026-12-04 00:00 UTC and the ESPN summary URL for event 401892843 copied from line 75. Leave market choice to the Swarm and prices empty. Save under the matchup name. No injected storage or customer. Report viewing used a fresh context. Only local form validation, draft and selection controls were exercised.
- **Untested** live providers, connected or paid states, native share handoff, OS print dialog, physical paper, other engines, hardware phones, and multi-value filter changes. A4 checks use Chromium print media and print-to-PDF, with backgrounds both on and off. PDF.js renders are secondary evidence. Its old-page shading warning limits gradient fidelity.

## Open findings

|Severity and location under `web/src/`|Reproduction and comparison|Recommended verification after repair|
|---|---|---|
|**High · print loses report text** · `redesign/report-print.css:11,98–99,135,162,188,194,207` and `redesign/tokens.css:94`|Open R, leave Complete Swarm analysis closed, switch to print. At every width the redesign sets `--text` from `--rd-ink`, which becomes white in print. The card and first choice compute to RGB 255/255/255, a 1:1 contrast ratio. The matchup, confidence/risk, odds value and reasoning also compute white. Original choice RGB 245/255/249 sits on a dark card. A4 still contains searchable Florida Panthers on both builds. The new page visibly retains 56.0% without its pick.|Use a dark print foreground independent of the paper background. Recheck all four cards, headings, badges and explanations with backgrounds on and off. Compare the print and compact evidence separately.|
|**Low · print layout** · `main.tsx:310,324,363–367`, `redesign/chrome.css:110,364,393`, `redesign/report-print.css:37–46`|Both A4 outputs include site chrome. The redesign leaves dark strips at the top with no readable navigation labels and puts only the site footer on page 4. Original page 4 still has the Sharks–Rangers pick. Both total four pages.|Check print-only shell visibility and pagination while retaining required disclosures. See page 4 below.|
|**Low · checkout reach** · `redesign/checkout.css:11–12,30–32,42–45`, `atomic.tsx:625`|Open Preview checkout for S. Increased spacing moves Connect a wallet to pay below the initial sheet at 768 and 1440. At 390 both require scrolling. The button works after scrolling in every case.|Recheck sheet spacing with both warnings present. Keep all warnings and the selected event reachable.|

**Checkout geometry** in CSS pixels, measured before scrolling the payment sheet. Values are button top / sheet bottom relative to the viewport, rounded. Button height grew from 44 to 56 px.

|Viewport width|Original|Redesign|
|---|---:|---:|
|390|929 / 844|1338 / 844|
|768|822 / 935|1028 / 973|
|1440|777 / 855|1024 / 855|

## Walk and screenshot index

Each row covers both builds at all three widths unless limited below. Every linked path resolves under `docs/redesign/qa/qa-research/`. Each WebP contains the two same-size viewports side by side with a 4 px divider. The number in the link is the width of **one** viewport. Owners are under `web/src/`. Pass means the observed state or interaction matched, not pixel equality.

|Step and source|Original|Redesign vs original|Severity · owner|Paired screenshots|
|---|---|---|---|---|
|`#/request` · D · request|Open Event details, category, time zone and source fields. Empty request.|Pass, same fields and disabled review.|researchRequestPage.tsx:150–194|[390](qa-research/request-390.webp) · [768](qa-research/request-768.webp) · [1440](qa-research/request-1440.webp)|
|`#/request` · D · errors|Try adding empty draft. Five alerts in one list for category, competition, event, start and URL.|Pass, same five messages.|researchRequestPage.tsx:114–119,213|[390](qa-research/errors-390.webp) · [768](qa-research/errors-768.webp) · [1440](qa-research/errors-1440.webp)|
|`#/request` · D · exact|Select exact market, open optional price. Market, selection, line, unit, period, settlement and price/time fields appear.|Pass, same expansion. Return to strongest market for S.|researchRequestPage.tsx:195–211|[390](qa-research/exact-390.webp) · [768](qa-research/exact-768.webp) · [1440](qa-research/exact-1440.webp)|
|`#/request` · D · validation|Empty exact-market attempt adds selection guidance to the five errors.|Pass, same six items.|researchRequestPage.tsx:115,213|[390](qa-research/validation-390.webp) · [768](qa-research/validation-768.webp) · [1440](qa-research/validation-1440.webp)|
|`#/sports` · D · dialog|Add an event opens a modal with date and time.|Pass, same launcher on Sports, separate from Request.|sportFinder.tsx:48, researchRequestPage.tsx:57|[390](qa-research/dialog-390.webp) · [768](qa-research/dialog-768.webp) · [1440](qa-research/dialog-1440.webp)|
|`#/sports` · D · dialogerrors|Choose exact market and try empty Add to my picks. Scroll to alert, Escape closes.|Pass, errors and action reachable, dialog dismissed.|researchRequestPage.tsx:151–154,213–214|[390](qa-research/dialogerrors-390.webp) · [768](qa-research/dialogerrors-768.webp) · [1440](qa-research/dialogerrors-1440.webp)|
|`#/request` · S · row|Add local event to request. One event, edit/remove and Add to my picks appear.|Pass, same 1/14 and app quote.|researchRequestPage.tsx:120–122,228–234|[390](qa-research/row-390.webp) · [768](qa-research/row-768.webp) · [1440](qa-research/row-1440.webp)|
|`#/mine` · D · mine|My Research, Connect wallet, empty saved list and notifications.|Pass, same states.|pages.tsx:1379,1390–1391|[390](qa-research/mine-390.webp) · [768](qa-research/mine-768.webp) · [1440](qa-research/mine-1440.webp)|
|`#/history` · D · history|My Research while hash remains history.|Pass, same alias and empty state.|main.tsx:42,333|[390](qa-research/history-390.webp) · [768](qa-research/history-768.webp) · [1440](qa-research/history-1440.webp)|
|`#/dashboard` · D · dashboard|My Research while hash remains dashboard.|Pass, same alias and empty state.|main.tsx:42,333|[390](qa-research/dashboard-390.webp) · [768](qa-research/dashboard-768.webp) · [1440](qa-research/dashboard-1440.webp)|
|`#/picks` · S · save|Add to my picks, enter name and Save. Saved confirmation. Remove active event before Load.|Pass, save confirmation and active panel cleared after removal.|games.tsx:779–782,827–832|[390](qa-research/save-390.webp) · [768](qa-research/save-768.webp) · [1440](qa-research/save-1440.webp)|
|`#/mine` · S · saved|One saved row remains after removing active pick. Load and Delete available.|Pass, long name wraps and controls remain usable.|pages.tsx:1392–1396|[390](qa-research/saved-390.webp) · [768](qa-research/saved-768.webp) · [1440](qa-research/saved-1440.webp)|
|`#/picks` · S · loaded|Load routes back to My Picks and restores the matchup.|Pass, verified event in selection panel.|pages.tsx:1395, main.tsx:273|[390](qa-research/loaded-390.webp) · [768](qa-research/loaded-768.webp) · [1440](qa-research/loaded-1440.webp)|
|`#/mine` · S · deleted|Delete saved row. Nothing saved yet appears, active selection remains.|Pass, active pick still opens checkout.|pages.tsx:1391–1395|[390](qa-research/deleted-390.webp) · [768](qa-research/deleted-768.webp) · [1440](qa-research/deleted-1440.webp)|
|`#/record` · D · record|Track Record shows Ethereum read in progress, with accuracy withheld.|Pass, same pending state.|pages.tsx:899–906,995|[390](qa-research/record-390.webp) · [768](qa-research/record-768.webp) · [1440](qa-research/record-1440.webp)|
|`#/record` · D · metrics|Expand Advanced metrics and sample sizes during read.|Pass, headings and pending values visible.|pages.tsx:1062|[390](qa-research/metrics-390.webp) · [768](qa-research/metrics-768.webp) · [1440](qa-research/metrics-1440.webp)|
|`#/record` · D · retry|Failed read with no accuracy. Retry returns to reading.|Pass, same error and restart.|pages.tsx:901–912|[390](qa-research/retry-390.webp) · [768](qa-research/retry-768.webp) · [1440](qa-research/retry-1440.webp)|
|`#/picks` · S · checkout|Preview checkout shows one event, 1 IMD, contract and paused-order notices.|Pass for content. Button moved below fold at 768 and 1440.|Low · games.tsx:825, redesign/checkout.css:12|[390](qa-research/checkout-390.webp) · [768](qa-research/checkout-768.webp) · [1440](qa-research/checkout-1440.webp)|
|`#/picks` · S · cta|Connect a wallet to pay available after scrolling where needed.|Pass after sheet scroll, see geometry.|Low · atomic.tsx:625|[390](qa-research/cta-390.webp) · [768](qa-research/cta-768.webp) · [1440](qa-research/cta-1440.webp)|
|`#/picks` · S · wallet|Open chooser. WalletConnect and wallet options visible.|Pass, stopped at chooser in all six walks.|wallet.tsx:249–259|[390](qa-research/wallet-390.webp) · [768](qa-research/wallet-768.webp) · [1440](qa-research/wallet-1440.webp)|
|Recovered · R · report|Recovered title, four NHL events, preliminary warning and first BEST PICK.|Pass, Florida Panthers at 56.0% with confidence, risk and odds.|recoveredpage.tsx:53–58,80–85|[390](qa-research/report-390.webp) · [768](qa-research/report-768.webp) · [1440](qa-research/report-1440.webp)|
|Recovered · R · filter|Open Complete Swarm analysis. 4 of 4 shown, four board rows, four chips, four match cards, zero filter selects.|Pass for availability. Selects require multiple values per dimension. No selection change possible on this record.|toppicksboard.tsx:198–218|[390](qa-research/filter-390.webp) · [768](qa-research/filter-768.webp) · [1440](qa-research/filter-1440.webp)|
|Recovered · R · expand|Expand all opens 32 match panels. Four other nested disclosures are outside the toggle.|Pass, same 32 of 36 details open.|reportdash.tsx:342,389–393|[390](qa-research/expand-390.webp) · [768](qa-research/expand-768.webp) · [1440](qa-research/expand-1440.webp)|
|Recovered · R · match|Click second chip, focus moves to ev-2. Collapse all leaves zero open match details.|Pass, same focus and counts. Close analysis before printing.|reportdash.tsx:341–342,394–400|[390](qa-research/match-390.webp) · [768](qa-research/match-768.webp) · [1440](qa-research/match-1440.webp)|
|Recovered · R · details|Recovery details opens. Download JSON and Original research file.|Pass, four JSON events, 38,627 bytes. Markdown matches source, 34,580 bytes. Both identical across looks.|recoveredpage.tsx:86–100|[390](qa-research/details-390.webp) · [768](qa-research/details-768.webp) · [1440](qa-research/details-1440.webp)|
|Recovered · R · compact|Download PDF creates four pages. Save PDF repeats identical bytes. Open PDF launches a tab.|Pass, same whitespace-normalized extracted text. 921,985 → 922,650 bytes. Tab rendering unverified.|reportdash.tsx:286–311|[390](qa-research/compact-390.webp) · [768](qa-research/compact-768.webp) · [1440](qa-research/compact-1440.webp)|
|Recovered · R · full|Full Research PDF yields 12 pages with Save and Open controls. No Share PDF on either export.|Pass, 3,703,178 bytes identical. Chromium lacks navigator.canShare. No native sharing tested.|recoveredpage.tsx:80–81, reportpdf.ts:403|[390](qa-research/full-390.webp) · [768](qa-research/full-768.webp) · [1440](qa-research/full-1440.webp)|
|Recovered · R · print|Browser print media retains readable pick on dark card. No dedicated Print button on this route.|Fail, white choice and key text on white card in all three previews.|High · redesign/report-print.css:11,98–99|[390](qa-research/print-390.webp) · [768](qa-research/print-768.webp) · [1440](qa-research/print-1440.webp)|

### Page renders

All four pairs use R and the 390 × 844 source session. Paper pages have their own fixed dimensions independent of viewport. The browser print text streams also differ in navigation and reading order. Text extraction alone misses the white-on-white defect.

|Path|Why included|
|---|---|
|[plain-390-page1.webp](qa-research/plain-390-page1.webp)|A4 browser print, backgrounds off, first forecast|
|[plain-390-page4.webp](qa-research/plain-390-page4.webp)|Same print, last forecast versus footer alone|
|[compact-390-page1.webp](qa-research/compact-390-page1.webp)|App Download PDF, readable first pick|
|[full-390-page1.webp](qa-research/full-390-page1.webp)|App Full Research PDF, opening page|

## Work and checks

Changed only this report for the comparison, the indexed WebPs for evidence and `artifacts/goal/batches/look-v3/items/qa-research/result.md` for handoff. All helpers, archives, logs, dependencies and downloads stayed in disposable `test/scratch/`. Commands below group repeated runs by purpose. Scratch helper names identify the local checks, not shipped programs.

|Command or check|Exit and result|
|---|---|
|Git revision and source inspection with `git rev-parse HEAD`, `git cat-file -t`, `git ls-tree`, `git ls-files`, `rg`, `grep`, `sed`, `nl`, `cat`|0 for source reads. Initial old archive and Git diff failed (fatal Git fetch, archive pipeline 1) because the object store was read-only. No-index source diff 1 means differences.|
|`bash test/scratch/build.sh` runs `git archive <ref> web \| tar -x -C test/scratch/<side>` using a scratch object directory and checkout objects as alternates|0 both. Subsequent commands from each extracted web directory.|
|`npm ci --no-audit --no-fund` · `npm run typecheck` · `npx vite build`|0 each on both. 254 packages per build, typecheck clean, production exports built with large chunk warning. No prebuild.|
|`TMPDIR="$PWD/../../tmp" node --test tests/*.test.mjs`|1 each. 601 tests, 549 pass and 52 fail each. Failure-name diff 0. No new failures.|
|`node ../probe.mjs` using provided Playwright and Chromium|Early probes 1 waiting for main during build and at incorrect web/dist. Body probe 0 exposed 404. Corrected to root dist, 0 with routes rendered.|
|`node ../walk.mjs 390` selection pilot and `node ../walk.mjs 390 report` · `bash matrix.sh` running `node ../walk.mjs <width>`|0 both pilots and all six final runs. Local GET-only preview, route checks, screenshots, downloads, focus and panel counts.|
|`node ../more.mjs` · `bash fold.sh` running `node ../fold.mjs <width>`|0 on both builds at all widths. Computed print colors, A4, retry and checkout bounds.|
|`pdfinfo` · Python PIL import · `npm install --no-audit --no-fund pdfjs-dist@4.10.38 @napi-rs/canvas` in scratch review|127 and 1 for missing utilities. npm 0. Initial PDF render 1 due to incompatible canvas clip API. `npm ls @napi-rs/canvas` 0 identified split versions. `npm install --no-audit --no-fund @napi-rs/canvas@0.1.100` 0.|
|`node review/pdf.mjs <files>` · `node review/page.mjs <page> <files>` · `node review/checkpdf.mjs`|0 after alignment. Added standard font data for export rendering. Examined print pagination and compared exports, page counts and text.|
|`node review/sheet.mjs` · `node review/pack.mjs` · `node review/last.mjs`|0. Contact sheets reviewed. Paired viewport captures and PDF page renders without downscaling.|
|`python3 -B test/scratch/write.py` · `node test/scratch/review/verify.mjs` · `git status --porcelain`|Writer 0. First verification 1 caught two 390 px controls replaced by page renders in scratch. Repeated both report runs and `node review/repair.mjs` (0), then verification and status 0. Matched names and locations, checked all evidence links, dimensions, scope and byte caps.|

## Shared failures

Same TAP names and reported locations on both revisions. Paths below are relative to `web/`. File-level failures use the runner's entry location. These include absent contract files, unresolved module imports and assertion failures. No changes attempted.

- `tests/checkout.test.mjs:1:1` — tests/checkout.test.mjs
- `tests/deployed.test.mjs:1:1` — tests/deployed.test.mjs
- `tests/engine.test.mjs:74:1` — report v3: validator rejects bad sums, intervals, invented prices, forced picks and unlabelled late reports
- `tests/reportdoc.test.mjs:1:1` — tests/reportdoc.test.mjs
- `tests/revision-v15-1.test.mjs:1:1` — tests/revision-v15-1.test.mjs
- `tests/scoreboard.test.mjs:1:1` — tests/scoreboard.test.mjs
- `tests/solana-funding.test.mjs:1:1` — tests/solana-funding.test.mjs
- `tests/v16.test.mjs:1:1` — tests/v16.test.mjs
- `tests/v161-reports.test.mjs:1:1` — tests/v161-reports.test.mjs
- `tests/v161.test.mjs:1:1` — tests/v161.test.mjs
- `tests/v162.test.mjs:1:1` — tests/v162.test.mjs
- `tests/v1621.test.mjs:1:1` — tests/v1621.test.mjs
- `tests/v1622.test.mjs:1:1` — tests/v1622.test.mjs
- `tests/v166.test.mjs:31:1` — V16.6: customers pay only IMD; the Checkout's token is a compile-time constant and Fren Pet appears nowhere in the payment path
- `tests/v168-revision.test.mjs:107:1` — 3e4e3469: the other leagues are published while the MLB read is pending; the MLB read is bounded
- `tests/v17.test.mjs:22:1` — V18.1 brief: three native research-report stages (two specialists, one reviewer), two named outputs, research.md not declared
- `tests/v17.test.mjs:37:1` — new brief carries the owner's template, the force-add fix, time reservation and progressive saving
- `tests/v171-revision.test.mjs:15:1` — dist/ is built from the V17 source: brief 6.0.0, report schema 5, #/recovered route, recovered files
- `tests/v18-bestbet.test.mjs:90:1` — 14-event report: every event judged once, bets ranked strongest first, NO BET last, winners not preferred
- `tests/v18-bestbet.test.mjs:153:1` — brief 7.3.0 (V19) asks for BEST PICK #1 across all markets, tiers, EV and honest agent reporting, within limits
- `tests/v18-bestbet.test.mjs:168:1` — dist/ is built from the V18 source
- `tests/v181-revision.test.mjs:77:1` — a740: draw no bet EV sums settlement returns; missing settlement withholds the bet
- `tests/v181-revision.test.mjs:97:1` — c185: every purchased fixture is accounted for; missing ones are NO BET with a partial-report warning
- `tests/v181-revision.test.mjs:144:1` — 6ac9: checkout submits two specialist stages and a reviewer stage for 1 and 14 events, within limits
- `tests/v182-revision.test.mjs:121:1` — d5a7: a market's own decline applies to that market only; an explicit event NO BET vetoes all
- `tests/v182-revision.test.mjs:153:1` — ea2a (V19): a negative-value outcome is still BEST PICK #1, with the negative value stated, never NO BET
- `tests/v19-picks.test.mjs:46:1` — every delivered event gets BEST PICK #1 and supported alternatives from other markets; never NO BET
- `tests/v19-picks.test.mjs:83:1` — the web report and the PDF show the same picks, probabilities, odds, confidence and reasons; no NO BET anywhere
- `tests/v191-revision.test.mjs:45:1` — 753666: two Totals at the same line with different units are different markets (lookup, dedup and alternatives)
- `tests/v191-revision.test.mjs:58:1` — b91bf1: a bare Probability binds to the declared selection; the prompt's own table format parses; JSON outline names breakEven and ev
- `tests/v191-revision.test.mjs:70:1` — c97...: a partial delivery is a delivery status in both formats, never NO BET
- `tests/v191-revision.test.mjs:81:1` — b5ad95: a push market without its split keeps its recorded odds, with value withheld and out of value ranking
- `tests/v191-revision.test.mjs:88:1` — 2cbea6: the Swarm's own reasons are separate from the ranking calculation; a market-bound reason reaches its alternative
- `tests/v192-revision.test.mjs:42:1` — cd6c08: the Markdown Why survives the structured projection; a structured outcome why wins; nested reasons reach the recovered Under 6.5
- `tests/v192-revision.test.mjs:69:1` — b2db01: the brief states the settled-market sum rule with a valid draw-no-bet example that validates
- `tests/v192-revision.test.mjs:83:1` — 0c01b0: the recovered page opens with a short title and status; phone filters use short labels
- `tests/v192-revision.test.mjs:126:1` — b90db2: the forecast-only event caution makes no superlative claim; ranks stay distinct
- `tests/v192-revision.test.mjs:137:1` — 31c575: markets are counted by exact identity (two Totals with distinct ids are two markets)
- `tests/v193-revision.test.mjs:74:1` — PDF parity: every block of every event's delivered analysis is drawn, in order, and shown online
- `tests/v193-revision.test.mjs:111:1` — 14-event orders fit the 6,999-character cap in English and Hindi, with every instruction kept
- `tests/v193-revision.test.mjs:132:1` — payment, wallet, checkout, pricing and Swarm integration files are unchanged from V19.2
- `tests/v194-revision.test.mjs:62:1` — F f9dd823d: Download PDF shares the title row and BEST PICK #1 precedes the board summary and filters
- `tests/v194-revision.test.mjs:69:1` — F 6b6c35b9: PDF analysis headings are drawn in INK; the sport colour is a marker
- `tests/v194-revision.test.mjs:85:1` — F 272085db: 14 long-named events fit 6,999 in English and Hindi with the follow-up, repeat-order line and max-length questions
- `tests/v194-revision.test.mjs:126:1` — F bb2957e7: structured coverage entries (excluded with reason and source) appear online and in the PDF
- `tests/v194-revision.test.mjs:147:1` — F 16f4a96a: a legacy NO BET verdict is shown as Forecast only with its reason, online and in the PDF
- `tests/v195-revision.test.mjs:65:1` — F f2949a2c: 14 same-league long-named events fit 6,999 with the full follow-up in English and Hindi, first and repeat orders
- `tests/v195-revision.test.mjs:95:1` — F 1ea43ba8: a partial paid report keeps the count in the header and the missing list collapsed, before nothing but the title row
- `tests/v195-revision.test.mjs:108:1` — F 8b905183: BTTS Yes never takes the Swarm's counter-evidence for BTTS No; the evidence stays in the event analysis
- `tests/v195-revision.test.mjs:133:1` — F 73ddc0d9: a legacy Tier note shows Forecast only online and in the PDF, with the Swarm's reason
- `tests/v195-revision.test.mjs:140:1` — F 9e6b7ecd: the primary forecast uses the newest quote of each bookmaker, the same price as BEST PICK #1, online, in the PDF and the combination
- `tests/v195-revision.test.mjs:177:1` — F 9073befd: the confidence chips count the events the filter controls; the empty state says 'other'
