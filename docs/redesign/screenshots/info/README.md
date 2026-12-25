**Information and status screenshots — look-v3**

Upload-size repair: all 56 captures remain at original dimensions, now stored as 55 **lossless WebP** files and one lossless PNG. No resizing, cropping or quantization. The English enlarged-text image is 390×16670 and exceeds WebP’s maximum height. All decoded RGBA buffers were compared byte-for-byte with the original PNGs. Image bytes fall from 14,595,058 to 6,585,193. `evidence.json` retains original capture hashes, delivered file hashes and decoded RGBA hashes; JSON whitespace was compacted without removing measurements. The original browser run remains the source of visual claims; no browser measurements were rerun for this packaging repair. The older PNG audit in the command history is superseded by the final lossless audit.

56 losslessly encoded Chromium production-build captures replace the former “no browser evidence” status. Base: `c7f8eb93ba6a5561b787c2ac3f876039e353f4cf`. All redesign partials and original application markup are present. Review notes: [info surface](../../surfaces/info.md).

Measured in Chromium 161.0.8219.4 against the actual production `dist/` and complete redesign layer, loaded through the unmodified `web/src/redesign/index.ts`:

- 56 pixel-identical browser captures (55 lossless WebP, one PNG) at 390×844, 768×1024 and 1440×1000 CSS px, device scale 1. Full-document captures start at scroll 0; the three focus captures are viewport images. No shell substitution, pixel alteration or event/customer/price fabrication.
- Every main-content link/action in the How/Safe document is at least 44×44 px at all three widths, including EN/FR/HI/TH. Gate action is also 44 px tall. All document `scrollWidth` measurements equal viewport width for these pages.
- Computed foreground/solid-background WCAG contrast is at least 8.42:1 for sampled information/gate text and labels; the primary button is 11.73:1. These are browser-computed solid-color measurements, not a pixel audit of photography/gradients on other surfaces.
- Axe WCAG A/AA reports zero violations in How's main at every width, but leaves 52 color-contrast nodes incomplete per width. The computed-color measurements and screenshots supplement that incomplete automation; this is not a claim of complete accessibility certification.
- Keyboard Tab/Shift+Tab checks show a 2 px white outline on tutorial/gate primary actions and a 2 px mint outline on the NCPG link, all with 2 px offset. No wallet action or external install link was activated.
- At 390 px, actual `prefers-reduced-motion: reduce` gives zero active animations on How and the gate. EN/HI/TH also fit after root text size is enlarged to 200%; these captures explicitly are not native browser zoom. No new animation was added.
- 28 browser assertions/check records complete with zero page errors: tutorial structure/targets/contrast, scoped axe audit, keyboard focus, empty-picks navigation, request radio disclosure, Retry behavior, and the named recovered archive.

The browser JSON includes per-screenshot route, viewport, data source, controls, computed text colors, overflow and motion observations. Shared-page image/gradient contrast values in that raw JSON are diagnostic only and were not asserted as conformance.

**Routes and data sources**

`GATE` in the table is exactly `#/r/0x2e341e897474621ea0d35169e4af117a7795c1d37765cc3d55ab5d3968d50c77/26530964`. The same literal route is stored on each gate entry in [evidence.json](evidence.json). Public log provenance and archive-replay details are in [sources.json](sources.json). Language is visible in filenames (`fr`, `hi`, `th`) and recorded per entry. `text200` means root text size 200%, with reduced motion; `reduced-motion` means the actual reduce media query; `focus` means keyboard focus in a viewport capture. All other captures are full-document images taken at scroll 0. The viewport is the browser window, not the full document's image height.

| Code | Data source |
| --- | --- |
| T | Genuine disconnected tutorial/document, including the Safe alias; translations selected with the existing EN/FR/HI/TH control. Original copy and seven actual steps. |
| G | Genuine disconnected private-report gate. Real Requested log at Ethereum block 26530964; request and provenance below. No wallet connected and no private report read. |
| P | Genuine empty selection in fresh browser storage. No event or pick inserted. |
| Q | Genuine blank research-request form and empty draft. No values entered and no form submitted. |
| M | Genuine disconnected My Research dashboard and empty saved selections. No customer records inserted. |
| RL | Actual record-history pending state. Browser holds external requests without supplying a response body. |
| RF | Actual record failure handler after the browser reports internetdisconnected for external requests. No RPC response, total or accuracy invented. |
| SL | Actual NHL Loading more schedules state with external feeds held pending. Partial schedule publication removes the initial skeleton before capture; no skeleton is fabricated. |
| SF | Actual NHL Schedule unavailable handler after external transport disconnect. Original photograph and marks retained. |

