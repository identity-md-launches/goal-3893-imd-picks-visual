# Surface: selection builder

File: `web/src/redesign/builder.css` (14,681 bytes, new). Appearance only. No TSX, logic, wording, route or data change.

Components covered: `Slip` and `RemovePick` (`games.tsx`), `Picks` at `#/picks` (`main.tsx`), `StakePage` at `#/stake`
(`stakePage.tsx`), `TierTable` and `PayTerms` (`tiers.tsx`).

## Approach

- **Order-independent.** Every selector starts at `#main` (`<main id="main">`). That outranks the older rules for these
  classes (`styles.css`, `sports-surfaces.css` `main .slip …`, `researchRequest.css` `.stake-unlisted`) whatever order the
  sheets load in. No `!important`.
- **Tokens only.** Colours come from the `--rd-*` contract and the `styles.css` tokens (`--muted`, `--font-body`). Four
  local helpers sit on `#main`, all prefixed `--bd-`: `--bd-pad` (the slip's padding, which also places the notches),
  `--bd-edge` (a `color-mix` of `--rd-data` and `--rd-hair` that keeps field and remove-button borders at 3:1 or better),
  `--bd-line` (row dividers) and `--bd-soft` (`#C9D4E3`, secondary text).
- No new image, font or gradient. Gold is not used: it is for BEST PICK only.

## Selectors restyled, what changed and why

| Selector(s) | Change | Why |
|---|---|---|
| `.slip` | `--rd-surface` panel, hairline border, a 3px `--rd-sport` top edge, `--rd-r` radius, `--rd-shadow` | Makes the slip read as a ticket in the current sport's colour |
| `.slip-head h2`, `.slip-count` | Display-font title. The count ("5 of 14") is a `--rd-data` pill with tabular numbers | The count out of 14 is easy to spot at a glance |
| `.slip .meter`, `.meter span` | 6px track on `--rd-raised`, fill in `--rd-sport`. The width transition only runs under `prefers-reduced-motion: no-preference` | Fill level matches the count. Respects the motion rule |
| `.slip-list`, `.slip-game`, `.slip-info` (`.league`, `.block`, `.fine`) | Rows divided by dashed hairlines, with a sport-coloured rule on the left. League in small uppercase muted text, event name in 600 white | Lines up like legs on a betting ticket |
| `.slip-game.stale` | No longer faded with `opacity .6`. Dashed `--rd-low` left rule, the event name struck through in `--rd-low`, the status line in `--rd-low` | A left-out pick stays readable (AA) and is still clearly marked |
| `.remove-pick` (RemovePick, in the slip and on My Picks cards) | Transparent 44×44 minimum button: `--bd-edge` border, `--rd-low` text, low-tint hover/active | Each pick has a visible, quiet remove control that does not compete with the primary action |
| `.slip-tools`, `.q-field textarea`, `.save-row` | Token colours, `--rd-ink` field, `nowrap` on "Clear all", a divider above the save row | Consistency |
| `.slip .price` + `::before/::after` | 2px dashed perforation with two punched notches. The label is uppercase | The tear line splits the picks from what they cost |
| `.slip .total` | Display font, 1.9–2.35rem, 700, `--rd-data`, tabular | The total is unmistakable |
| `.slip .btn.primary.block` | Full width, 52px tall, 12px radius, 700. Colour is left to `base.css` | Gives the slip one clear primary action |
| `.tiers`, `.tier-table` (caption, `th`, `td`, `tr.on`) | Tier rows are hairline pills on `--rd-ink`. The current tier (`tr.on`, `aria-current`) gets a `--rd-data` border, a tinted fill, an inset 3px bar, white text and a `--rd-data` price. Tier labels do not wrap | The current price tier is unmistakable |
| `.tiers > p.fine` | Lighter `--bd-soft` | The next-tier hint is readable |
| `details.terms` (PayTerms) | `--rd-ink` box, white summary, a CSS chevron in `--rd-data` that rotates when open, native marker hidden | A clear disclosure that stays restrained |
| `.pick-row`, `.pick-row h3`, `.mobile-picks`, `.mobile-pick`, `.pick-disclosure .pick-name`, `.pick-disclosure::after` | Display-font card titles. The phone list is a ticket panel (sport-coloured left edge, dashed dividers). Chevron in `--rd-data` | My Picks looks like the slip |
| `.stake-page`, `.stake-heading`, `.stake-box`, `.stake-box` fields, `.stake-reference`, `.stake-unlisted` | Token surfaces and radii, display-font headings, `--rd-ink` fields with 3:1 borders. The reference callout has a `--rd-data` edge | Replaces the page's hard-coded hex colours with the shared palette |
| `.stake-unlisted .btn.primary` | Drawn as an outlined button on this page only | So "Review & order report" is the page's one filled action |
| `.stake-section-title > span` | "n / m ready" as a `--rd-data` count pill | Mirrors the slip count |
| `.stake-item` + `.stake-ready` / `.stake-closed` / `.stake-excluded` (others = needs input) | Ticket rows on `--rd-ink`. The left edge shows state: `--rd-high` ready, `--rd-mid` needs input, dashed `--rd-low` closed or excluded | State can be read at a glance |
| `.stake-check input`, `.stake-choice`, `.stake-x` | Checkbox `accent-color` `--rd-high`. Pick text in `--rd-high`. The remove × matches RemovePick (button font now set explicitly) | Consistent with RemovePick |
| `.stake-order`, `.stake-price`, `.stake-order .stake-actions .btn.primary` | Ticket stub: `--rd-sport` top edge, dashed perforation under the title, price large in `--rd-data`, 52px primary | Tier price and the one action stand out |
| `:focus-visible` inside all of the above | 2px solid `--rd-data` outline, 2px offset | Visible focus on every control |
| `@media (max-width: 699px)` | `--bd-pad` 16px (the notches follow), tighter rows, full-width stake actions | Fits 390px with no horizontal overflow (measured) |
| `@media (prefers-reduced-motion: no-preference)` | Meter width transition, a 4px fade-up as rows enter, colour transitions on remove buttons and the chevron | Motion only when the user allows it |

## Left to others

- **`base.css`:** the colours of `.btn`, `.btn.primary`, `.btn.ghost`, `.linkish`, generic inputs (the save-row input),
  `.card` (My Picks cards and `.card.empty`), `.note` / `.note.warn` / `.note.err` inside the slip, `.check`, `.page-h`,
  `.matchup` / `.facts` inside My Picks cards, and `.countdown` colours.
- **Shell/header item:** the `.dock` and `.dock-selection` (the phone selection bar, also shown on `#/picks`), the header
  `.slip-btn` pill, `.layout` / `.aside` grid widths (shared with `#/sports`).
- **Research-request item:** `.stake-unlisted` keeps its layout, and only its colours are set here. The research dialog
  it opens is not touched.

## Attributes a TSX file could gain (optional, not required)

- None are required. `--rd-sport` is used as-is, so the slip follows whatever sport accent the shell sets.
- Nice to have: `data-state` on `.slip-game` (`ready|stale|closed`), so "closed" and "starts too soon" could be styled
  differently. Today both are only `.stale`.
