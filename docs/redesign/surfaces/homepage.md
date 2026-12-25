# IMD PICKS homepage

The stylesheet is screen-only. `web/src/redesign/index.ts` loads it, alongside every other partial in this folder, through an eager glob after `tokens.css` and `base.css`; nothing here is a standalone or isolated sheet. It uses the shared `--rd-*` tokens. The existing `#root #main.editorial-home` scope distinguishes Home from sports and report pages and has enough specificity to override the earlier screen styles in either order. No TSX change or new attribute is required. The planned `data-page="home"` can coexist with the route class.

## Treatment

- `.arena-strip`, `.arena-eyebrow`, `.sec-head` and `.experience-link` establish the section rhythm. Compact mono labels and mint links leave room for larger display headings.
- `.arena-cover`, `.hero-img`, `.hero::after`, `.hero-copy`, `.hero-tagline`, `.lede`, `.hero-specs` and `.practice-link` use the real `swarm-ice.webp` / `swarm-ice-mobile.webp` hockey photography (1800×750 and 850×572, the dimensions the markup already declares). A solid translucent cutaway protects the headline while keeping the player in full color; the clip-path boundary sits over the photo's dark negative space, not the goaltender. The mobile copy overlaps the lower photo edge. Practice stays in a small corner link. Between 651 and 999px the photo is positioned at 53% so the goaltender's mask, torso and back all sit right of the cutaway. The lede does not hyphenate.
- At ≤650px the legacy `.hero-img` rule in `editorial.css` carries its own fixed `aspect-ratio: 2/1`, shorter than this surface's `.hero-art { height: 72vw }` frame for the real mobile photo (≈1.49:1). Left unaddressed, the image would render short and leave a bare gap before the overlapping copy panel. `.hero-img` here is given `height: 100%; aspect-ratio: auto` so it fills the frame and `object-fit: cover` (inherited, never touched here) crops it properly instead.
- `.hero-side`, `.hs-list`, `.hs-row` and `.hs-footer` move Next up below the action. The scoreboard can contract for a short status message. The existing responsive limit on visible fixtures is unchanged. Monogram fallbacks and the retry button use the shared raised surface and field outline instead of the legacy pale green.
- `.gallery`, `.sport-tiles`, `.tile`, `.tile-art`, `.tile-sport-mark`, `.tile-name` and `.tile-arrow` create portrait covers with room for wrapping names. The arrow clears the label. Each list item is an inline-size container and the caption is sized from it (`8.8cqi`), so names such as Motorsports are not split mid-word. `sports.css` sets the photo-above-caption layout and the per-sport accents; UFC and Volleyball take the `tokens.css` accents here because the yellows in `sports.css` read as gold. The rail retains native scrolling and controls. Hover zoom requires a hover-capable device with no reduced-motion preference.
- `.report-experience`, `.experience-intro`, `.pitch-diagram`, `.experience-feature` and `.feature-number` pair an ice-blue field drawing with a numbered dark reading guide. No gold is used.
- `.arena-pricing`, `.arena-tiers` and `.arena-tier-*` present equal tiers in one ruled comparison that stacks into rows on small screens. `.arena-how .steps` uses open columns and oversized step numbers. Home's `.chart-grid` headings and `.facts` separate labels from blue tabular values and allow long values to wrap.
- MobilePick actually renders on Picks. Only the existing `.mobile-picks > .mobile-pick` row and its disclosure, league and name are addressed there. Expanded state uses the existing `aria-expanded`.

## Boundaries

Shared controls, card defaults, chips, tables, dialogs, the site shell, event cards, matchups, actual reports and checkout remain with their owners. The homepage passes local palette values through legacy color variables for inherited surfaces. Gallery controls and links get focus treatment within this surface. No asset, text, route, price or state changes.

## Captures

Production build, every redesign sheet loaded, headless Chromium 161, full page. No external request was allowed.

| State | Files in `../screenshots/homepage/` |
|---|---|
| Genuine offline error states | [390](../screenshots/homepage/390.png) · [768](../screenshots/homepage/768.png) · [1440](../screenshots/homepage/1440.png) |
| Replayed events | [390](../screenshots/homepage/390-replayed-events.png) · [768](../screenshots/homepage/768-replayed-events.png) · [1000](../screenshots/homepage/1000-replayed-events.png) · [1440](../screenshots/homepage/1440-replayed-events.png) |

The replayed captures show the four NHL events of `web/public/recovered/2ca87b37-1f36-4fad-a9c5-abc236b42cdf/manifest.json` (labels, ESPN ids and start times), answered as an ESPN scoreboard with the browser clock fixed at 2026-12-02T12:00Z. They are past events, not a current schedule. The record holds no logos or odds, so monograms and "No bookmaker line yet" are the app's own fallbacks.
