# Checkout, funding and swap

Stylesheet: `web/src/redesign/checkout.css`. Appearance only: no TSX, wording, price, state or handler changed.

The look: a payment sheet that reads top to bottom as numbered steps. The amount never leaves the screen, networks are
picked by their own marks, and nothing that can cost money is set in small grey text.

## Selectors restyled

Every selector starts at `#root` and names something only this surface has, so it outranks the shared rules in any
import order. All of it sits in `@media screen`; the print rules are untouched.

| Surface | Hook | What changed, and why |
| --- | --- | --- |
| `AtomicCheckout`, `Checkout`, `EscrowCheckout`, `EscrowPreview` | `.sheet.wide` (used by these four dialogs alone) | 620 px sheet with an accent edge. The heading, which carries the amount, is sticky, so the price stays visible while scrolling. |
| Steps | direct children `section[aria-labelledby$="-sel"]`, `dl.facts`, `.check`, `section[aria-labelledby="fund-order"]` | Panels numbered with a CSS counter: events, price, consent, then approval or funding. Numbers have empty alternative text. Dialogs that already contain `.stages` skip this, so two number series never compete. |
| Price | first row of the direct-child `dl.facts` | 28 to 36 px in `--rd-data`. |
| Approval | `dl.approve-facts` | Blue edge; network and exact allowance in display type; full spender address in view. |
| Final terms | `[aria-labelledby="ac-h"] > dl.facts ~ p.fine`, last line of `co-h`, plain paragraph of `esc-pv`, `details.terms` | Was 13 px grey. Now 15 px full-colour text on an amber-railed block directly under the price. See the first hook below. |
| Notices | `.note`, `.warn`, `.err`, `.ok` inside the three surfaces | Coloured rail, tint and a "!" mark, so meaning does not rest on colour. Body text is full contrast. |
| Transfer steps | `.stages`, `.stage`, `.pip` | The dot becomes a number, then a check when done, joined by a line. The active step has a halo. |
| After payment | `[aria-labelledby="ac-h"] .wizard` | Drawing reduced from 168 to 64 px beside its status line. |
| `NetworkPicker` | `[role="group"]:has(> .chip > img)` | Two-by-two grid; the selection has an edge, a tint and a check. The marks have no size, colour or filter applied. |
| `OrderFunding`, `EthFunding`, `SolFunding` | `section[aria-labelledby="fund-order"]` | "You pay" leads each quote. Amounts may wrap before the unit, never inside the digits. |
| `ConnectSheet` | `.wallet-sheet` | 60 px rows; the "never asks for a seed phrase" line is framed. Wallet marks and the QR code are untouched. |
| `#/swap`, `NetworkSwap` | `.swap-wrap` | Networks beside the swap from 1000 px, stacked below. Large amounts, a round direction button on the seam, "Minimum received" emphasised, the estimate not drawn as an editable field. |
| `ActivationCard`, `DeploymentCard` | `.card[aria-labelledby="act-h"]`, `"dep-h"` | Contract facts in one panel. |
| Transfer histories | `details.card > .field:has(a[href*="chaindefuser"])` | Rows separated by hairlines. |

Private properties: `--co-line` (control edges), `--co-tint` (selected), `--co-tone` (notice colour), `--co-in` (step indent).
`--rd-gold` is not used: it belongs to BEST PICK.

## Left to others

- `base.css`: button colours and radius, slippage chip colours, the tier table (`tiers.tsx`), tags, badges, plain cards, the backdrop.
  This file only sets the size of buttons inside its own surfaces.
- Header: `.acct` and `.acct-menu` (`AccountControl` in `wallet.tsx`).
- My Research and admin: `EscrowOrders`, `EscrowOrderRow`, `.reserve-line`, `EscrowLedger`.
- The `#/swap` page heading and lede.

## Attributes a TSX file should gain

None is needed for this stylesheet to work. Each would allow a more exact rule.

1. `atomic.tsx:614`, the "Payment is final…" paragraph: `data-terms="final"`. It is a plain `p.fine` between two optional
   ones, so CSS cannot tell it from "Admission check passed" or the delivery estimate. The whole run is framed as one
   block instead. With the attribute, that sentence alone could carry the warning.
2. `networkSwap.tsx:68`, the quote `<output>`: `data-state="error"` when no quote is available. Today an estimate and an
   error look the same.
3. `escrow.tsx`, the `EscrowLedger` section: `aria-labelledby` with an id on its heading. It has no hook of its own.
4. `networkPicker.tsx:12`: the inline `minHeight: 40` could go. Padding already brings each button above 44 px.

## Screenshots

`docs/redesign/screenshots/checkout/`, each at 390 and 1440 px. They show the real components with test data and
read-only stubs: "Test side A", the balances, quotes and addresses are not real. The page background, header and button
green are today's look, because `base.css` and the other pieces are not in this checkout.

| File | State |
| --- | --- |
| `approve` | Exact approval, consent given |
| `fundbase` | Paying with ETH from Base |
| `closed` | Payment closed, no wallet |
| `steps` | Transfer steps of `Checkout`; done and active set by hand for the picture |
| `paid` | Order already paid, waiting for the Swarm |
| `wallet` | Wallet chooser |
| `swap` | Swap with a high price impact warning |
| `bridge` | Swap from another network, no quote available |
