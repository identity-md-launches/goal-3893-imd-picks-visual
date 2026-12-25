# Track Record and accounting

The integration layer must set `data-page="record"` or `data-page="admin"` on `main#main` and `data-page="home"` on the homepage. Load `web/src/redesign/record.css` with the shared tokens. No additional TSX attributes are required. An optional `data-record-status` on both RecordReadStatus wrappers would let the homepage selector stop relying on the preceding link.

## Scope

- The page heading, introduction, direct status and alert blocks, and the restricted admin prompt establish a reading order. On home, only the status or error immediately following the section heading with the record link is styled.
- The performance history section keyed by `launch-h`, advanced `.rpanel`, `.stats` and accounting totals use large tabular figures above their labels. Flexible rows fill the available width as conditional metrics appear. Unavailable metrics retain the application's ellipsis, Unknown or n/a. Errors and refresh text remain visible.
- The section keyed by `bt-h` and admin address facts use paired columns that stack on narrow screens. History and transfer labels wrap. Disclosure controls and history links have visible keyboard focus.
- Within `#main`, chart figures use `--rd-data`. Bars pair each name and value with a full track. Aligned tier bars preserve equal track lengths. Compare uses solid and outlined fills with explicit labels, scoped to `.cmp-row` containing `.bar-t` to exclude Top Picks. Calibration uses outlined circles with the original sample-size caption and dashed diagonal. Net profit uses a solid line and dashed zero reference. Empty charts show the original message on a plain inset. Data widths, SVG coordinates and accessible names are untouched.
- Screen styles only. Width and chevron transitions require no motion preference. Shared controls, cards, tables, dialogs, navigation, report panels and print styles stay with their respective owners.

## Preview

[Record at 390](../screenshots/record/record-390.png) · [1440](../screenshots/record/record-1440.png)
[Restricted admin at 390](../screenshots/record/admin-390.png) · [1440](../screenshots/record/admin-1440.png)
[Economy tier chart at 390](../screenshots/record/tiers-390.png) · [1440](../screenshots/record/tiers-1440.png)

The scratch app used the agreed tokens with the existing display font and the original site shell. External requests were blocked. Record shows the real failed read with advanced metrics expanded. Admin shows the disconnected gate. The chart crops come from an isolated rendering of the Economy tier JSX using the app's price and split functions. No operator session or live history was available.