| Screenshot path | Route | Viewport, CSS px | Source |
| --- | --- | --- | --- |
| `docs/redesign/screenshots/info/how-390.webp` | `#/how` | 390 × 844 | T |
| `docs/redesign/screenshots/info/how-focus-390.webp` | `#/how` | 390 × 844 | T |
| `docs/redesign/screenshots/info/how-fr-390.webp` | `#/how` | 390 × 844 | T |
| `docs/redesign/screenshots/info/how-hi-390.webp` | `#/how` | 390 × 844 | T |
| `docs/redesign/screenshots/info/how-th-390.webp` | `#/how` | 390 × 844 | T |
| `docs/redesign/screenshots/info/safe-390.webp` | `#/safe` | 390 × 844 | T |
| `docs/redesign/screenshots/info/safe-focus-390.webp` | `#/safe` | 390 × 844 | T |
| `docs/redesign/screenshots/info/private-gate-390.webp` | `GATE` | 390 × 844 | G |
| `docs/redesign/screenshots/info/private-gate-focus-390.webp` | `GATE` | 390 × 844 | G |
| `docs/redesign/screenshots/info/private-gate-hi-390.webp` | `GATE` | 390 × 844 | G |
| `docs/redesign/screenshots/info/private-gate-th-390.webp` | `GATE` | 390 × 844 | G |
| `docs/redesign/screenshots/info/picks-empty-390.webp` | `#/picks` | 390 × 844 | P |
| `docs/redesign/screenshots/info/request-empty-390.webp` | `#/request` | 390 × 844 | Q |
| `docs/redesign/screenshots/info/mine-disconnected-390.webp` | `#/mine` | 390 × 844 | M |
| `docs/redesign/screenshots/info/record-loading-390.webp` | `#/record` | 390 × 844 | RL |
| `docs/redesign/screenshots/info/record-unavailable-390.webp` | `#/record` | 390 × 844 | RF |
| `docs/redesign/screenshots/info/nhl-loading-390.webp` | `#/sports/NHL` | 390 × 844 | SL |
| `docs/redesign/screenshots/info/nhl-unavailable-390.webp` | `#/sports/NHL` | 390 × 844 | SF |
| `docs/redesign/screenshots/info/how-768.webp` | `#/how` | 768 × 1024 | T |
| `docs/redesign/screenshots/info/how-fr-768.webp` | `#/how` | 768 × 1024 | T |
| `docs/redesign/screenshots/info/how-hi-768.webp` | `#/how` | 768 × 1024 | T |
| `docs/redesign/screenshots/info/how-th-768.webp` | `#/how` | 768 × 1024 | T |
| `docs/redesign/screenshots/info/safe-768.webp` | `#/safe` | 768 × 1024 | T |
| `docs/redesign/screenshots/info/private-gate-768.webp` | `GATE` | 768 × 1024 | G |
| `docs/redesign/screenshots/info/private-gate-hi-768.webp` | `GATE` | 768 × 1024 | G |
| `docs/redesign/screenshots/info/private-gate-th-768.webp` | `GATE` | 768 × 1024 | G |
| `docs/redesign/screenshots/info/picks-empty-768.webp` | `#/picks` | 768 × 1024 | P |
| `docs/redesign/screenshots/info/request-empty-768.webp` | `#/request` | 768 × 1024 | Q |
| `docs/redesign/screenshots/info/mine-disconnected-768.webp` | `#/mine` | 768 × 1024 | M |
| `docs/redesign/screenshots/info/record-loading-768.webp` | `#/record` | 768 × 1024 | RL |
| `docs/redesign/screenshots/info/record-unavailable-768.webp` | `#/record` | 768 × 1024 | RF |
| `docs/redesign/screenshots/info/nhl-loading-768.webp` | `#/sports/NHL` | 768 × 1024 | SL |
| `docs/redesign/screenshots/info/nhl-unavailable-768.webp` | `#/sports/NHL` | 768 × 1024 | SF |
| `docs/redesign/screenshots/info/how-1440.webp` | `#/how` | 1440 × 1000 | T |
| `docs/redesign/screenshots/info/how-fr-1440.webp` | `#/how` | 1440 × 1000 | T |
| `docs/redesign/screenshots/info/how-hi-1440.webp` | `#/how` | 1440 × 1000 | T |
| `docs/redesign/screenshots/info/how-th-1440.webp` | `#/how` | 1440 × 1000 | T |
| `docs/redesign/screenshots/info/safe-1440.webp` | `#/safe` | 1440 × 1000 | T |
| `docs/redesign/screenshots/info/private-gate-1440.webp` | `GATE` | 1440 × 1000 | G |
| `docs/redesign/screenshots/info/private-gate-hi-1440.webp` | `GATE` | 1440 × 1000 | G |
| `docs/redesign/screenshots/info/private-gate-th-1440.webp` | `GATE` | 1440 × 1000 | G |
| `docs/redesign/screenshots/info/picks-empty-1440.webp` | `#/picks` | 1440 × 1000 | P |
| `docs/redesign/screenshots/info/request-empty-1440.webp` | `#/request` | 1440 × 1000 | Q |
| `docs/redesign/screenshots/info/mine-disconnected-1440.webp` | `#/mine` | 1440 × 1000 | M |
| `docs/redesign/screenshots/info/record-loading-1440.webp` | `#/record` | 1440 × 1000 | RL |
| `docs/redesign/screenshots/info/record-unavailable-1440.webp` | `#/record` | 1440 × 1000 | RF |
| `docs/redesign/screenshots/info/nhl-loading-1440.webp` | `#/sports/NHL` | 1440 × 1000 | SL |
| `docs/redesign/screenshots/info/nhl-unavailable-1440.webp` | `#/sports/NHL` | 1440 × 1000 | SF |
| `docs/redesign/screenshots/info/how-reduced-motion-390.webp` | `#/how` | 390 × 844 | T |
| `docs/redesign/screenshots/info/how-en-text200-390.png` | `#/how` | 390 × 844 | T |
| `docs/redesign/screenshots/info/how-hi-text200-390.webp` | `#/how` | 390 × 844 | T |
| `docs/redesign/screenshots/info/how-th-text200-390.webp` | `#/how` | 390 × 844 | T |
| `docs/redesign/screenshots/info/private-gate-reduced-motion-390.webp` | `GATE` | 390 × 844 | G |
| `docs/redesign/screenshots/info/private-gate-en-text200-390.webp` | `GATE` | 390 × 844 | G |
| `docs/redesign/screenshots/info/private-gate-hi-text200-390.webp` | `GATE` | 390 × 844 | G |
| `docs/redesign/screenshots/info/private-gate-th-text200-390.webp` | `GATE` | 390 × 844 | G |


