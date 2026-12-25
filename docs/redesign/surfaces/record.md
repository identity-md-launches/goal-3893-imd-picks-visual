# Track Record and accounting

`main#main` carries `data-page="record"`, `data-page="admin"` or, on the homepage, `data-page="home"` (`web/src/main.tsx:325`). `web/src/redesign/record.css` loads with the shared tokens through `index.ts`. No additional TSX attributes are required.

## Scope

- The page heading, introduction, direct status and alert blocks, and the restricted admin prompt establish a reading order. On home, only the status or error immediately following the section heading with the record link is styled.
- The performance history section keyed by `launch-h`, advanced `.rpanel`, `.stats` and accounting totals use large tabular figures above their labels. Flexible rows fill the available width as conditional metrics appear. Unavailable metrics retain the application's ellipsis, Unknown or n/a. Errors and refresh text remain visible.
- The section keyed by `bt-h` and admin address facts use paired columns that stack on narrow screens. History and transfer labels wrap. Disclosure controls and history links have visible keyboard focus.
- Within record/admin `#main`, chart figures use `--rd-data`; the chart rules are deliberately scoped away from homepage metrics and report-owned ranking/pick cards. Bars pair each name and value with a full track. Aligned tier bars preserve equal track lengths. Compare uses solid and outlined fills with explicit labels, scoped to `.cmp-row` containing `.bar-t` to exclude Top Picks. Calibration uses outlined circles with the original sample-size caption and dashed diagonal. Net profit uses a solid line and dashed zero reference. Empty charts show the original message on a plain inset. Data widths, SVG coordinates and accessible names are untouched.
- Screen styles only. Width and chevron transitions require no motion preference. Shared controls, cards, tables, dialogs, navigation, report panels and print styles stay with their respective owners.

## Rules that depend on other layers

- `info.css` draws a state icon in every direct `.note` child of `main`. The failed-read alert keeps a 2.75rem start gutter for it.
- `summary` inherits through the internal slot of `details`, so `border-radius: inherit` gives 0. The Advanced metrics bar states its own radius.
- The page wraps text anywhere. Tables opt out and scroll in `.mkt-wrap`.
- Headings in Hindi, Thai, Japanese, Chinese and Russian drop the negative tracking and use a 1.3 line height, as in `base.css`.

## Preview

Captured from the production build with the full layer.

| State | 390 | 768 | 1440 | Data |
| --- | --- | --- | --- | --- |
| Record, all panels open | [390](../screenshots/record/record-390.png) | [768](../screenshots/record/record-768.png) | [1440](../screenshots/record/record-1440.png) | Live public read of 2026-12-25, replayed |
| Record, failed read | [390](../screenshots/record/record-failed-390.png) | [768](../screenshots/record/record-failed-768.png) | [1440](../screenshots/record/record-failed-1440.png) | Genuine error, external requests blocked |
| Admin, disconnected gate | [390](../screenshots/record/admin-390.png) | [768](../screenshots/record/admin-768.png) | [1440](../screenshots/record/admin-1440.png) | Genuine gate |
| Economy tier chart (crop) | [390](../screenshots/record/tiers-390.png) | [768](../screenshots/record/tiers-768.png) | [1440](../screenshots/record/tiers-1440.png) | App price constants; scratch build, no live route without the operator |

Also: [Hindi at 390](../screenshots/record/record-hi-390.png) and [reading state at 768](../screenshots/record/record-loading-768.png).

The direct ESPN endpoint refused the capture machine (HTTP 403), so more events are pending in these pictures than a normal visitor may see. Do not quote their figures as the site's performance.
