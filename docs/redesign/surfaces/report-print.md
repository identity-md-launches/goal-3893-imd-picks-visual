# Browser printing for IMD PICKS

The print palette in `web/src/redesign/tokens.css` uses `--rd-ink` for white paper. The report now sets `--text` directly to **#060B14**. The title, selections, explanation, header rule and primary outline share that foreground. The BEST PICK label stays green (#00664F), probability stays blue (#164E84) and risk stays brown (#814900). The outline distinguishes the pick without relying on a background fill.

[Before on A4](../screenshots/report-print/before-recovered-compact-A4-p1.webp) · [After on A4](../screenshots/report-print/recovered-compact-A4-p1.webp) · [Alternatives on Letter](../screenshots/report-print/recovered-compact-Letter-p2.webp) · [Expanded research](../screenshots/report-print/recovered-expanded-A4-p8.webp)

## Pagination

The printer selects the sheet size with 14 mm margins. Forecast cards precede the full ranking. The primary selection, probability, confidence and risk, quoted odds, explanation and available alternative stay on the same sheet. The existing component chooses the wording, including “Primary Swarm prediction” on multi-event fixtures.

Expanded board entries request a single fragment. Multi-page research can continue across sheets between picks, verdicts, research rows and source entries. Alternative lists use block flow so a bar cannot land on the preceding label at a grid break. Recovery details stay together. Compact spacing removes the empty trailing sheet seen on Letter with the mixed fixture.

The same print layer darkens header, footer, price-tier, warning and failure text. The navigation can wrap on paper. Screen styles, browser print handlers and the separate generated PDF/share workflow are unchanged.

## Chromium print checks

Chromium 158.0.8127.0, English, portrait, scale 1, print backgrounds on, browser headers and footers off. The screen and print media checks used 390, 768 and 1440 CSS px by 960. PDFs started from the 1440 px viewport and repaginated to the selected sheet.

| Input | Compact A4 | Compact Letter | Expanded A4 | Expanded Letter |
| --- | ---: | ---: | ---: | ---: |
| [Recovered](../screenshots/report-print/recovered-compact-A4-all.jpg) | 3 | 3 | 38 | 40 |
| [NHL](../screenshots/report-print/nhl-expanded-A4-all.jpg) | 3 | 3 | 44 | 47 |
| [Tennis](../screenshots/report-print/tennis-expanded-A4-all.jpg) | 3 | 3 | 25 | 26 |
| [Mixed](../screenshots/report-print/14-expanded-Letter-all.jpg) | 6 | 6 | 53 | 56 |

- Open `#/recovered/2ca87b37-1f36-4fad-a9c5-abc236b42cdf` for the bundled preliminary report. Print once at default disclosure state and again with Complete Swarm analysis, all nested disclosures and Recovery details open.
- Fixture replay used the app’s `buildDoc` and `ReportDashboard` with the production CSS bundle. Inputs under `web/tests/fixtures/` were `real-nhl-4.report.md`, `real-tennis-4.report.md` and `report-14.fixture.md`. The mixed fixture reports 13 readable events out of 14. Expansion includes the original text and the report-only printing state.
- On both paper sizes, empty `#/picks`, disconnected `#/mine` and the offline error on `#/record` each took one page. The default `#/how` tutorial and disclosures took three.
- [Page images](../screenshots/report-print/) use the input, disclosure state and sheet size in each name. The numbered lossless WebP images show individual sheets. The JPGs show every sheet in reading order. [Screen review](../screenshots/report-print/viewport-review.webp) shows the three viewport widths from left to right.

All 371 sheets had extracted text. The PDF checks found no text outside the page safety bounds and no forecast whose label, probability, explanation and alternative markers appeared on separate pages. Dense source tables can wrap mid-word. These measurements cover the bundled samples in Chromium. Other engines, physical printers and custom print settings remain untested.
