**Info surface — final browser review, look-v3**

Input: `c7f8eb93ba6a5561b787c2ac3f876039e353f4cf`. Application edit: seven added lines in `web/src/redesign/info.css`, fixing the six undersized inline links in the information document. The existing design was retained wherever browser review found no defect.

| Page/state reviewed at 390, 768 and 1440 px | Found and changed |
| --- | --- |
| `#/how`: seven disconnected tutorial steps; payment tiers; disclosures; limitations; responsible-play sections | Reading order, numbered rail, wrapping and current action remain intact. Six disclosure/help/credit links measured only 17–20 px tall before the fix. Added one screen-only selector for non-button links, giving each a 44 px minimum width/height with block padding and wrapping. No other layout restyled. |
| `#/safe` | Existing alias resolves to the same How document; it is not a separate component. Same six targets fixed. The help links keep their destinations and keyboard order. |
| How document in French, Hindi and Thai | Actual language selector used; long section labels and tutorial statuses wrap at every width. Hindi/Thai headings use normal tracking and 1.4 line height. Browser font inspection confirms the bundled Noto Devanagari/Thai faces. No new typography change needed. |
| Disconnected `#/r/…/26530964` gate; EN/HI/TH | Heading, action and full privacy disclosure fit every width. Connect action is 44 px tall, focused but never activated. No report content appears. Existing gate rules left intact. |
| `#/picks`: empty selection | Genuine empty card and Browse sports action reviewed; action navigates to Sports. Desktop's original empty selection panel remains. No CSS change permitted or made here. |
| `#/request`: blank form and empty request | Genuine empty draft reviewed. Existing market radio labels are 44 px tall even though radio circles are 18 px; disclosure toggles work without submitting. Async loading/transport-error states do not occur for this blank local form; no artificial form error introduced. No CSS change. |
| `#/mine`: disconnected prompt and empty saved selections | Genuine wallet prompt, empty saved list, privacy copy and notification state reviewed. Connected customer loading/error/history requires a wallet and was not exercised. No CSS change. |
| `#/record`: pending Ethereum read and failed read | Real pending and error handlers captured using held/disconnected transport. No accuracy or false zero rendered. Retry re-enters loading. Existing error icon overlaps the first letter; documented below, left untouched under the shared-rule freeze. A completed empty history/chart was not fabricated. |
| `#/sports/NHL`: pending and unavailable schedule | Real Loading more schedules and Schedule unavailable states captured; controls and Retry remain usable. Browser also observed this unavailable state without interception during the initial review; that observation does not establish provider-wide downtime. The 24 px delivery-help tooltip misses the goal's 44 px target. No CSS change on this page. |
| Bundled recovered report, supplemental 390 px regression | Original archive opens with Preliminary, unverified status; Recovery details opens. Source is named below. No new report styling claim, PDF export or report content change. |

**Selector boundary**

Only `#root main[data-page="how"] a:not(.btn)` was added, at `web/src/redesign/info.css:32`. Both requested information URLs resolve to that existing attribute. The rule stays inside `@media screen`; no print rule changed.

Selectors intentionally left alone:

- `main[data-page="how"]` document grids, section headings, `.dots`, `.tier-table`, `.sec-head`, `.tut`, `.tut-step`, `.pip`, `.done`, `.now` and script-specific `:lang()` rules: browser evidence showed readable wrapping and intact tutorial structure, so no restyle was justified.
- `main[data-page="research"] > .card.gate` and its heading, paragraphs, disclosure, button and language selectors: all reviewed disconnected cases fit and passed target/contrast/focus checks.
- `:where(#root main, #root .games, #root .slip) > .note…`, their `.ok/.warn/.err` variants and pseudo-elements, and exclusions for `.mlb-board`/`.recovered-status`: frozen because they reach other surfaces under review.
- `:where(#root) .load-fail…`, `:where(#root main) .card.empty…`, `.skeleton`, `.game.skeleton`, direct-main `[role="status"]` paragraphs, and both motion/keyframe blocks: frozen for the same reason. From the Notices comment through EOF, source is byte-identical to the supplied trunk. This includes the record icon collision; no compensating rule was added.
- Headers, footer, photos, logos, checkout, sports cards, request controls, report views and all other partials: outside this item's edits. Components, copy, props, handlers, routes, data, dependencies and configuration remain unchanged.

