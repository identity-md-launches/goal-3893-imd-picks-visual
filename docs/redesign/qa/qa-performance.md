# QA: loading speed of the merged look

Trunk `c7f8eb93` ("new") against the original look `716b41ba` ("original"), measured 25 December 2026. No source was changed. This item adds a report and its evidence only.

## Result

- **Phones: first and largest paint are about the same, with one slower case.** Median first paint moves +60 ms on Home, +384 ms on NHL and +24 ms on the report. The JavaScript bundle (829 KB gzip, unchanged) sets the pace on every route.
- **Phone Home is 245 KB heavier (+18%).** Phone NHL is 19 KB heavier and the report 41 KB heavier. Desktop Home is 148 KB heavier, desktop NHL 70 KB *lighter*.
- **Two layout shifts need attention.** The recovered report shifts 0.56 on phone and 0.34 on desktop. It was already 0.49 and 0.33. Desktop Home rises from 0.007 to 0.036, still below the 0.1 "good" limit.
- **Phone NHL shift improved** from 0.118 to 0.005.
- **The biggest saving is not from the redesign.** Up to 494 KB of Japanese, Hindi, Thai and Cyrillic fonts load for English visitors just to draw the language menu. One CSS rule removes them.

## Method

- **Builds:** same lockfile, `npx vite build` for both. The original came from `git archive`.
- **Browser:** headless Chromium 143.0.7499.4 driven by Playwright 1.57. Lighthouse was not run. Timings come from the browser's own paint, layout-shift and long-task entries.
- **Server:** local static server, gzip level 9 for text, HTTP/1.1. Production may use Brotli and HTTP/2 or 3, so absolute figures will differ. The comparison is like for like.
- **Phone profile:** 390×844, DPR 3, 150 ms added latency, 1.6 Mbit/s down, 750 kbit/s up, CPU slowed 4×.
- **Desktop profile:** 1440×900, DPR 1, 40 ms, 10 Mbit/s each way, no CPU slowdown.
- **Timing runs:** 5 cold loads per cell, each in a new browser, one at a time, build order alternated. The tables give median [lowest–highest].
- **Byte runs:** unthrottled cold load, everything requested in the first 3.5 s, response headers included.
- **Layout shift** uses the standard session window. **Blocking time** is the part of each long task over 50 ms after first paint, up to the end of the observation (4 s after load on phone, 3 s on desktop). It is not cut off at time-to-interactive, so it is not a Lighthouse score.
- **Data:** outside hosts were blocked and local `/api/` answered 503, so Home and NHL show the app's real "could not load" states. The report is the bundled file in `web/public/recovered/`. No wallet was connected. With live schedules, Home and NHL would load more and may shift differently: **untested**.

## Both builds, every figure

### Emitted files

| Type | Original raw | New raw | Change | Original gzip | New gzip | Change |
|---|---:|---:|---:|---:|---:|---:|
| CSS (1 file) | 132,780 | 285,337 | **+152,557** | 27,097 | 55,315 | **+28,218** |
| JS (9 files, OCR engine excluded) | 3,692,880 | 3,693,105 | +225 | 1,138,170 | 1,138,255 | +85 |
| Fonts (7 → 8 WOFF2) | 948,348 | 983,276 | **+34,928** | 948,449 | 983,410 | +34,961 |
| Images (28 files) | 1,421,548 | 2,161,138 | **+739,590** | 1,418,779 | 2,158,850 | +740,071 |
| OCR engine and language data | 6,849,357 | 6,849,357 | 0 | 4,401,801 | 4,401,801 | 0 |

WOFF2 and WebP are already compressed, so gzip does not help them.

### First load, transferred bytes

API calls are left out: 194 on Home and NHL, 0 on the report, the same in both builds.

