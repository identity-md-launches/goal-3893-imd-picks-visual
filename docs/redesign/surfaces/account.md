# Surface: account (dashboard, history, receipts, notifications)

File: `web/src/redesign/account.css` (5626 bytes). Nothing imports it yet; the redesign layer's loader adds it after every existing stylesheet.

## Selectors restyled
All are scoped to `main[data-page="mine"]` or `main[data-page="research"]` (#/mine and #/research render Dashboard, MyResearch and ResearchIndex), except the bell, which sits in the header on every page.
- `.page-h`: display font (`--rd-display`), tighter tracking.
- `.stats > *`, `.stats .num`: the dashboard summary becomes surface tiles with a sport-accent top rule and tabular `--rd-data` figures.
- `ul.history`, `.history > .hist-row`, `.hist-main` and its `span`/`.fine`, `.hist-row .badge`, `.paid-report`: report and escrow history become scannable rows. A left status rule is coloured from the existing badge with `:has(.badge.s1|s2|s3)` (high, mid, low). The rows get pill status badges, tabular dates, a raised hover and a visible `:focus-visible` outline on the row link.
- `.card:has(> .ledger)`, `.ledger > li`: Receipt (and any ledger card on these pages) looks like a document: an uppercase caption with a rule under it, dotted line items, monospace tx hashes and wrapping small print.
- `.bell-wrap .bell`, `.bell-n`, `.bell-pop`, `.bell-pop .ledger > li`: notification bell hover and focus state, low-colour count, raised panel with dividers.
- Only under `prefers-reduced-motion: no-preference`: row colour transitions and a 150 ms fade-in for the panel.

## Why
A clear summary on top, history that scans at a glance by status, and receipts that read as records. Every colour comes from the shared tokens, with fallbacks. Text is #EAF1FB or #A9B8CC on #0F1A2B (both above AA). There are no gradients, images, fonts or `!important`. A breakpoint at 639.98px covers 390 px. The selectors are more specific than those in styles.css, so the result does not depend on load order.

## Left to others
`.btn`, `.card` base, `.badge` base colours, `.note`, `.facts`, `.sheet*` dialogs (escrow) and `.check` belong to base.css. The header layout belongs to the header item.

## Attributes a TSX file could gain (not required)
- `data-status` on `.hist-row` (pages.tsx AnalysisRow/OrderList, escrow.tsx), so the rule would not need `:has()`.
- `data-sport` on history rows, to give each row a sport accent.
- A `receipt` class on the Receipt card (pages.tsx:148) instead of `:has(> .ledger)`.
