# IMD PICKS visual handoff

The review input is goal snapshot `c7f8eb9`. Nothing was merged into the original repository or deployed. **Production requires explicit owner approval.** The goal write-up carries the review revision and preview details.

## What changed on screen

| Surface | Presentation changes |
| --- | --- |
| Shared frame | Midnight backgrounds, mint controls, self-hosted Archivo headings, visible focus, responsive navigation, notification panels and selection dock. See the [design system](DESIGN-SYSTEM.md). |
| Home and sports | Photography frames the lead story and sport tiles. Banner crops, accents and finder treatments vary by sport while retaining the existing logos. |
| Events and selection | Calendar controls, score rows, matchup cards, selected states, My Picks and Stake tickets separate event details from totals and deadlines. |
| Research and accounts | Request fields, dialogs, validation and progress states share the same controls. Dashboard rows, history, receipts and settings use wrapping labels and aligned figures. |
| Record and information | Chart labels, tier tables, public text, restricted views and unavailable states use the shared type and spacing. |
| Reports | Gold marks BEST PICK. Sport accents, alternatives, probability, confidence, risk, odds and explanations have separate visual treatments. Browser print uses a dedicated sheet. |
| Checkout | Sheet layout, fee rows, warnings, wallet chooser, swap and funding steps use the shared palette and responsive spacing. |

The canvas PDF code in `web/src/reportpdf.ts` and `web/src/dashboardPdf.ts` is untouched. Both Git blob IDs match the original. Browser print and Save as PDF exercise a different path.

## Application patch boundary

Compared with `AgentStewLC/launch-3500-imd-picks-complete` at `b2e82a918815eb99d7a93784fee0af4e02c189f2`, the application patch contains [the redesign layer](../../web/src/redesign/) (entry, 14 sheets, font and licence), 17 WebP replacements, [the standalone photo credits](../../web/public/photo-credits.html) and the four TSX files below. The credits page lists photographers, sources and licences. See also the [asset notes](credits/).

The 17 files under `web/public/img/` are `badminton.webp`, `darts.webp`, `football.webp`, `golf.webp`, `handball.webp`, `motorsports.webp`, `nba.webp`, `nfl.webp`, `nhl.webp`, `rugby.webp`, `snooker.webp`, `swarm-ice-mobile.webp`, `swarm-ice.webp`, `table-tennis.webp`, `ufc.webp`, `volleyball.webp` and `water-polo.webp`.

These are all six resulting source lines. The import follows the legacy stylesheets. The attributes expose existing values to CSS.

`web/src/main.tsx` · 35, 325

~~~tsx
import "./redesign/index";
~~~

~~~tsx
      <main id="main" data-page={page.slice(2).split(/[/?]/)[0] || "home"} className={page === "#/" ? "wrap editorial-home" : "wrap"} tabIndex={-1}>
~~~

`web/src/sportBanner.tsx` · 26

~~~tsx
    data-sport={sport.toLowerCase().replace(/\s+/g, "-")} aria-labelledby={headingId} style={{ "--banner-focus": focus, "--banner-mobile-focus": hockey ? "50% 35%" : focus } as CSSProperties}>
~~~

`web/src/pages.tsx` · 706

~~~tsx
    <li className="card pick" data-league={g.league}>
~~~

`web/src/forecastCardsView.tsx` · 82, 98

~~~tsx
      <li className="forecast-card" key={id} id={cardId + i} tabIndex={-1} data-league={row.e.league}>
~~~

~~~tsx
          <div className="forecast-meta" data-confidence={pick?.confidence} data-risk={pick?.risk}>
~~~

## Apply to a new review branch

Start in a clean clone of the original repository. Set `GOAL` to the separate, reviewed goal checkout and `REV` to the revision in the goal write-up. In Bash, stop on any error.

~~~bash
set -euo pipefail
git switch -c review/imd-picks-visual b2e82a918815eb99d7a93784fee0af4e02c189f2
files=(
  web/src/redesign
  web/src/{main,sportBanner,pages,forecastCardsView}.tsx
  web/public/photo-credits.html
  web/public/img/{badminton,darts,football,golf,handball,motorsports,nba,nfl,nhl,rugby,snooker,swarm-ice-mobile,swarm-ice,table-tennis,ufc,volleyball,water-polo}.webp
  docs/redesign
)
git -C "$GOAL" archive "$REV" -- "${files[@]}" | tar -xf -
git add -- "${files[@]}"
git diff --cached --stat
git diff --cached -- web/src/*.tsx
~~~

Verify the six lines above before committing on the review branch. Transfer only the listed paths. A mirror-wide diff would remove original files, including contracts and deployment material. Keep the original dependencies, configuration and worker files. In `web/`, run the checks below with writable temporary storage, then repeat the regular build on the review branch with its contracts present. Review the resulting production bundle in isolation and compare it with the [screenshot guide](SCREENSHOTS.md).

## Checks measured on the combined input

| Command in `web/` | Exit | Result |
| --- | ---: | --- |
| `npm ci` with local cache and four connections | 0 | 252 packages after a retry for a connection reset |
| `npm run typecheck` | 0 | TypeScript passed |
| `npx --no-install vite build` | 0 | 2,258 modules. Root `dist/` total 14,051,493 bytes. Emitted CSS 285,337 bytes and main JS 2,623,176 bytes on disk. Vite warned about the JS chunk over 500 kB. |
| `node --test tests/*.test.mjs` with writable `TMPDIR` | 1 | 549 passed, 52 failed of 601. No new failing names against a scratch build that restored the four original TSX files and omitted the redesign directory. |

The control retained the mirror’s public assets. Missing contract files, unresolved module imports and existing assertions remain open. The direct commands bypass the regular prebuild gate. For example, `web/tests/checkout.test.mjs:23` reads a deployment file absent from this mirror.

**Chromium 158, production bundle.** At 390, 768 and 1440 px, Home → Sports navigation worked. Document widths matched the viewport on Home, NHL, NBA, My Picks, Stake, Live, Request, Mine, Record, How, Swap and the recovered report. Remote reads were blocked. Empty and unavailable states came from the app. The preliminary NHL report from `web/public/recovered/2ca87b37-1f36-4fad-a9c5-abc236b42cdf/` showed a gold BEST PICK label, probability, odds and risk. The first card stacked its probability below the pick at 390 px and placed it alongside at 768 px. Two report cards fit side by side at 1440 px.

**Historical replay.** At all three widths, the browser clock used the manifest creation time. The schedule reader received the four bundled NHL events with team names split from their labels. Selecting a card opened the path to Preview checkout. The disconnected sheet showed the paused state. No wallet was connected and nothing was submitted.

**Review gap.** The recovered route rendered with `data-page="research"` (`web/src/main.tsx:295,325`). The recovered-specific loading and error selectors at `web/src/redesign/swarm.css:253,265` require `data-page="recovered"`. Verify those states separately. Live providers, authenticated history, paid research, transactions, print pagination, canvas output, assistive technology and field performance remain untested here.