| Route | Width | Original total | New total | Change | CSS | Fonts (files) | Photos (files) |
|---|---:|---:|---:|---:|---|---|---|
| Home `#/` | 390 | 1,347,194 | 1,592,346 | **+245,152** | 27,299 → 55,517 | 70,904 (2) → 106,012 (3) | 418,647 (12) → 600,391 (10) |
| Home | 768 | 1,995,648 | 2,234,939 | **+239,291** | same | 564,514 (6) → 599,622 (7) | 573,491 (13) → 749,374 (12) |
| Home | 1440 | 1,995,648 | 2,144,005 | **+148,357** | same | 564,514 (6) → 599,622 (7) | 573,491 (13) → 658,440 (11) |
| NHL `#/sports/NHL` | 390 | 1,355,143 | 1,373,802 | +18,659 | same | 397,109 (3) → 409,749 (3) | 100,391 (1) → 78,110 (1) |
| NHL | 768 | 1,634,562 | 1,564,554 | **−70,008** | same | 564,514 (6) → 577,154 (6) | 212,405 (1) → 101,457 (1) |
| NHL | 1440 | 1,634,562 | 1,564,554 | **−70,008** | same | 564,514 (6) → 577,154 (6) | 212,405 (1) → 101,457 (1) |
| Report `#/recovered/2ca87b37…` | 390 | 941,548 | 982,488 | +40,940 | same | 70,904 (2) → 83,544 (2) | none |
| Report | 768 | 1,435,158 | 1,476,098 | +40,940 | same | 564,514 (6) → 577,154 (6) | none |
| Report | 1440 | 1,435,158 | 1,476,098 | +40,940 | same | 564,514 (6) → 577,154 (6) | none |

The main script is 829,163 → 829,248 bytes everywhere. The remainder is the page itself, `imd-runtime.json` and, on the report, its manifest and `research.md`. Every file requested is listed in [measurements.json](qa-performance/measurements.json).

### Timing, phone profile (ms; shift has no unit)

| Route | Build | First paint | Largest paint | Layout shift | Blocking time |
|---|---|---:|---:|---:|---:|
| Home | original | 6,596 [6,428–6,840] | 6,848 [6,624–7,088] | 0.0024 | 178 [134–187] |
| Home | new | 6,656 [6,568–6,832] | 6,836 [6,740–7,052] | 0.0062 | 220 [166–246] |
| NHL | original | 6,068 [5,960–6,108] | 6,844 [6,756–7,004] | **0.1178** | 198 [144–478] |
| NHL | new | **6,452** [6,416–6,740] | 6,652 [6,548–6,880] | **0.0054** | 355 [164–401] |
| Report | original | 6,128 [5,876–6,260] | 7,540 [7,064–7,616] | 0.4918 | 743 [583–852] |
| Report | new | 6,152 [6,008–6,340] | 6,152 [6,008–6,340] ¹ | **0.5619** | 738 [620–832] |

### Timing, desktop profile

| Route | Build | First paint | Largest paint | Layout shift | Blocking time |
|---|---|---:|---:|---:|---:|
| Home | original | 1,600 [1,396–1,628] | 1,660 [1,588–1,716] | 0.0069 | 19 [0–50] |
| Home | new | 1,576 [1,552–1,652] | 1,604 [1,576–1,772] | **0.0356** | 0 |
| NHL | original | 1,448 [1,424–1,540] | 1,612 [1,560–1,772] | 0.0074 | 0 [0–71] |
| NHL | new | 1,428 [1,384–1,508] | 1,472 [1,388–1,512] | 0.0086 | 0 |
| Report | original | 1,336 [1,256–1,456] | 1,640 [1,552–1,952] | 0.3317 | 84 [61–240] |
| Report | new | 1,316 [1,244–1,480] | 1,316 [1,244–1,480] ¹ | 0.3429 | 69 [50–112] |

¹ **Not a real gain.** The largest element counted is now the footer's fine print, seen under "Loading recovered research…". When the footer was held below the screen in a trial, largest paint went to report text at 7,588 ms (phone) and 1,588 ms (desktop), in line with the original.

The NHL blocking-time ranges overlap, so that rise is not proven. The NHL first-paint ranges do not overlap, so that one is real.

## Three largest regressions

1. **Sport photographs, `web/public/img/`: +872,818 bytes over 15 files.** The largest are `darts.webp` +97,482 (8,896 → 106,378), `football.webp` +88,034 and `nba.webp` +84,332. Home requests football, NBA, NHL (+79,798) and NFL (+24,446) at once: **+276,610 bytes**. Darts loads on its own sport page or when the photo rail is scrolled that far. The two smaller hero files give back 133,228.
2. **The redesign CSS, `web/src/redesign/*.css`: +152,557 raw, +28,218 gzip, on every route.** It blocks first paint, and costs about 140 ms of phone download. The heaviest are `sports.css` (20,051 minified), `checkout.css` (16,817) and `report.css` (15,880).
3. **`web/src/redesign/fonts/archivo-latin-wght-normal.woff2`: +34,928 on every route.** NHL and the report no longer load Space Grotesk, so their net rise is 12,640. Home loads both fonts.

## Three largest savings on offer

All three were tried in a scratch copy of the build, never in the source.

