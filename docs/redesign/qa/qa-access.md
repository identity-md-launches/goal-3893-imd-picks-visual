# Accessibility of the merged look (qa-access)

Trunk `c7f8eb9` (**redesign**) against `716b41b` (**original**), both built with `npx vite build` and opened in Chromium 143 headless. This item changed no source. It adds this report and its screenshots.

## Verdict

- **axe, WCAG 2.1 A and AA: 0 violations** on all 11 routes at 390, 768 and 1440 px. The original also had 0 at 390 and 1440.
- **Text contrast passes everywhere.** The lowest pair in the redesign is 4.97:1. The original had sport tile names over photographs at 2.84:1 (3:1 needed); the redesign fixes that.
- **No page scrolls sideways** at 320 px, at 200% zoom, or in Hindi, Thai, Japanese or Russian. Home still cuts hero text at its card edge in two cases (F1).
- **Every control is reachable by Tab and has a focus outline.** Nothing is fully hidden behind a sticky bar, which the original did not achieve.
- **Fix first:** F1 (hero text cut off), F2 (selected filter invisible in forced colours), F3 (faint field borders).

| # | Severity | Finding | Original |
| --- | --- | --- | --- |
| F1 | Medium | Home hero text and main button cut off at 200% text size, and in Russian at 320 px | Had it: milder at 200% text, worse in Russian |
| F2 | Medium | Selected chip looks like the others in forced colours | Had it |
| F3 | Medium | Language, sport search and date fields have borders under 3:1 | Had it, slightly less faint |
| F4 | Low | "Connect" breaks into "Co / nne / ct" at 200% text | **New** |
| F5 | Low | Dock label shortened and its count hidden, Russian 320 px or 200% text | **New** |
| F6 | Low | Focused strip link or sport chip can stay mostly scrolled out of view | Had it, slightly milder |
| F7 | Low | Russian headline splits mid-word, no hyphen | Had it |
| F8 | Low | Small labels rely on system fonts in Hindi, Thai, Japanese | Had it |
| F9 | Low | Probability bar vanishes in forced colours | Had it |
| F10 | Low | "Swarm probability" splits mid-word at 200% text | **New** here; the original split a different line |
| F11 | Low | English text inside pages marked as another language | Had it (wording) |
| F12 | Low | Sticky bars leave 68 px of a 256 px high window | Had it (66 px) |
| F13 | Info | A focus-ring override never applies; the ring is still visible | Original ring failed at 1.02:1 |

## Findings

Paths are under `web/src/`. Images are in `docs/redesign/qa/qa-access/`; each name has an `-original.png` and a `-redesign.png` version. The suggested fixes are untested.

**F1. Home hero cut off** (WCAG 1.4.4, 1.4.10). `#/`, 390 px, text at 200%: the headline runs 46 px past the card and the intro 18 px, and the card clips both ("BEYON", "reasonin"). The original clipped the headline by 6 px and not the intro. In Russian at 320 px the headline is cut by 6 px and the intro by 16 px (original: 49 and 48).
- Owner: `redesign/homepage.css:80` (`.hero-copy` is a grid with no column limit) and `:521` (3rem minimum headline). `styles.css:452` gives the headline `overflow-wrap:break-word`, so its longest word sets the column width: 384 px in a 356 px card.
- Likely fix: `grid-template-columns:minmax(0,1fr)` on `.hero-copy`, plus a smaller minimum size.
- Browser zoom of the 1440 px page to 200% is not affected. Images: `hero-text200-home-390`, `hero-ru-320`.

**F2. Selected chip in forced colours** (1.4.1, 1.4.11). `#/sports/NHL` sport chips and `#/swap` slippage chips: text, fill and border come out the same as unselected chips. The redesign's only cue on NHL is weight 700 against 650. `aria-pressed` still informs screen readers.
- Owner: `redesign/sports.css:603`, `redesign/base.css:64`. Neither has a forced-colours rule; `redesign/chrome.css:491` shows the pattern to follow.
- Images: `forced-chips-nhl-390`, `forced-chips-nhl-1440`, `forced-chips-swap-390`.

