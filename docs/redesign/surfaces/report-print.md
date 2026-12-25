# Report print layout

Load `web/src/redesign/report-print.css` with the redesign layer. The stylesheet uses only print media and a page rule. It keeps the existing 14 mm margin and leaves the paper size to the printer so the same report fits A4 and US Letter.

## Reading order and ink

- `.rdash .print-head` and `.rhead` pair the wordmark with the existing metadata. The title and delivery warnings stay above the picks.
- `.forecast-cards > ol` precedes `.win-ranking` visually on paper. The event order, full ranking and combined figures are preserved. `.forecast-primary`, `.pk-hero`, `.pk-card li.is-best` and `.bb-pick` use a dark outline so the leading selection remains distinct without background printing. The report determines the label and whether there is a pick.
- `.forecast-prob`, `.forecast-meta`, `.forecast-quote`, `.forecast-answer`, `.forecast-risk` and `.forecast-alt` separate probability, confidence, risk, price, reasoning and alternatives. Navy figures, dark green labels and brown caution text remain readable on white. The small sport stripe carries no unique information.
- `.pboard`, `.bboard`, `.pk-list`, `.bb-list` and `.mcards` allow page breaks between events. `.forecast-card`, `.pk-ev`, `.bb-row`, `.mcard` and `.forecast-total` request intact cards. A fully expanded match with hundreds of prices can exceed a sheet. In that case the browser can paginate the research, keeping individual picks, verdicts and rows together where possible.
- `.rprint.report-text`, `.rpanel-body`, `.md-table`, `.ptable` and `.md-code` let the original research flow without scrolling or clipping. Report controls marked `.no-print` and the score-check button stay off paper. The result text remains available.

## Integration boundaries

No TSX change is required. Detailed event cards already expose the sport colour through `--c`. Summary cards use `--rd-sport` by default. For mixed sports, the forecast view owner can optionally supply the existing per-event `--c` custom property on `.forecast-card`. CSS cannot reliably derive it from a translated league name.

The integration owner handles imports and tokens. Screen styles, shared controls, global print isolation and the code that opens panels stay with their existing owners. This covers browser printing and Save as PDF. The separate generated PDF and share workflows are unchanged.

[390 px print preview](../screenshots/report-print/nhl-390.png) · [1440 px print preview](../screenshots/report-print/nhl-1440.png)
