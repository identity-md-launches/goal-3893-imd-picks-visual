# Events surface

Appearance-only overrides in `web/src/redesign/events.css`. No component, wording, route, state, handler, data, payment code, dependency manifest or logo asset changed.

## Design

Fixtures use solid navy surfaces, restrained borders, clear league/time metadata, contained team marks, larger team names and blue tabular probabilities. The provider/line and Add/Remove affordance occupy a separate footer. Selected fixtures retain the existing Remove wording and gain a sport-accent border and inset rail; gold is unused and stays reserved for BEST PICK.

Expanded comparisons separate the teams, bookmaker split, fixture facts and attributed bookmaker snapshots. Team names can wrap without moving the favorite controls out of alignment. Baseball score disclosures and season statistics receive the same surface hierarchy. Long provider names, team names and numeric values can wrap rather than widen the page.

Live results use large blue tabular scores, quiet source metadata, a steady mint dot only on the existing live state, and the existing Live/Paused/Final/Winner text. Nothing flashes or pulses. Countdown colors preserve the existing closed/green/yellow/red meanings and wording.

## Selector ownership

All overrides are scoped under `#main`; this outranks the inspected legacy surface selectors regardless of stylesheet order. No `!important`, cascade layer, global token mutation or generic element reset is used.

| Scoped selector family | Treatment |
| --- | --- |
| `.games`, `.games .filters`, `.games .filter-row .field-inline`, `.games > .grid`, `.games > .grid > .day`, direct hints/deadline/reset rows | Calendar spacing, date divider, control layout and metadata readability. Native select styling is shared; only its width is set here. |
| `.game`, `.game-hit`, `.game-meta`, `.league` inside metadata, `.teams`, `.team`, `.tname`, `.tside`, `.prob`, `.fav-dot`, `.tournament-label`, `.game-foot .add`, `.game-more` | Fixture hierarchy, real-logo containment, provider footer, selection/disclosure focus and state appearance. Includes golf's existing card variant. |
| `.game.on`, `.game.off`, `.game.skeleton` | Sport-colored selection; readable closed/view-only content; solid, non-animated loading placeholders. Existing disabled behavior is unchanged. |
| `.matchup`, `.mu-sides`, `.mu-side`, `.mu-name`, `.mu-bar`, `.mu-a/.mu-b/.mu-d`, `.mu-facts`, `.mu-side .icon-btn` | Expanded team comparison, aligned favorite controls, readable distribution and fixture details. No probability calculation or flex weighting changed. |
| `.matchup .bookmaker-quotes`, `.bookmaker-quote` and their headings/values | Distinct, attributed quote insets. Generic facts/table styling remains shared. |
| `.mlb-board`, `.mlb-scores`, `.matchup .mlb-stats` and its `.center-grid/.center-col` | Baseball source panel, score disclosure and season-statistic insets. Generic Center/form/injury visuals remain with other owners. |
| `.countdown` with `.closed/.cd-green/.cd-yellow/.cd-red` | Existing deadline bands using the agreed high/mid/low tokens; tabular figures. |
| `.scoreboard`, `.score-controls`, `.score-grid`, `.score-card`, their `.score-status/.score-live/.score-side/.score-sets`, `.inline-score`, `.inline-score-note` | Live board, inline result presentation and steady status marker; existing text and feed timings retained. |

## Integration and boundaries

The checkout intentionally does not import this stylesheet. The shared redesign integrator must include it in the agreed redesign entry. Previewing used a scratch copy of `src/main.tsx` with the supplied `--rd-*` root tokens and this stylesheet imported last. The delivered file also supplies token fallbacks and passed the browser check with its style element moved before all legacy styles.

No new TSX attribute is required. Existing `#main`, state classes, `aria-pressed`, `aria-expanded` and component classes suffice. The common token owner should put the active `--rd-sport` on an ancestor shared by the banner and fixtures, such as `#main`; setting it only on a sibling banner cannot inherit into the list. The agreed `data-page` and banner `data-sport` additions remain owned by integration.

Shared buttons, inputs, selects, chips, generic cards, tables, dialogs, sports picker/search, headers, footers, banners, selection panel, pricing, checkout and report design remain with their assigned owners. Favorite and disclosure buttons are styled only inside their event component. `.countdown` is covered wherever that component appears inside main. The surrounding green shell in route screenshots is the untouched existing shell, not part of this item's redesign.

Overrides are screen-only so existing print/export rules remain responsible for printed reports. No new image, font, dependency, decorative gradient, generated wording or mascot was added. Existing logo URLs, dimensions' aspect ratio, loading/error handlers and native initial fallback remain intact.

## Accessibility and responsive checks

- Checked 390 and 1440 px in Chromium. Fixture comparisons, score states and real sports/live routes had no document overflow.
- Body text, muted metadata and semantic/data colors were checked against ink, surface and raised backgrounds: minimum contrast **6.56:1**. Neutral control borders exceed **3.50:1** against the raised panel; blue focus exceeds **6.85:1** there.
- Fixture hit areas have a visible 3 px inset focus outline; disclosure, favorite and MLB summary focus is explicit. Favorite/disclosure controls retain 44 px targets. The Add label remains inside the original full-card button.
- At 600 px and below, filter labels occupy full rows, comparison facts stack with left-aligned values, and MLB columns stack. No truncation hides participant names or data.
- Default transitions and inherited fixture/matchup loading motion are disabled. The only new motion is a brief border/background transition inside `prefers-reduced-motion: no-preference`. The live dot is static in both modes.

## Screenshots and evidence

All files are in `docs/redesign/screenshots/events/`:

| Files | What they show |
| --- | --- |
| `fixtures-390.png`, `fixtures-1440.png` | Actual GameCard components replaying four archived NHL fixtures from `web/tests/fixtures/real-nhl-4.report.md`, including selected/unselected state. |
| `matchup-390.png`, `matchup-1440.png` | The same recorded fixture expanded through its actual Compare control. |
| `sports-390.png`, `sports-1440.png` | Genuine `#/sports/NHL` route with native date controls and its real unavailable-feed state in this runtime. |
| `live-390.png`, `live-1440.png` | Genuine `#/live` route and its real unavailable-feed state. |

The archive replay fixes the browser clock at the report's preparation time, `2026-11-29T18:56:08Z`, without shifting fixture dates. Names, start times, ESPN IDs, bookmaker and decimal prices come from that file; the existing component computes its bookmaker split from algebraically equivalent odds. The record contains no team-logo URLs, so the component's own native initial fallback appears. Raw American quote screenshots are omitted because that source records decimal prices. Fractional/long quote stress coverage and live/paused/final inputs were exercised only in assertion-only scratch tests, with no synthetic score screenshot or production replacement.

Direct ESPN reads returned HTTP 403, and the isolated Vite preview has no deployed server API. Consequently these screenshots make no claim to show current schedules or live results. No feed was fabricated. Browser checks also exercised the genuine bundled recovered-report page and checkout preview without a wallet, signature or transaction. Exact command outcomes, test comparison, preview branch and limitations are recorded in `artifacts/goal/batches/look-v1/items/events/result.md`.