**F3. Faint field borders** (1.4.11). Best of border or fill against the surroundings; 3:1 needed:

| Field | Redesign | Original | Owner |
| --- | --- | --- | --- |
| Language menu, every route | 1.43 (`#26364F` on `#0F1A2B`) | 2.67 | `redesign/chrome.css:133` |
| Sport search and date, `#/sports/NHL` | 2.17 (`#3B5172` on `#0F1A2B`) | 2.44 | `sports-surfaces.css:26` with the value from `redesign/tokens.css:81` |

All other text fields and selects improved from 2.38-2.94 to 3.96-4.35. `--rd-field` is the token meant for this. The language menu's text and arrow remain legible, so a strict reading of 1.4.11 may excuse it. Images: `language-field-nhl-1440`, `filter-fields-nhl-390`, `filter-fields-nhl-1440`.

**F4. "Connect" breaks up** (1.4.4). Every route, 390 px, 200% text. The text stays complete. Russian at 320 px also drops its last letter to a second line. Owner: `redesign/chrome.css:525` (the 44 px minimum column lets the button shrink). Images: `header-text200-home-390`, `hero-ru-320`.

**F5. Dock label shortened** (1.4.4). `#/` and `#/sports/NHL` with a selection: "Изменить в…" loses the count of picks. The original wrapped to two lines. Owner: `redesign/chrome.css:518` (`nowrap` with ellipsis). Image: `dock-ru-320`.

**F6. Focus left partly off-screen** (2.4.7 passes; usability). Chromium does not scroll a control that is already partly visible.
- Section strip, all routes at 390 px: Shift+Tab to "Stake slip" leaves about 70% of it outside (original about 60%). Owner: `redesign/chrome.css:110`.
- Sport chips, `#/sports/NHL` at 1440 px: "Cricket" gets focus with 14% showing (original 24%). Owner: `redesign/sports.css:574`.
- Home sport tiles do this at 768 px in the redesign, and at 1440 px in the original.
- Images: `strip-focus-how-390`, `chip-focus-nhl-1440`.

**F7. Russian headline.** `#/`: "коэффици / енты." at 390 and 1440 px (original "коэффициен / ты.", "коэффицие / нты."). The redesign takes four lines, the original three. Owner: `redesign/homepage.css:100` (10ch limit) with `styles.css:452`. Images: `headline-ru-home-390`, `headline-ru-home-1440`.

**F8. Glyphs missing from the bundled fonts.** Shown as empty boxes here because this machine has almost no system fonts. Ordinary phones and computers should substitute their own; not tested.
- Monospace labels name no Hindi, Thai or Japanese font. Affects `#/` (eyebrows, times, tier labels) and `#/sports/NHL` (banner label, chip counts). Owner: `sports-experience.css:7`, `sportBanner.css:42`, `sports-surfaces.css:21`.
- The Japanese font subset lacks 流 視 景 匿 編 野 暫 裏 誰 係 契, seen on `#/`, `#/sports/NHL`, `#/mine`, `#/record` and the report. Owner: `fonts/scripts.css:5`.
- The redesign already fixed this for the report's BEST PICK and alternative labels and the slip count.
- Images: `glyphs-th-home-390`, `glyphs-ja-dock-home-390`.

**F9. Probability bar.** Report cards in forced colours: the bar is blank, but the percentage and range stay as text. Owner: `redesign/report.css:189-191`. Image: `forced-report-card-390`.

**F10. Report label.** Report, 390 px, 200% text: "Swar / m / proba / bility". The original split "Moneyl / ine" instead. Owner: `redesign/report.css:172`. Image: `report-text200-recovered-390`.

**F11. Untranslated text** (3.1.2). `#/request` has only English and French wording, and parts of `#/swap`, `#/record` and the NHL filters are English in all four languages while the page declares `hi`, `th`, `ja` or `ru`. Application wording, outside a visual change. Example owner: `researchRequestPage.tsx:146`. Image: `untranslated-hi-request-390`.