**Browser evidence**

Measured in Chromium 161.0.8219.4 against the actual production `dist/` and complete redesign layer, loaded through the unmodified `web/src/redesign/index.ts`:

- 56 pixel-identical browser captures (55 lossless WebP, one PNG) at 390×844, 768×1024 and 1440×1000 CSS px, device scale 1. Full-document captures start at scroll 0; the three focus captures are viewport images. No shell substitution, pixel alteration or event/customer/price fabrication.
- Every main-content link/action in the How/Safe document is at least 44×44 px at all three widths, including EN/FR/HI/TH. Gate action is also 44 px tall. All document `scrollWidth` measurements equal viewport width for these pages.
- Computed foreground/solid-background WCAG contrast is at least 8.42:1 for sampled information/gate text and labels; the primary button is 11.73:1. These are browser-computed solid-color measurements, not a pixel audit of photography/gradients on other surfaces.
- Axe WCAG A/AA reports zero violations in How's main at every width, but leaves 52 color-contrast nodes incomplete per width. The computed-color measurements and screenshots supplement that incomplete automation; this is not a claim of complete accessibility certification.
- Keyboard Tab/Shift+Tab checks show a 2 px white outline on tutorial/gate primary actions and a 2 px mint outline on the NCPG link, all with 2 px offset. No wallet action or external install link was activated.
- At 390 px, actual `prefers-reduced-motion: reduce` gives zero active animations on How and the gate. EN/HI/TH also fit after root text size is enlarged to 200%; these captures explicitly are not native browser zoom. No new animation was added.
- 28 browser assertions/check records complete with zero page errors: tutorial structure/targets/contrast, scoped axe audit, keyboard focus, empty-picks navigation, request radio disclosure, Retry behavior, and the named recovered archive.

The browser JSON includes per-screenshot route, viewport, data source, controls, computed text colors, overflow and motion observations. Shared-page image/gradient contrast values in that raw JSON are diagnostic only and were not asserted as conformance.

| Command / workflow | Before | After / outcome |
| --- | --- | --- |
| `npm ci --prefix web --cache test/scratch/info/npm-cache` | exit 0 | 254 packages installed; lockfile/source unchanged. Existing audit summary: 5 moderate, 6 high, 1 critical. No dependency update applied. |
| `npm run typecheck --prefix web` | exit 0 | exit 0 |
| From `web/`: `npx --no-install vite build` | exit 0 | exit 0; complete layer built; existing large-chunk warning retained. |
| From `web/`: `TMPDIR=<checkout>/test/scratch/info/tmp node --test tests/*.test.mjs` | exit 1; 549/52 of 601 | exit 1; 549/52 of 601. New failing tests: **none**. |
| `node test/scratch/info/compare.mjs` | n/a | exit 0; exact failure name/location/error comparison and byte-identical shared-rule suffix. |
| Playwright production evidence harness | n/a | final exit 0; 56 screenshots, 28 check records, zero page errors. Earlier harness assumptions corrected; see command ledger. |
| Supplemental browser geometry/font harness | n/a | exit 0; real Noto glyph faces, 44 px request radio labels, measured record icon collision. |
| `git diff --check` | n/a | exit 0 |

Source CSS grows 14,283 → 14,645 bytes (+362). Vite reports emitted CSS 285.30 → 285.47 kB; gzip 55.66 → 55.68 kB. The final compressed CSS transfer measured locally is 55,684 bytes. These measurements concern local assets, not production loading speed. Browser-only Playwright/axe downloads, caches, Vite output and disposable harnesses stay in ignored scratch/dependency/output paths and are not submitted.

**Data provenance and screenshots**

