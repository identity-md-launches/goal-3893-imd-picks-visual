# Report screen

Load `web/src/redesign/report.css` with the shared redesign tokens. The screen rules use the existing `#main` and report classes so they work on verified and recovered reports without relying on a route name or stylesheet order. The separate PDF document has no app main. No print styles are included.

## Visual hierarchy

| Surface and selectors | Treatment |
| --- | --- |
| ReportDashboard · `.rdash`, `.rhead`, `.report-readiness`, `.rcombo-row`, `.mnavr`, `.mcard`, `.rprimary`, `.odds`, `.why-box`, `.rpanel`, `.fverdict` | A quiet title and metadata row leaves emphasis on the picks. Sport edges, crests, separated odds and evidence, and visible active and keyboard states orient readers within long reports. |
| ForecastCards · `.win-ranking`, `.forecast-card`, `.forecast-primary`, `.forecast-kicker`, `.forecast-prob`, `.forecast-meta`, `.forecast-quote`, `.forecast-rule`, `.forecast-answer`, `.forecast-alt`, `.forecast-total` | The leading selection gets a gold label. A blue percentage and progress track, separate metadata and odds, a reading-width explanation and an inset alternative help readers compare the calls. Missing and disputed information retains the delivered text. |
| PicksBoard · `.pboard`, `.xsum`, `.fbar`, `.pk-ev`, `.pk-hero`, `.pk-ring`, `.pk-rank`, `.cmp`, `.pk-fig`, `.pk-why`, `.pk-alt`, `.pk-nobet`, `.pk-card` | Gold identifies the primary pick only. The existing ring and comparison bars preserve the inline probabilities. The status line spans the panel. Alternatives and no-bet notes stay visually distinct. |
| BestBetBoard · `.bboard`, `.bb-row`, `.bb-head`, `.bb-fig`, `.bb-why`, `.bb-card` | Separate labelled figures from the explanation. Where classes identify a level, high confidence and low risk use mint, moderate uses amber and low confidence and high risk use coral. Labels remain visible. |
| ReportView and PickCard · `.rmore`, `.checks`, `.legs`, `.report-alt`, `.pick-list > .pick`, `.pick-head`, `.pick-list .facts`, `.pick-list .mkt-wrap`, `.pick-list .mkt` | Stack labels above values and keep both market formats scrollable within their focusable region. Blue row markers distinguish market comparisons from the primary recommendation. Scoping excludes the calibration table. |
| Markdown · `.report-text .md`, `.md-table`, `.md-code`, blockquotes and links | Set reading rhythm, underline sources and contain wide tables and code in the research section. |

Grids fit the available width. A 26rem card container query stacks narrow pick panels, keeps the probability label with the figure and makes room for long team names. Only the ranking hover, match navigation border and disclosure arrow transition with a motion preference of no preference.

## Integration

- Existing `.pk-ev`, `.bb-row` and `.mcard` receive inline `--c`. The stylesheet uses this color and falls back to `--rd-sport`. In this revision `.forecast-card` in forecastCardsView.tsx and `.pick-list > .pick` in pages.tsx have no inline sport color. For per-event colors in those two views, expose the same `--c` through their style attributes using the existing league color mapping. A report-wide accent cannot distinguish mixed leagues.
- The compact metadata spans carry localized strings. For level-specific styling there, expose the existing confidence and risk values as stable classes or data attributes. The current neutral blocks avoid assigning a level based on position or language.
- No TSX edits are required to use the CSS. The shared entry import, tokens, generic controls, fields, cards, chips, tables and dialogs, print and PDF presentation belong to their respective owners. Report data, wording, ranking, actions and exports are unchanged.