**F12. Sticky bars in a very short window.** At 320 x 256 px (1280 x 1024 at 400%) with a selection, header, strip and dock leave 68 px. Focused controls can be partly covered by the dock: 21 on `#/`, 3 on NHL; none fully. The original covered 43 and 32, of which 5 and 7 fully. Owner: `styles.css:36`, `:45`, `:231`. Images: `sticky-space-home-320x256`, `sticky-space-nhl-320x256`, `sticky-space-how-320x256`; `sticky-focus-home-320x256` and `sticky-focus-nhl-320x256` (original only).

**F13. Unused ring override.** `redesign/homepage.css:443` wants a dark ring on "View the process", but the longer selector at `:429` wins. The result is a white ring edged in dark, clearly visible on the pale panel. Image: `intro-ring-home-1440`.

## By route

F3 (language menu), F4 and F6 (strip) apply to **every** route, so the table lists only what is added. Severities are in the first table. "axe" is the number of violations at 390 / 768 / 1440 px.

| Route | axe | Focus | Reflow, zoom, languages | Other |
| --- | --- | --- | --- | --- |
| `#/` | 0 / 0 / 0 | F6 tiles, F12, F13 | F1, F5, F7, F8 | |
| `#/sports/NHL` | 0 / 0 / 0 | F6 chips, F12 | F5, F8, F11 | F2, F3 |
| `#/live` | 0 / 0 / 0 | none | none | |
| `#/picks` | 0 / 0 / 0 | none | none | |
| `#/stake` | 0 / 0 / 0 | none | none | |
| `#/request` | 0 / 0 / 0 | none, 26 stops | F11 | |
| `#/mine` | 0 / 0 / 0 | none | F8 (2 glyphs) | |
| `#/record` | 0 / 0 / 0 | none | F8 (1 glyph), F11 | |
| `#/swap` | 0 / 0 / 0 | none | F11 | F2 |
| `#/how` | 0 / 0 / 0 | none | none | |
| `#/recovered/2ca87b37…` | 0 / 0 / 0 | none | F8 (2 glyphs), F10 | F9 |

axe also found nothing with every disclosure open on home, NHL, report, how and record at 390 px.

### Lowest text contrast

4.5:1 is needed, 3:1 for large text. "Over image" is measured from screenshot pixels (5th percentile) where axe could not decide. Links are left out of that column because their underlines spoil the reading.

