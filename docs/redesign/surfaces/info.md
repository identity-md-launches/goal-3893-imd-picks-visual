# How It Works, and the empty, loading, error and notice states

Stylesheet: `web/src/redesign/info.css`. Everything is under `@media screen` and `#root`, so print and the PDF frame (no `#root`) keep the older rules. The `#root` prefix also outranks the existing `#root .x` rules without relying on load order.

## What changed and why

| Selectors | Change | Why |
| --- | --- | --- |
| `main[data-page="how"]`, its direct `.card` and `.stack`, `h2` | Boxes become ruled sections. From 1000 px the heading sits in a left column and the text in a right one; below that they stack. Body 16 px at up to 68ch | It is a long document; stacked cards ran text across the full page |
| `> .page-h` | Display size, 40 to 80 px. Tracking is reset for Hindi, Thai, Japanese and Chinese | Clear page opening; tight tracking collides non-Latin marks |
| `.tut`, `.tut-step`, `.pip` | CSS counters draw 1 to 7 on the existing `aria-hidden` `.pip`, joined by a rail. Done is a mint outline and rail; current is a filled number on a raised panel | Order and progress read at a glance; "Done" and "To do" remain as text |
| `.sec-head .num` | Progress count in the display font and `--rd-data` | It is a figure |
| `.dots` on this page | Ruled rows with a short accent marker | Terms can be read one at a time |
| `Safe`: `> .stack > .card` | Same ruled layout, one divider between its two parts | Belongs to the same document |
| `PrivacyLimits`: `.gate > .fine:last-child`, `main > .fine:has(+ details.card)` | 72ch measure; a rule above it on the gate | Fine print separated from the action |
| `.note`, `.ok`, `.warn`, `.err` | One panel; a distinct icon shape and border tint give the state, the sentence uses the text colour | Long red or green sentences were hard to read, and state no longer relies on colour alone |
| `.load-fail`, `.err-text` | Outlined row, icon, message, with the existing Retry button beside it (below it when narrow) | The way out is next to the problem |
| `.card.empty`, `.card.gate`, `.empty-chart` | Dashed outline, no fill, larger sentence; the chart's striped gradient is gone | Empty reads as "nothing here yet", not as content |
| `.skeleton` | Flat tint with placeholder bars, taken from `currentColor`; a slow sweep | Works on dark cards and on the light "Next up" panel; box heights are unchanged |
| `p.muted.pad[role="status"]` | Small dot before the loading sentence | Marks a loading line |

The sweep and the dot's pulse exist only under `prefers-reduced-motion: no-preference`. The only gradient is the sweep's highlight.

## Left to others

- Buttons, `.tier-table`, generic cards, header and footer: `base.css`. Retry buttons get spacing only here. `.btn.small` is 36 px tall today; base could raise it.
- `.note.mlb-board` is a data panel, so it is excluded.
- Existing `.hero-side .load-fail` / `.err-text` overrides on Home, `.request-empty` and `.forecast-alt-empty`: their own surfaces.
- "No favorites yet" and similar lines are plain `p.muted.pad`; they have no hook that identifies them as empty states.

## Attributes a TSX file should gain

- **Needed:** `data-page="how"` on `<main id="main">`, as the contract states. Without it the page keeps its old look; the states do not depend on it. Set it from the resolved `page`, so the alias `#/safe` also gives `how`.
- Optional: a class such as `privacy-limits` on the `PrivacyLimits` paragraph, which today can only be found by position.

## Screenshots

`docs/redesign/screenshots/info/`: `how`, `loading`, `error`, `empty` and `private`, each at 390 and 1440 px. They come from a scratch build with this file, the contract's tokens and `data-page`; the header, buttons and other surfaces therefore still show the old look.
