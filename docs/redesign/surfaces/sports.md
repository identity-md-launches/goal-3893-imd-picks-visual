# Sports discovery

The screen styles in `web/src/redesign/sports.css` use the existing sports photography and fonts. No component, content, route, data or asset changes are included.

## Integration

- In `main.tsx`, give `main#main` the first route segment as `data-page`. This must remain `sports` on a sport deep link.
- In `sportBanner.tsx`, give the banner section `data-sport` from the active filter, preferably the catalogue ID from `findCategory(sport)?.id` with a lowercase, hyphenated label fallback. For example, use `nhl` and `water-polo`. Update it on chip and finder changes. The sheet also accepts legacy NBA, NFL, MLB, UFC, hockey and soccer slugs.
- The shared entry point should include the redesign sheet and root tokens. This checkout has neither hook wired. Only the isolated preview included those changes.

## Scope

- `main:has(.sport-banner[data-sport="…"])` sets `--rd-sport` for all 93 catalogue IDs, including retired KHL without changing discoverability. The mapping follows each category's `sportId` through `SPORTS20` and the league overrides in `SPORT_COLOR`. Related categories share their source palette. All, Favorites and unknown labels inherit the root accent.
- Under `#main[data-page="sports"]`, the banner uses `.sport-banner-art` and `.sport-banner-grid` for an angled photo edge. A solid field keeps the title and Live scores link readable across crops. The eyebrow, brand, and live indicator carry the accent. The wider NBA crop keeps the ball in frame. Existing mobile sources, image error handling and compact phone layout remain in use.
- `.games .filters`, `.picker-bar`, `.picker-menu`, `.picker-groups`, `.picker-options`, `.picker-suggestions` and the sport strip's pressed chips carry the selected color through discovery. A lighter tint keeps dark type readable for red sports. The search occupies its own row when the panel is narrow. Scroll padding leaves space for keyboard outlines. Finder transitions require no motion preference.
- `#main details.coverage` and its `.cov-*` descendants target CoveragePanel, currently nested in operator diagnostics in `pages.tsx`. The disclosure, feed status, notes, source links and timestamps have distinct treatments. Each row keeps its inline sport color and existing status text. No panel was added to the sports route.

Shared button, field, card, chip, table and dialog defaults stay with base.css. The shell, fixture list, selection, calendar, live scores, reports, print and checkout belong to other surfaces. The screenshots show this sheet against the existing shell, with external requests blocked.