| Route | Redesign, two lowest | Redesign over image | Original, lowest | Original over image |
| --- | --- | --- | --- | --- |
| `home` | 4.97 #6cb4ff on #253e5f (`span.num`); 6.84 #6cb4ff on #182740 (`span.feature-number`) | 6.85 (`span.feature-number`) | 4.85 #536a47 on #e4eadc (`span.arena-eyebrow`) | 2.84 (`span.tile-name`) |
| `nhl` | 4.97 #6cb4ff on #253e5f (`span.num`); 6.12 #6cb4ff on #1c3049 (`td.num`) | 7.65 (`span`) | 8.26 #a6b3a6 on #111813 (`span`) | 7.29 (`span`) |
| `live` | 7.98 #6cb4ff on #0f1a2b (`a`); 9.67 #b5c2d5 on #0f1a2b (`a`) | 18.32 (`h1.page-h`) | 8.26 #a6b3a6 on #111813 (`span.fine`) | 8.12 (`p.fine`) |
| `picks` | 6.12 #6cb4ff on #1c3049 (`td.num`); 6.84 #6cb4ff on #182740 (`span.slip-count.num`) | 5.34 (`span`) | 7.42 #a6b3a6 on #18231b (`span.mono-badge`) | 3.93 (`span`) |
| `stake` | 7.98 #6cb4ff on #0f1a2b (`a`); 9.01 #6cb4ff on #060b14 (`button.btn.primary`) | 13.15 (`p`) | 14.34 #101c0a on #a3ff72 (`button.btn.primary.acct`) | 8.12 (`p.fine`) |
| `request` | 6.84 #6cb4ff on #182740 (`span.num`); 7.98 #6cb4ff on #0f1a2b (`a`) | 9.02 (`a.experience-link`) | 7.66 #a6b3a6 on #16201a (`p.fine`) | 8.12 (`p.fine`) |
| `mine` | 7.98 #6cb4ff on #0f1a2b (`a`); 8.41 #a8b5ca on #0f1a2b (`p.muted`) | 9.5 (`p.muted`) | 8.26 #a6b3a6 on #111813 (`p.muted`) | 8.22 (`p.fine`) |
| `record` | 7.98 #6cb4ff on #0f1a2b (`a`); 9.67 #b5c2d5 on #0f1a2b (`a`) | 11.97 (`p.muted.lede-s`) | 14.34 #101c0a on #a3ff72 (`button.btn.primary.acct`) | 8.22 (`p.fine`) |
| `swap` | 6.84 #6cb4ff on #182740 (`output#sw-out.num`); 7.21 #a8b5ca on #182740 (`span.fine`) | 9.5 (`p.muted.lede-s`) | 8.26 #a6b3a6 on #111813 (`button.chip`) | 8.12 (`p.fine`) |
| `how` | 7.98 #6cb4ff on #0f1a2b (`a`); 8.41 #a8b5ca on #0f1a2b (`p.muted`) | 8.42 (`span.fine`) | 7.42 #a6b3a6 on #18231b (`span.fine`) | 8.12 (`p.fine`) |
| `recovered` | 6.84 #6cb4ff on #182740 (`b`); 7.27 #f2c14e on #2e3641 (`span`) | 9.02 (`summary`) | 7.42 #a6b3a6 on #18231b (`h4`) | 8.06 (`p.fine`) |

The original's 3.93 on `#/picks` is the minus sign in "Remove", probably read under the fixed dock; I did not confirm it as a failure.

### Checks with nothing new to fix

- **Tab order** follows the page. On `#/swap` at 1440 px it goes down the networks column, then the swap column. "Previous sports" is skipped only while it is disabled.
- **Reduced motion:** no animation runs on home, report, how, record or live when set before loading, and every transition is off on all routes. Report animations also stop when it is switched on later.
- **Forced colours:** every sampled control (first 40 Tab stops per page) keeps an outline, and the current page stays underlined.
- **Target size:** one control is under 24 px, the "Track Record" link on home (96 x 23 px, both builds; image `target-track-record-home-1440`). WCAG 2.1 AA sets no minimum. Under 44 px in both builds: info button 24, "Retry" in Compare 24, home strip link 32, report PDF and live "Retry" buttons 36.
- **200% zoom of 1440 px:** no clipped text on any route, and no focused control covered by a sticky bar on the five sampled (home, NHL, request, report, how).

## Method and data

| Claim | Status |
| --- | --- |
| axe, contrast, focus, reflow, zoom, forced colours, targets, languages | **Measured** in Chromium, 390 and 1440 px on both builds; 768 px on the redesign only |
| Schedules, live scores | **Measured on real error states:** ESPN answered this machine with 403. Some other feeds worked, such as Polish volleyball on home |
| Event cards, selection and dock (`#/`, NHL, `#/picks`) | **Replayed:** three NHL games of 3 December 2026 (ids 401892840, 401892841, 401892842) from `web/tests/fixtures/job-0189caff/report.json`, with the browser clock set to 2 December 2026, 20:00 UTC |
| Recovered report | **Bundled record** in `web/public/recovered/` |
| Track record | Its loading message was still showing when measured; the filled page is **untested** |
| 200% text | Simulated by doubling the root font size at 390 px |
| 200% zoom | Simulated as a 720 x 450 px window |
| Forced colours, reduced motion | Browser emulation, not a Windows machine |
| Screen readers, Firefox, Safari, real phones, signed-in views, checkout sheet, real system fonts | **Untested** |

