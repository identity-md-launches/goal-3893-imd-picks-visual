# IMD PICKS homepage

The stylesheet is screen-only. Import `web/src/redesign/homepage.css` once in the shared redesign entry point. It uses the shared `--rd-*` tokens. The existing `#root #main.editorial-home` scope distinguishes Home from sports and report pages and has enough specificity to override the earlier screen styles in either order. No TSX change or new attribute is required. The planned `data-page="home"` can coexist with the route class.

## Treatment

- `.arena-strip`, `.arena-eyebrow`, `.sec-head` and `.experience-link` establish the section rhythm. Compact mono labels and mint links leave room for larger display headings.
- `.arena-cover`, `.hero-img`, `.hero::after`, `.hero-copy`, `.hero-tagline`, `.lede`, `.hero-specs` and `.practice-link` use the existing responsive hockey photography. A solid translucent cutaway protects the headline while keeping the player in full color. The mobile copy overlaps the lower photo edge. Practice stays in a small corner link.
- `.hero-side`, `.hs-list`, `.hs-row` and `.hs-footer` move Next up below the action. The scoreboard can contract for a short status message. The existing responsive limit on visible fixtures is unchanged.
- `.gallery`, `.sport-tiles`, `.tile`, `.tile-art`, `.tile-sport-mark`, `.tile-name` and `.tile-arrow` create portrait covers with room for wrapping names. The arrow clears the label. The rail retains native scrolling and controls. Hover zoom requires a hover-capable device with no reduced-motion preference.
- `.report-experience`, `.experience-intro`, `.pitch-diagram`, `.experience-feature` and `.feature-number` pair an ice-blue field drawing with a numbered dark reading guide. No gold is used.
- `.arena-pricing`, `.arena-tiers` and `.arena-tier-*` present equal tiers in one ruled comparison that stacks into rows on small screens. `.arena-how .steps` uses open columns and oversized step numbers. Home's `.chart-grid` headings and `.facts` separate labels from blue tabular values and allow long values to wrap.
- MobilePick actually renders on Picks. Only the existing `.mobile-picks > .mobile-pick` row and its disclosure, league and name are addressed there. Expanded state uses the existing `aria-expanded`.

## Boundaries

Shared controls, card defaults, chips, tables, dialogs, the site shell, event cards, matchups, actual reports and checkout remain with their owners. The homepage passes local palette values through legacy color variables for inherited surfaces. Gallery controls and links get focus treatment within this surface. No asset, text, route, price or state changes.

[390 px capture](../screenshots/homepage/390.png) · [1440 px capture](../screenshots/homepage/1440.png)

Captures use a scratch entry with the token contract and this stylesheet alone over the existing app. External requests were blocked in Chromium, so the schedule and research states reflect unavailable services. Shared redesign work is absent.