**Checks and remaining findings**

| Severity | Open finding | File and line | Evidence / disposition |
| --- | --- | --- | --- |
| P2 | Track Record error icon obscures the first character | `web/src/redesign/info.css:155`; `web/src/redesign/record.css:62` | The unchanged generic icon occupies x=35–49 while the first glyph starts x=39; measured overlap is 10 px horizontally and 13.4 px vertically at 390 px. Also visible at 768/1440. Record's 20 px left padding overrides the icon gutter. Frozen shared selectors; deferred to coordinated record/status ownership. |
| P2 | Sports delivery-help tooltip has a 24×24 px target | `web/src/styles.css:837` | Measured on NHL at all three widths; below this goal's 44 px target. Sports/legacy styles are outside scope. |
| P1, pre-existing | 52 baseline regression failures | Exact test file/line in the failure table and `regressions.json` | 549 pass / 52 fail before and after; same 52 names and locations, zero new or resolved failures. Missing contract files, Node TS imports and historical assertions remain out of scope. |
| P2, pre-existing | Main bundle exceeds Vite's 500 kB warning threshold | `web/src/main.tsx:1` (entry/import graph) | Both builds warn; main JS is reported as 2,246.66 kB / 829.95 kB gzip. No JS source changed. Real production/network performance remains untested. |

Untested: connected/wrong-wallet/private ownership-check states, authenticated customer history, live event selection, research submission, checkout interaction/transactions, native browser zoom, printed/PDF appearance, other browsers, physical devices and public-site performance. No wallet was connected, no signature requested, no request submitted and no payment made. No synthetic customer, event, price, API response or completed empty performance record was created. The bundled archive is replay evidence only.

Loading/failure evidence uses real application handlers with browser-held requests followed by `internetdisconnected`; it does not claim that public services are globally offline. The initial unforced NHL observation was the browser's own unavailable state.

The isolated local preview URL used was `http://127.0.0.1:4173/#/how` (also `#/safe` and the routes in the manifest). Server and browser ran within the same command/runtime. A server in a separate command was not reachable from the browser (`ERR_CONNECTION_REFUSED`), so these are local capture URLs, not a hosted public preview. Preview servers were closed after capture. Reopen with `cd web && npx --no-install vite preview --host 127.0.0.1 --port 4173 --strictPort` after building. Nothing was merged or deployed.

Raw measurements: [evidence.json](evidence.json), [supplement.json](supplement.json). Exact baseline failures: [regressions.json](regressions.json). Check/install/inspection history: [commands.md](commands.md). No screenshot is a fabricated shell or a newly generated photograph.