| # | Change | File | Saves | Evidence |
|---|---|---|---:|---|
| 1 | Re-encode the enlarged photos at the same pixel size, WebP quality 75 | 15 files in `web/public/img/` (list below) | **589,810** shipped; 179,131 of it on phone Home, 215,486 on desktop Home | Measured. Luma PSNR 38.8–44.6 dB. Needs an eye check; better from the original photographs than from these WebP files |
| 2 | Give the language menu a system font: `font-family: system-ui, sans-serif` on `.lang-sel` and its options | `web/src/redesign/chrome.css:133` | **493,610** on every route wider than 480 px; NHL also needs saving 3 | Measured on all three routes at 768 and 1440. The font of "EN · English" changes slightly |
| 3 | Give the full-width "＋" in the "Add event" button a system font | new rule in `web/src/redesign/sports.css`; glyph at `web/src/sportFinder.tsx:48` | **326,205** on phone sports pages | Measured on NHL. One character loads the whole Japanese font |

Savings 2 and 3 are costs the original look already had. Together, the trial (savings 1 to 3 plus the arrow rule below) gave:

| First load | 390 | 768 | 1440 |
|---|---:|---:|---:|
| Home | 1,592,346 → 1,390,833 | 2,234,939 → 1,470,485 | 2,144,005 → 1,412,527 |
| NHL | 1,373,802 → 1,009,053 | 1,564,554 → 1,010,397 | 1,564,554 → 1,010,397 |
| Report | no saving | 1,476,098 → 982,574 | 1,476,098 → 982,574 |

I saw no visible difference on Home at 1440 apart from the menu font. The other trial pages were not compared by eye, and paint times with all savings applied were not measured.

**Saving 1, by file** (bytes now → at quality 75): `nhl` 99,148 → 57,776; `nba` 97,336 → 62,470; `nfl` 73,990 → 26,102; `football` 106,956 → 90,582; `darts` 106,378 → 47,658; `badminton` 94,816 → 47,548; `motorsports` 90,754 → 57,778; `handball` 87,844 → 40,040; `snooker` 86,670 → 33,640; `table-tennis` 64,556 → 37,574; `ufc` 70,550 → 49,318; `golf` 34,522 → 20,170; `volleyball` 102,540 → 54,856; `swarm-ice` 101,276 → 40,644; `swarm-ice-mobile` 77,930 → 39,300. Leave `rugby` and `water-polo`: they grow.

### Smaller fixes

| Change | File | Effect |
|---|---|---|
| Set `font-family: Inter` on the "↗" in the "Pepe Run" link | `web/src/redesign/homepage.css:127` | −22,468 on Home. That arrow is the only reason Home loads Space Grotesk, because Archivo has no "↗" |
| `min-height: 100vh` on `main[data-page="research"]`, so the footer starts off screen | `web/src/redesign/info.css`, near line 112 | Report shift 0.56 → 0.003 on phone and 0.34–0.40 → 0.002 on desktop (one run each) |
| Phone-sized copy of the general sports photo | `web/public/img/hero.webp`, 263,888 bytes | 117,072 at 1024 px wide, saving 146,816 on `#/sports`. Needs a `<source>` in `web/src/sportBanner.tsx`. Not a regression |
| Separate 640 px files for the four big Home tiles | `nhl`, `nba`, `nfl`, `football` | 377,430 → 89,880. Needs a markup change, and replaces saving 1 for these tiles |

**Do not preload Archivo on phones.** A trial preload in `web/index.html` cut desktop Home shift from 0.031 to 0.010, but phone first paint came 276 ms later than the same trial without it (one run each, so indicative only).

## Fonts

- Archivo is self-hosted, uses `font-display: swap` and loaded on every route: `web/src/redesign/tokens.css:5`. No font came from another host.
- Fonts are requested only after the script has built the page. In all 15 phone runs, Archivo arrived 0.5 to 1.1 s after first paint, so fallback text shows first and then swaps.
- On desktop Home the swap moves the hero buttons and side panel. The size of that shift depends on the fallback fonts installed; this machine has few.
- The Home gallery arrows use the browser's default button font, so they load nothing.

## Photographs

**Scale** is the pixels needed divided by the pixels in the file, for a photo that covers its box. Under 1 means more pixels than needed, over 1 means upscaled.

