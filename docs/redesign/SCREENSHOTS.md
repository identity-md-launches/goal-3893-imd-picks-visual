# IMD PICKS screenshot guide

This inventory describes the [screenshot folders](screenshots/) at goal input `c7f8eb9`. **Full layer** means the capture build loaded the shared styles and surface sheets together. These captures predate the combined input and can differ from it. None certifies the final review branch. See [change summary and browser checks](CHANGES.md) for measurements on the combined build.

## Integrated reference captures

| Folder | What to inspect | Full layer at capture? |
| --- | --- | --- |
| [account](screenshots/account/) | Dashboard aliases, notification focus, saved selection, history and recovery states. Saved NHL rows use the bundled archive. | Yes, except the two `before-saved` comparisons. |
| [builder](screenshots/builder/) | Empty My Picks and Stake, selected rows, totals and closed events. The `historical-` series replays the four NHL events in the recovery manifest. | Yes |
| [chrome](screenshots/chrome/) | Header, menus, alerts, dock, footer and sticky report controls. Some signed-in views used forced state as detailed in the [capture notes](surfaces/chrome.md). | Yes for styles. Forced states are layout references only. |
| [sports](screenshots/sports/) | Sport banners, unavailable schedules, Esports finder and home gallery. | Mixed. The ten hyphenated filenames show the full layer. The older Boxing390, NBA1440, NHL390 and catalog1440 images show an isolated sheet. |
| [swarm](screenshots/swarm/) | Research request, event dialog, market, validation, zoom and recovered report details. | Yes. Recovery uses the historical bundle. |
| [system](screenshots/system/) | Cross-page typography and controls on NHL, Picks, Request and the report, plus Hindi text. | Yes |
| [design-system](screenshots/design-system/) | Home, NHL, How and Record before the surface sheets. | No. Stale token and base previews only. |
| [credits](screenshots/credits/) | Photo attribution page at phone, tablet and desktop widths. | Separate static HTML with its own CSS. The app layer does not apply. |

## Folders being refreshed

Only folder names are stable here. Status refers to the input snapshot. Replacement evidence is unverified. Paths below are relative to `docs/redesign/screenshots/` except the QA directory.

| Folder | Review surface | Full layer at input? |
| --- | --- | --- |
| `homepage/` | Home hero and sport discovery | No, isolated |
| `events/` | NHL calendar, live scores, archived fixtures and Compare | No, isolated |
| `checkout/` | Disconnected wallet chooser, swap, bridge and historical checkout gates | Yes, integrated references only |
| `info/` | How, private notices and loading, empty or error states | No images at input |
| `record/` | Record metrics, admin gate and tier chart | No, isolated |
| `report/` | Screen report, BEST PICK and supporting metrics | Folder absent at input |
| `report-print/` | Browser print layout for the NHL report | No, isolated print sheet |
| `docs/redesign/qa/` | Cross-surface review evidence | Folder absent at input |

Historical images show earlier events or a preliminary report. They establish neither current availability nor customer activity. Browser print captures do not exercise the separate canvas PDF export.