Network answers were cached so both builds saw the same data. No wallet was connected; nothing was signed, paid or submitted.

## Commands

| Command | Exit | Outcome |
| --- | --- | --- |
| `npm ci` (web) | 1, then 0 | First try lost its connection (ECONNRESET); the retry installed |
| `npm run typecheck` | 0 | Clean |
| `npx vite build`, redesign and original | 0, 0 | Both built; chunk size warning only |
| `node --test tests/*.test.mjs`, redesign | 1 | 601 tests: 549 pass, 52 fail |
| Same, original | 1 | 601 tests: 549 pass, 52 fail, the same names |
| `npm i playwright@1.57 axe-core@4.11 pngjs`; `npx playwright install chromium` | 0 | In `test/scratch/` only; missing system libraries were unpacked there too |
| `node audit.mjs` | 0 | 68 page states, 0 axe violations, no script errors |
| `node fu.mjs`, `fin.mjs`, `last.mjs`, both builds | 0 | Follow-up checks and screenshots |

**Tests that fail now and did not before: none.** `npm run build` was not run, since its prebuild is known to stop. The audit scripts are scratch files and are not delivered.

## Screenshots

Unless noted, each name exists as `-original.png` and `-redesign.png` in `docs/redesign/qa/qa-access/`. "Replayed" means the three NHL games above; "live" means the app's own state on 25 December 2026.

| Name | Route | Viewport | Data |
| --- | --- | --- | --- |
| `hero-text200-home-390` | `#/` | 390 x 1500, 200% text | Replayed |
| `header-text200-home-390` | `#/` | 390 x 844, 200% text | Replayed |
| `hero-ru-320`, `dock-ru-320` | `#/`, Russian | 320 x 640 | Replayed |
| `headline-ru-home-390`, `headline-ru-home-1440` | `#/`, Russian | 390 x 844, 1440 x 900 | Live |
| `glyphs-th-home-390`, `glyphs-ja-dock-home-390` | `#/`, Thai and Japanese | 390 x 844 | Replayed |
| `language-field-nhl-1440` | `#/sports/NHL` | 1440 x 900 | Live |
| `filter-fields-nhl-390`, `filter-fields-nhl-1440` | `#/sports/NHL` | 390 x 844, 1440 x 900 | Live |
| `forced-chips-nhl-390`, `forced-chips-nhl-1440` | `#/sports/NHL`, forced colours | 390 x 844, 1440 x 900 | Live |
| `forced-chips-swap-390` | `#/swap`, forced colours | 390 x 844 | Live |
| `forced-report-card-390` | Report, forced colours | 390 x 844 | Bundled record |
| `report-text200-recovered-390` | Report | 390 x 844, 200% text | Bundled record |
| `strip-focus-how-390` | `#/how` | 390 x 844 | Static page |
| `chip-focus-nhl-1440` | `#/sports/NHL` | 1440 x 900 | Live |
| `intro-ring-home-1440`, `target-track-record-home-1440` | `#/` | 1440 x 900 | Live |
| `untranslated-hi-request-390` | `#/request`, Hindi | 390 x 844 | Empty form |
| `sticky-space-home-320x256`, `sticky-space-nhl-320x256` | `#/`, `#/sports/NHL` | 320 x 256 | Replayed |
| `sticky-space-how-320x256` | `#/how` | 320 x 256 | Static page |
| `sticky-focus-home-320x256`, `sticky-focus-nhl-320x256` (original only) | `#/`, `#/sports/NHL` | 320 x 256 | Replayed |

## Changed paths

| Path | Why |
| --- | --- |
| `docs/redesign/qa/qa-access.md` | This report |
| `docs/redesign/qa/qa-access/*.png` | 50 screenshots, evidence for the findings |
| `artifacts/goal/batches/look-v3/items/qa-access/result.md` | The same report, as the named result |