| Where | Box at 390 / 768 / 1440 | File | Scale at 390 (DPR 3) / 768 (DPR 2) / 1440 (DPR 1) |
|---|---|---|---|
| Home hero | 356×281 / 734×510 / 1406×629 | `swarm-ice-mobile` 850×572, then `swarm-ice` 1800×750 | 1.47 / 1.36 / 0.84 |
| Home tiles, large files | 202×195 / 203×191 / 279×278 | 1280×800 (NHL, NBA, NFL, football, golf) | 0.73 / 0.48 / **0.35** |
| Home tiles, small files | same | 640×400 (UFC, tennis, MLB, cricket, boxing) | 1.46 / 0.95 / 0.69 |
| Sport banner, large files | 356×203 / 418×222 / 801×305 | 1280×800 | 0.83 / 0.65 / 0.63 |
| Sport banner, small files | same | 640×400 | **1.67** / 1.31 / 1.25 |
| NHL banner | same | `swarm-ice-mobile`, then `swarm-ice` | 1.26 / 0.59 / 0.45 |
| `#/sports` banner | same | `hero` 1600×900 | 0.68 / 0.52 / 0.50 |

- `ufc.webp` (70,550 bytes) appears only on the photo-credits page. The UFC tile and banner use `ufc-octagon.webp`.
- The 1280×800 files suit the banners. They are oversized only in the Home tiles, about 8 times the pixels needed at 1440.
- Eight banners still use 640×400 files and are stretched: MLB, UFC, boxing, tennis, cricket, esports, floorball and horse racing. That is a sharpness limit, not a speed one.
- **Loaded only where shown: mostly.** NHL and the report load no unrelated photo, and phones never fetch the desktop hero. Home tiles are lazy, but Chromium starts well before they are visible: 9 tiles on phone and 10 on desktop load at once, though the rail begins at 1,152 px and 1,068 px down the page. The original loaded 11 and 12.

## Unused CSS in the redesign layer

Chromium coverage of an unminified build: 34 routes (all 22 photographed sports included) at 390, 768 and 1440 px, with menus opened and print emulated.

| Scope | Layer used |
|---|---|
| All visits together | 97,758 of 193,076 bytes (**50.6%**); the older stylesheets reach 55.5% |
| Phone Home only | 14.2% |
| Phone NHL only | 10.3% |
| Phone report only | 14.2% |

| File | Minified | Gzip it adds | Used across all visits | Largest block not reached |
|---|---:|---:|---:|---|
| `events.css` | 13,627 | 2,204 | 17.3% | lines 42–208 |
| `checkout.css` | 16,817 | 2,877 | 21.8% | lines 8–147 |
| `builder.css` | 13,301 | 2,215 | 35.1% | lines 177–231 |
| `base.css` | 6,141 | 1,047 | 40.7% | lines 72–90 |
| `account.css` | 5,319 | 1,214 | 42.2% | lines 124–171 |
| `swarm.css` | 7,979 | 1,676 | 42.6% | lines 118–199 |
| `chrome.css` | 9,083 | 1,845 | 42.7% | lines 178–364 |
| `report-print.css` | 7,269 | 1,473 | 49.4% | lines 209–282 |
| `record.css` | 10,414 | 1,674 | 56.3% | lines 320–405 |
| `report.css` | 15,880 | 2,764 | 61.6% | lines 91–120 |
| `info.css` | 10,854 | 1,882 | 66.0% | lines 108–135 |
| `tokens.css` | 2,422 | 975 | 71.7% | small |
| `sports.css` | 20,051 | 3,842 | 78.4% | lines 611–657 |
| `homepage.css` | 13,414 | 2,403 | 81.4% | lines 414–448 |

**This is not a list to delete.** The unreached rules mostly style event cards, checkout, wallet and paid-report states that need live data or a customer, and hover states. Only these are provably dead, and removing them saves well under 1 KB:

- `.hero-line` in `base.css:92`: no component uses the class.
- `main[data-page="recovered"]` in `swarm.css:253` and `swarm.css:265`: the recovered route sets `data-page="research"`.

Splitting the CSS by route would save more, but that changes how the app loads and is outside an appearance-only change.

## Open findings

