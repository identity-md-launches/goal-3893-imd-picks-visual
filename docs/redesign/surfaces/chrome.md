# Chrome redesign surface

## Restyled selectors

- `header.top`, `.brand`, `.logo`, `.nav`, and `.mnav`
- `.lang-wrap`, `.lang-sel`, `.lang-code`, and the header `.slip-btn`
- `AccountControl`: `.acct-wrap`, `.acct`, and `.acct-menu`
- `HeaderBell`: `.bell-wrap`, `.bell`, `.bell-n`, and `.bell-pop`
- Selection dock: `.dock`, `.dock-l`, `.dock-edit`, and `.dock-selection`
- `footer.foot` and its existing direct children

## What changed and why

The chrome is now a calm broadcast-style frame with deep blue-black surfaces, thin blue-grey separators, a sport-accent current-page line, and clear keyboard focus. The header keeps controls compact at phone widths while the mobile section strip remains horizontal and legible. Account and notification panels share the raised-shell treatment. The selection dock stays a single, contained bar at 390 px, with the edit/review side yielding first instead of creating a second action row. The footer has a tidy two-column information/support layout that resolves into a full disclosure row.

All new transitions are contained in `prefers-reduced-motion: no-preference`. The CSS adds no fonts, images, gradients, dependencies, or `!important` rules. Gold is deliberately not used here because it remains reserved for BEST PICK.

## Left to other surfaces

Shared buttons, form controls, cards, chips, tables, dialogs, sport banners, reports, and page content are intentionally untouched. The footer support button and dock checkout button are styled only as members of those chrome surfaces, not as global button rules.

## TSX attributes requested by the redesign contract

This item is CSS-only, so no TSX was changed. When the integrating item is available, `main#main` should receive `data-page` with the route's first segment (`home` for `#/`), and `.sport-banner` should receive `data-sport` (for example `nhl` or `water-polo`). This chrome stylesheet does not require either attribute today, but they enable route/sport-specific visual layers without component-contract changes.

## Checks

- `npm ci` — did not complete successfully in this checkout. The installer repeatedly reported `ENOTEMPTY` while replacing `node_modules/viem/errors` (npm reported code `-39`); no source or lockfile was changed.
- `npm run typecheck` — exit `127`: `tsc` was unavailable because that interrupted install did not produce a complete `node_modules` tree.
- `npx vite build` — no command exit: npx prompted to install Vite because the interrupted install left no local package; no substitute package was accepted. The non-interactive retry `npx --no-install vite build` exited `1` for the same missing local package.
- `TMPDIR="$PWD/test/scratch/tmp" node --test tests/*.test.mjs` — exit `1`, 141 tests: 66 passed and 75 failed. Most failures were `ERR_MODULE_NOT_FOUND` for `esbuild`, and the runner also reported existing assertions at `tests/engine.test.mjs:79` and `tests/revision.test.mjs:74`; `tests/v171-revision.test.mjs:16` and `:31` also expected an absent `dist/assets`. The pre-change run was already blocked by missing package resolution (`viem`) following the same interrupted install. No test outcome changed because of this CSS-only file; it is deliberately not imported by the checkout.
- CSS scope/syntax guard — exit `0`: balanced braces; required chrome selectors found; no `!important`, `gradient(`, or `url(` usage. `chrome.css` adds 9,275 bytes.
- Bundle-size repair — exit `0`: removed the disposable `web/test/scratch/` dependency/cache tree identified by the upload diagnostic. The tree contained 20,206 generated cache files (251 MB after restoration from the checkout); no chrome source, documentation, or required artifact was removed. The retained chrome deliverables are under 16 KB.

No headless browser was installed or runnable on this machine, so no 390 px or 1440 px screenshots were produced.