The gate uses the real request `0x2e341e897474621ea0d35169e4af117a7795c1d37765cc3d55ab5d3968d50c77` from block 26530964. Tenderly and MEV Blocker returned the same Requested event and transaction; no address, request id or block was invented. [Public source record](../screenshots/info/sources.json). The recovered-report regression replays only `web/public/recovered/2ca87b37-1f36-4fad-a9c5-abc236b42cdf/`, recovered 2026-12-02 for NHL events on 2026-12-04; its original Preliminary, unverified status remains visible.

Every screenshot's path, route, viewport and data source is listed in the [screenshot README](../screenshots/info/README.md), with the literal data in [evidence.json](../screenshots/info/evidence.json). [Command ledger](../screenshots/info/commands.md) and [all 52 baseline failures](../screenshots/info/regressions.json).

**Open findings**

| Severity | Open finding | File and line | Evidence / disposition |
| --- | --- | --- | --- |
| P2 | Track Record error icon obscures the first character | `web/src/redesign/info.css:155`; `web/src/redesign/record.css:62` | The unchanged generic icon occupies x=35–49 while the first glyph starts x=39; measured overlap is 10 px horizontally and 13.4 px vertically at 390 px. Also visible at 768/1440. Record's 20 px left padding overrides the icon gutter. Frozen shared selectors; deferred to coordinated record/status ownership. |
| P2 | Sports delivery-help tooltip has a 24×24 px target | `web/src/styles.css:837` | Measured on NHL at all three widths; below this goal's 44 px target. Sports/legacy styles are outside scope. |
| P1, pre-existing | 52 baseline regression failures | Exact test file/line in the failure table and `regressions.json` | 549 pass / 52 fail before and after; same 52 names and locations, zero new or resolved failures. Missing contract files, Node TS imports and historical assertions remain out of scope. |
| P2, pre-existing | Main bundle exceeds Vite's 500 kB warning threshold | `web/src/main.tsx:1` (entry/import graph) | Both builds warn; main JS is reported as 2,246.66 kB / 829.95 kB gzip. No JS source changed. Real production/network performance remains untested. |

Untested: connected/wrong-wallet/private ownership-check states, authenticated customer history, live event selection, research submission, checkout interaction/transactions, native browser zoom, printed/PDF appearance, other browsers, physical devices and public-site performance. No wallet was connected, no signature requested, no request submitted and no payment made. No synthetic customer, event, price, API response or completed empty performance record was created. The bundled archive is replay evidence only.

Loading/failure evidence uses real application handlers with browser-held requests followed by `internetdisconnected`; it does not claim that public services are globally offline. The initial unforced NHL observation was the browser's own unavailable state.

The isolated local preview URL used was `http://127.0.0.1:4173/#/how` (also `#/safe` and the routes in the manifest). Server and browser ran within the same command/runtime. A server in a separate command was not reachable from the browser (`ERR_CONNECTION_REFUSED`), so these are local capture URLs, not a hosted public preview. Preview servers were closed after capture. Reopen with `cd web && npx --no-install vite preview --host 127.0.0.1 --port 4173 --strictPort` after building. Nothing was merged or deployed.

The supplied checkout's Git metadata is read-only: ordinary `git switch -c look-v3-info` exits 128. A separate `look-v3-info` review branch was initialized in disposable scratch Git metadata; source changes remain in the assigned working tree for the contributor network to collect. Base commit above identifies the reviewed starting point. No remote branch, merge or deployment is claimed.

**Evidence packaging repair**

All 56 original browser captures remain available via the updated screenshot manifest: 55 lossless WebP files and one PNG. Original dimensions and every decoded RGBA byte match. Only delivery encoding and JSON whitespace changed; all browser measurements, checks, sources, open findings and limitations remain. The stylesheet was unchanged in this repair. Image bytes: 14,595,058 → 6,585,193. Original/delivered file hashes and RGBA hashes are recorded per image in `evidence.json`; see `commands.md` for the final audit and corrected scratch experiments.