| Severity | Finding | File and line |
|---|---|---|
| High, mostly older | The recovered report jumps when it loads (shift 0.56 phone, 0.34 desktop; over 0.25 is "poor") | `web/src/recoveredpage.tsx` loading state; fix in `web/src/redesign/info.css`, near line 112 |
| Medium | Phone Home is 245 KB heavier, 182 KB of it photos | `web/public/img/{nhl,nba,nfl,football}.webp` |
| Medium, older | Language menu loads 494 KB of fonts above 480 px | `web/src/redesign/chrome.css:133` |
| Medium, older | One "＋" loads 326 KB on phone sports pages | `web/src/sportFinder.tsx:48` |
| Low | Phone NHL first paint is 384 ms later; cause not isolated | the added CSS accounts for about 140 ms |
| Low | Desktop Home shift rises to 0.036 when Archivo swaps in | `web/src/redesign/tokens.css:5` |
| Low | Space Grotesk loads on Home for one arrow | `web/src/redesign/homepage.css:127` |
| Low | Dead selectors | `base.css:92`, `swarm.css:253`, `swarm.css:265` |
| Outside this scope | The 829 KB gzip main script keeps phone first paint above 6 s in both builds | `web/src/main.tsx` |

## What is measured, replayed or untested

- **Measured:** bytes, requests, timings, font loads, photo boxes, CSS coverage and the savings marked measured.
- **Replayed:** the report, from the bundled `web/public/recovered/2ca87b37-…/` files.
- **Untested:** Lighthouse scores, real phones and networks, the production host, live schedules, signed-in and paid states, languages other than English, and how the re-encoded photos look at full size.

## Commands

| Command | Exit | Outcome |
|---|---:|---|
| `npm ci` in `web/` | 0 | Installed; the original reuses it, as the lockfiles are identical |
| `npm run typecheck`, both builds | 0, 0 | No errors |
| `npx vite build`, both builds | 0, 0 | Vite's usual warning about chunks over 500 kB, in both |
| `npx vite build --minify false` | 0 | Scratch build for coverage |
| `npx playwright install --with-deps chromium` | 1 | System packages could not be written; browser and libraries were unpacked inside the checkout instead |
| `node func.mjs` | 0 | 18 loads, no page errors |
| `node time.mjs phone 3`, `desk 3`, `phone 2`, `desk 2` | 0 each | 60 timed loads. A first attempt exited 1 because the browser path was not set |
| `node cov.mjs` | 0 | 102 page visits. A first attempt exited 1 for the same reason |
| Trial CSS and preload variants, phone and desktop at the same time | 0 | 24 loads, one per cell. Used for bytes and shift; their timings are single runs taken under shared load |
| `func.mjs` on the build with savings 1 to 3 | 0 | 18 loads, no page errors |
| `node --test --test-concurrency=2 tests/*.test.mjs`, new | 1 | 601 tests: 549 pass, 52 fail |
| Same, original | 1 | 601 tests: 549 pass, 52 fail |

**Tests that fail now and did not before: none.** The two lists of failing names are identical.

## Changed paths

| Path | Why |
|---|---|
| `docs/redesign/qa/qa-performance.md` | This report |
| `docs/redesign/qa/qa-performance/measurements.json` | Every timing run, trial and requested file |
| `docs/redesign/qa/qa-performance/{serve,func,time,cov}.mjs` | The measuring scripts. They expect the two builds beside them as `dist-orig` and `dist-new`, `dist-cov` for coverage, and Playwright under `tools/` |
| `docs/redesign/qa/qa-performance/*.jpg` | 18 screenshots, below |

## Screenshots

First screen of each route in `docs/redesign/qa/qa-performance/`, named `<build>-<route>-<width>.jpg`. Viewports are 390×844, 768×1024 and 1440×900.

| Route | New | Original | Data |
|---|---|---|---|
| `#/` | [390](qa-performance/new-home-390.jpg) · [768](qa-performance/new-home-768.jpg) · [1440](qa-performance/new-home-1440.jpg) | [390](qa-performance/orig-home-390.jpg) · [768](qa-performance/orig-home-768.jpg) · [1440](qa-performance/orig-home-1440.jpg) | Schedules unavailable, the app's own error state |
| `#/sports/NHL` | [390](qa-performance/new-nhl-390.jpg) · [768](qa-performance/new-nhl-768.jpg) · [1440](qa-performance/new-nhl-1440.jpg) | [390](qa-performance/orig-nhl-390.jpg) · [768](qa-performance/orig-nhl-768.jpg) · [1440](qa-performance/orig-nhl-1440.jpg) | Same |
| `#/recovered/2ca87b37-1f36-4fad-a9c5-abc236b42cdf` | [390](qa-performance/new-recovered-390.jpg) · [768](qa-performance/new-recovered-768.jpg) · [1440](qa-performance/new-recovered-1440.jpg) | [390](qa-performance/orig-recovered-390.jpg) · [768](qa-performance/orig-recovered-768.jpg) · [1440](qa-performance/orig-recovered-1440.jpg) | Bundled `web/public/recovered/` report |
