# IMD PICKS discovery regression walk

**Verdict** — No new functional failure found in the visitor paths below. The 15 home rail sports have distinct photos and accents within that set. The larger picker still reuses images. A successful test of supplied team logos remains open.

Compared detached goal trunk `c7f8eb93ba6a5561b787c2ac3f876039e353f4cf` (new) with archive `716b41baf0590ab0860000371592cd702157fcf3` (old). Isolated static production previews at `http://127.0.0.1:8111/#/` and `http://127.0.0.1:8112/#/` respectively, only during checks. No live deployment, merge or app edits. File references below are relative to `web/src/` on trunk.

## What was measured

Headless Chromium 158, separate visitor contexts at 390×900, 768×900 and 1440×900 CSS px. Actual clicks on visible links, Playwright selection of native language options, DOM/hash checks, image decode, computed styles, viewport screenshots and live event controls. The additional picker sweep activated the rendered buttons by DOM click across all four groups. It checks wiring and image resolution, not finger targeting. No replay or fabricated data. Outbound writes blocked on the app page. No connection to a wallet, signing, payment or submission.

The static server returns 404 for the local scoreboard bridge. The app attempts ESPN directly after this (`browseScoreboard.ts:125–129`). Partial, loading and unavailable states are genuine. Network responses can vary between visits. An unavailable schedule does not establish that a sport has no games. At 768 on the new build, the three external links were checked by intercepting their requested destinations before loading. No claim about hosted API health, full localization, external page content, physical devices or performance benchmarks.

## Navigation and selection

Pass means both builds reached the indicated destination or state at all three widths where the control was displayed. Severity is none for passes. The small layouts use a horizontal section strip. The header also has a Picks shortcut at 768 and 1440. The dock depends on selection, width and page. Existing differences in typography, capitalization, color, cropping and placement were excluded from behavior comparisons.

| Route or control | Old → new observation | Owner |
|---|---|---|
| #/ | Pass · brand and strip Home return to home | main.tsx:310–324 |
| #/sports | Pass · Sports opens general banner and finder | main.tsx:328 |
| #/live | Pass · banner opens Live scores | sportBanner.tsx:37 |
| #/picks | Pass · My Picks and visible Picks shortcut open same list | main.tsx:250–261,321 |
| #/stake | Pass · Stake slip opens separate draft, picks retained | main.tsx:329, stakePage.tsx:10,25 |
| #/mine | Pass · My Research | main.tsx:333 |
| #/record | Pass · Track Record | main.tsx:334 |
| #/swap | Pass · Swap opens, no action | main.tsx:335 |
| #/how | Pass · How It Works and footer payment terms | main.tsx:337,366 |
| ./photo-credits.html | Pass · same-tab Photo credits | main.tsx:366 |
| Home strip | Pass · Powered by IMD Swarm opens imd.fun in new tab | sports-experience.tsx:24–26 |
| Footer support | Pass · same Telegram invite in new tab | main.tsx:365 |
| Footer token | Pass · same Etherscan token URL in new tab | main.tsx:366 |
| Language | Pass · en, fr, es, ru, ja, zh, pt, it, th, en-NG, pcm, hi then en. Compared selected value and Picks accessible label | main.tsx:317–321 |
| Compare → Hide | Pass · first volleyball comparison expands, collapses, count stays 0 | games.tsx:587–588 |
| Add twice | Pass · card clicks move count 0 → 1 → 2 | games.tsx:574,712–714 |
| Selection dock | Pass · Edit picks opens two entries, My Picks opens list. On How the review link returns to Picks. On Picks the save control keeps the route and count. Desktop uses header shortcut | main.tsx:339–361 |
| Remove → Clear all | Pass · first removal leaves 1, clearing leaves 0 and Browse sports | games.tsx:781,812 |

Both runs used the first two live Polish PlusLiga games on #/sports/Volleyball, Trefl Gdańsk vs AZS Olsztyn and Bogdanka LUK Lublin vs Aluron CMC Warta Zawiercie. The draft at #/stake said “Add a game from the schedule” while the Picks count remained 2. Returning via How recovered both picks. Stake has its own draft store. The comparison stops before research or checkout.

## Home catalogue rail

Each row covers the actual home tile and its destination. Both builds resolved the same filenames. The NFL, NBA, Football, Golf, Motorsports, Rugby, Volleyball and Water polo banners went from 640 to 1280 intrinsic pixels wide. The NHL tile and both hockey banner files also changed bytes. Other rail files were byte-identical. The image files were byte-compared across builds and hashed for uniqueness within each set. Names omit `.webp`. NHL uses `swarm-ice-mobile` at 390 and `swarm-ice` above 650. MLB displays Baseball. Pass covers route, art and distinct computed `--rd-sport` within this rail. Logo coverage is separate below. Owners are `main.tsx:97–102,150`, `sportArt.ts:5–8`, `sportBanner.tsx:16–31` and the numbered lines of `redesign/sports.css`. The old build has no redesign variable.

| Route | Both | Tile | Banner | New accent | CSS line |
|---|---|---|---|---|---|
| #/sports/UFC | Pass | ufc-octagon | ufc-octagon | #FACC15 | 193 |
| #/sports/NHL | Pass | nhl | swarm-ice | #38BDF8 | 185 |
| #/sports/NFL | Pass | nfl | nfl | #A78BFA | 156 |
| #/sports/NBA | Pass | nba | nba | #FB923C | 104 |
| #/sports/Football | Pass | football | football | #84CC16 | 90 |
| #/sports/Tennis | Pass | tennis | tennis | #E879F9 | 111 |
| #/sports/MLB | Pass | mlb | mlb | #F87171 | 163 |
| #/sports/Cricket | Pass | cricket | cricket | #2DD4BF | 118 |
| #/sports/Boxing | Pass | boxing | boxing | #EF4444 | 199 |
| #/sports/Golf | Pass | golf | golf | #4ADE80 | 248 |
| #/sports/Motorsports | Pass | motorsports | motorsports | #F43F5E | 218 |
| #/sports/Rugby | Pass | rugby | rugby | #10B981 | 225 |
| #/sports/Volleyball | Pass | volleyball | volleyball | #FDE047 | 231 |
| #/sports/Floorball | Pass | floorball | floorball | #55D9A3 | 283 |
| #/sports/Water%20polo | Pass | water-polo | water-polo | #52CEDF | 289 |

## Findings and coverage limits

* **P2 visual, existing** — 33 picker entries resolve to the same general arena as Sports. Alpine skiing is one example. The mapping explicitly falls back to hero at `sportArt.ts:20–30`. A decoded image here does not mean sport-specific photography.
* **P3 visual, existing** — 33 entries share esports art, four share motorsports, two share rugby and two share hockey. See `sportArt.ts:21–30`. The NHL banner also repeats the home hockey scene (`sportBanner.tsx:16–18,29`, `main.tsx:161`). This does not duplicate another home rail sport.
* **P3 visual, new layer** — The 92 entries resolve to 23 image filenames and 23 accent values per viewport. Accent families repeat across the full picker. See exact lines below in `redesign/sports.css`. This is a distinction gap against the uniqueness goal. There is no change in routing.
* **Untested positive logo path** — No successful team-logo image sample in the rail sweep. Volleyball supplied 35 games with no populated logos in the inspected /schedule response. The cards showed 70 initial badges. MLB also showed initials. MLB-only records omit logos (`mlb.ts:167–168`). The worker maps supplied logo URLs at `games.tsx:209` and Logo uses initials on missing or failed URLs at `games.tsx:414–417`. The rail glyphs at `main.tsx:101` are sport symbols. A future feed with actual logo URLs is needed to verify the image path visually. No substitute logos used.

## All sports picker beyond the rail

All rows pass selection and routing on both builds. Findings describe art in the wider 92-entry menu. Shared-photo and generic rows can also share accents. Identical hex values indicate reuse. Ownership for every row is `sportFinder.tsx:50–59`, `games.tsx:707–710`, `sportArt.ts:20–30` and the indicated line in `redesign/sports.css`.

| Route | Banner | Accent | CSS line | Visual result |
|---|---|---|---|---|
| #/sports/Alpine%20skiing | hero | #38BDF8 | 185 | P2 generic |
| #/sports/American%20football | nfl | #A78BFA | 156 | P3 shared accent |
| #/sports/Athletics | hero | #84CC16 | 90 | P2 generic |
| #/sports/Aussie%20rules | hero | #84CC16 | 90 | P2 generic |
| #/sports/Badminton | badminton | #A3E635 | 266 | Pass |
| #/sports/Bandy | hero | #38BDF8 | 185 | P2 generic |
| #/sports/Baseball | mlb | #F87171 | 163 | Pass |
| #/sports/Basketball | nba | #FB923C | 104 | Pass |
| #/sports/Beach%20soccer | hero | #84CC16 | 90 | P2 generic |
| #/sports/Beach%20volleyball | hero | #84CC16 | 90 | P2 generic |
| #/sports/Biathlon | hero | #38BDF8 | 185 | P2 generic |
| #/sports/Bowls | hero | #84CC16 | 90 | P2 generic |
| #/sports/Boxing | boxing | #EF4444 | 199 | Pass |
| #/sports/Cricket | cricket | #2DD4BF | 118 | Pass |
| #/sports/Cross-country%20skiing | hero | #38BDF8 | 185 | P2 generic |
| #/sports/Curling | hero | #84CC16 | 90 | P2 generic |
| #/sports/Cycling | hero | #84CC16 | 90 | P2 generic |
| #/sports/Darts | darts | #C084FC | 271 | Pass |
| #/sports/Field%20hockey | hero | #84CC16 | 90 | P2 generic |
| #/sports/Floorball | floorball | #55D9A3 | 283 | Pass |
| #/sports/Football | football | #84CC16 | 90 | P3 shared accent |
| #/sports/Formula%201 | motorsports | #F43F5E | 218 | P3 shared photo |
| #/sports/Futsal | hero | #84CC16 | 90 | P2 generic |
| #/sports/Gaelic%20football | hero | #84CC16 | 90 | P2 generic |
| #/sports/Gaelic%20hurling | hero | #84CC16 | 90 | P2 generic |
| #/sports/Golf | golf | #4ADE80 | 248 | Pass |
| #/sports/Handball | handball | #FB7185 | 254 | Pass |
| #/sports/Ice%20hockey | swarm-ice | #38BDF8 | 185 | P3 shared photo |
| #/sports/Judo | hero | #84CC16 | 90 | P2 generic |
| #/sports/Kabaddi | hero | #84CC16 | 90 | P2 generic |
| #/sports/Kickboxing | hero | #84CC16 | 90 | P2 generic |
| #/sports/Lacrosse | hero | #84CC16 | 90 | P2 generic |
| #/sports/MMA | ufc-octagon | #FACC15 | 193 | Pass |
| #/sports/Motorcycle%20racing | motorsports | #F43F5E | 218 | P3 shared photo |
| #/sports/Motorsports | motorsports | #F43F5E | 218 | P3 shared photo |
| #/sports/Muay%20Thai | hero | #84CC16 | 90 | P2 generic |
| #/sports/Netball | hero | #84CC16 | 90 | P2 generic |
| #/sports/NHL | swarm-ice | #38BDF8 | 185 | P3 shared photo |
| #/sports/Other%20sports | hero | #84CC16 | 90 | P2 generic |
| #/sports/Padel | hero | #84CC16 | 90 | P2 generic |
| #/sports/Pickleball | hero | #84CC16 | 90 | P2 generic |
| #/sports/Rugby | rugby | #10B981 | 225 | P3 shared photo |
| #/sports/Rugby%20sevens | rugby | #84CC16 | 90 | P3 shared photo |
| #/sports/Ski%20jumping | hero | #38BDF8 | 185 | P2 generic |
| #/sports/Snooker | snooker | #16A34A | 276 | Pass |
| #/sports/Speed%20skating | hero | #84CC16 | 90 | P2 generic |
| #/sports/Squash | hero | #84CC16 | 90 | P2 generic |
| #/sports/Stock%20car%20racing | motorsports | #F43F5E | 218 | P3 shared photo |
| #/sports/Swimming | hero | #84CC16 | 90 | P2 generic |
| #/sports/Table%20tennis | table-tennis | #F472B6 | 261 | Pass |
| #/sports/Tennis | tennis | #E879F9 | 111 | Pass |
| #/sports/Volleyball | volleyball | #FDE047 | 231 | Pass |
| #/sports/Water%20polo | water-polo | #52CEDF | 289 | Pass |
| #/sports/Wrestling | hero | #84CC16 | 90 | P2 generic |
| #/sports/Age%20of%20Empires | esports | #22D3EE | 389 | P3 shared photo |
| #/sports/Apex%20Legends | esports | #22D3EE | 389 | P3 shared photo |
| #/sports/Arena%20of%20Valor | esports | #22D3EE | 389 | P3 shared photo |
| #/sports/Call%20of%20Duty | esports | #22D3EE | 389 | P3 shared photo |
| #/sports/Chess | hero | #22D3EE | 389 | P2 generic |
| #/sports/Counter-Strike%202 | esports | #22D3EE | 389 | P3 shared photo |
| #/sports/Cricket%20SRL | esports | #A78BFA | 156 | P3 shared photo |
| #/sports/CrossFire | esports | #22D3EE | 389 | P3 shared photo |
| #/sports/CS%3AGO%20Wingman | esports | #22D3EE | 389 | P3 shared photo |
| #/sports/CS2%20Duels | esports | #22D3EE | 389 | P3 shared photo |
| #/sports/Dota%202 | esports | #22D3EE | 389 | P3 shared photo |
| #/sports/Dota%202%20Duels | esports | #22D3EE | 389 | P3 shared photo |
| #/sports/eCricket | esports | #22D3EE | 389 | P3 shared photo |
| #/sports/eNHL | esports | #22D3EE | 389 | P3 shared photo |
| #/sports/Esports | esports | #22D3EE | 389 | P3 shared photo |
| #/sports/FIFA%20%2F%20EA%20Sports%20FC | esports | #22D3EE | 389 | P3 shared photo |
| #/sports/FIFA%20Bots | esports | #A78BFA | 156 | P3 shared photo |
| #/sports/Halo | esports | #22D3EE | 389 | P3 shared photo |
| #/sports/King%20of%20Glory | esports | #22D3EE | 389 | P3 shared photo |
| #/sports/League%20of%20Legends | esports | #22D3EE | 389 | P3 shared photo |
| #/sports/Madden | esports | #22D3EE | 389 | P3 shared photo |
| #/sports/Mobile%20Legends | esports | #22D3EE | 389 | P3 shared photo |
| #/sports/NBA2K | esports | #22D3EE | 389 | P3 shared photo |
| #/sports/NBA2K%20Bots | esports | #A78BFA | 156 | P3 shared photo |
| #/sports/Overwatch%202 | esports | #22D3EE | 389 | P3 shared photo |
| #/sports/Rainbow%20Six%20Siege | esports | #22D3EE | 389 | P3 shared photo |
| #/sports/Rocket%20League | esports | #22D3EE | 389 | P3 shared photo |
| #/sports/Simulated%20reality | esports | #A78BFA | 156 | P3 shared photo |
| #/sports/Soccer%20SRL | esports | #A78BFA | 156 | P3 shared photo |
| #/sports/StarCraft%202 | esports | #22D3EE | 389 | P3 shared photo |
| #/sports/Tennis%20SRL | esports | #A78BFA | 156 | P3 shared photo |
| #/sports/Valorant | esports | #22D3EE | 389 | P3 shared photo |
| #/sports/Warcraft%203 | esports | #22D3EE | 389 | P3 shared photo |
| #/sports/Wild%20Rift | esports | #22D3EE | 389 | P3 shared photo |
| #/sports/Greyhound%20racing | hero | #FBBF24 | 304 | P2 generic |
| #/sports/Harness%20racing | hero | #FBBF24 | 304 | P2 generic |
| #/sports/Horse%20racing | horse-racing | #D97706 | 294 | Pass |
| #/sports/Specials | hero | #A78BFA | 156 | P2 generic |

## Changed paths and screenshot index

This report at `docs/redesign/qa/qa-discovery.md` records the comparison. Each JPEG below is evidence under `docs/redesign/qa/qa-discovery/`. The only other output is the separate handoff `artifacts/goal/batches/look-v3/items/qa-discovery/result.md`. Filename prefixes identify build and width. A means bundled production art and the app’s current live, loading or unavailable state. V means the real volleyball selection walk using the configured settlement worker’s GET /schedule (`coveragepanel.tsx:28`), including its empty Stake draft. Compare and dock capture expanded controls. Each image is a viewport, not a full-page composite.

| File | Route | CSS px | Source |
|---|---|---|---|
| [new1440-Boxing](qa-discovery/new1440-Boxing.jpg) | #/sports/Boxing | 1440×900 | A |
| [new1440-NBA](qa-discovery/new1440-NBA.jpg) | #/sports/NBA | 1440×900 | A |
| [new1440-NHL](qa-discovery/new1440-NHL.jpg) | #/sports/NHL | 1440×900 | A |
| [new1440-UFC](qa-discovery/new1440-UFC.jpg) | #/sports/UFC | 1440×900 | A |
| [new1440-compare](qa-discovery/new1440-compare.jpg) | #/sports/Volleyball | 1440×900 | V |
| [new1440-home](qa-discovery/new1440-home.jpg) | #/ | 1440×900 | A |
| [new1440-picks](qa-discovery/new1440-picks.jpg) | #/picks | 1440×900 | V |
| [new1440-sports](qa-discovery/new1440-sports.jpg) | #/sports | 1440×900 | A |
| [new1440-stake](qa-discovery/new1440-stake.jpg) | #/stake | 1440×900 | V |
| [new390-Boxing](qa-discovery/new390-Boxing.jpg) | #/sports/Boxing | 390×900 | A |
| [new390-Cricket](qa-discovery/new390-Cricket.jpg) | #/sports/Cricket | 390×900 | A |
| [new390-Floorball](qa-discovery/new390-Floorball.jpg) | #/sports/Floorball | 390×900 | A |
| [new390-Football](qa-discovery/new390-Football.jpg) | #/sports/Football | 390×900 | A |
| [new390-Golf](qa-discovery/new390-Golf.jpg) | #/sports/Golf | 390×900 | A |
| [new390-MLB](qa-discovery/new390-MLB.jpg) | #/sports/MLB | 390×900 | A |
| [new390-Motorsports](qa-discovery/new390-Motorsports.jpg) | #/sports/Motorsports | 390×900 | A |
| [new390-NBA](qa-discovery/new390-NBA.jpg) | #/sports/NBA | 390×900 | A |
| [new390-NFL](qa-discovery/new390-NFL.jpg) | #/sports/NFL | 390×900 | A |
| [new390-NHL](qa-discovery/new390-NHL.jpg) | #/sports/NHL | 390×900 | A |
| [new390-Rugby](qa-discovery/new390-Rugby.jpg) | #/sports/Rugby | 390×900 | A |
| [new390-Tennis](qa-discovery/new390-Tennis.jpg) | #/sports/Tennis | 390×900 | A |
| [new390-UFC](qa-discovery/new390-UFC.jpg) | #/sports/UFC | 390×900 | A |
| [new390-Volleyball](qa-discovery/new390-Volleyball.jpg) | #/sports/Volleyball | 390×900 | A |
| [new390-Water-polo](qa-discovery/new390-Water-polo.jpg) | #/sports/Water%20polo | 390×900 | A |
| [new390-compare](qa-discovery/new390-compare.jpg) | #/sports/Volleyball | 390×900 | V |
| [new390-dock](qa-discovery/new390-dock.jpg) | #/sports/Volleyball | 390×900 | V |
| [new390-home](qa-discovery/new390-home.jpg) | #/ | 390×900 | A |
| [new390-picks](qa-discovery/new390-picks.jpg) | #/picks | 390×900 | V |
| [new390-sports](qa-discovery/new390-sports.jpg) | #/sports | 390×900 | A |
| [new390-stake](qa-discovery/new390-stake.jpg) | #/stake | 390×900 | V |
| [new768-Boxing](qa-discovery/new768-Boxing.jpg) | #/sports/Boxing | 768×900 | A |
| [new768-NBA](qa-discovery/new768-NBA.jpg) | #/sports/NBA | 768×900 | A |
| [new768-NHL](qa-discovery/new768-NHL.jpg) | #/sports/NHL | 768×900 | A |
| [new768-UFC](qa-discovery/new768-UFC.jpg) | #/sports/UFC | 768×900 | A |
| [new768-compare](qa-discovery/new768-compare.jpg) | #/sports/Volleyball | 768×900 | V |
| [new768-dock](qa-discovery/new768-dock.jpg) | #/sports/Volleyball | 768×900 | V |
| [new768-home](qa-discovery/new768-home.jpg) | #/ | 768×900 | A |
| [new768-picks](qa-discovery/new768-picks.jpg) | #/picks | 768×900 | V |
| [new768-sports](qa-discovery/new768-sports.jpg) | #/sports | 768×900 | A |
| [new768-stake](qa-discovery/new768-stake.jpg) | #/stake | 768×900 | V |
| [old1440-Boxing](qa-discovery/old1440-Boxing.jpg) | #/sports/Boxing | 1440×900 | A |
| [old1440-NBA](qa-discovery/old1440-NBA.jpg) | #/sports/NBA | 1440×900 | A |
| [old1440-NHL](qa-discovery/old1440-NHL.jpg) | #/sports/NHL | 1440×900 | A |
| [old1440-UFC](qa-discovery/old1440-UFC.jpg) | #/sports/UFC | 1440×900 | A |
| [old1440-compare](qa-discovery/old1440-compare.jpg) | #/sports/Volleyball | 1440×900 | V |
| [old1440-home](qa-discovery/old1440-home.jpg) | #/ | 1440×900 | A |
| [old1440-picks](qa-discovery/old1440-picks.jpg) | #/picks | 1440×900 | V |
| [old1440-sports](qa-discovery/old1440-sports.jpg) | #/sports | 1440×900 | A |
| [old1440-stake](qa-discovery/old1440-stake.jpg) | #/stake | 1440×900 | V |
| [old390-Boxing](qa-discovery/old390-Boxing.jpg) | #/sports/Boxing | 390×900 | A |
| [old390-NBA](qa-discovery/old390-NBA.jpg) | #/sports/NBA | 390×900 | A |
| [old390-NHL](qa-discovery/old390-NHL.jpg) | #/sports/NHL | 390×900 | A |
| [old390-UFC](qa-discovery/old390-UFC.jpg) | #/sports/UFC | 390×900 | A |
| [old390-compare](qa-discovery/old390-compare.jpg) | #/sports/Volleyball | 390×900 | V |
| [old390-dock](qa-discovery/old390-dock.jpg) | #/sports/Volleyball | 390×900 | V |
| [old390-home](qa-discovery/old390-home.jpg) | #/ | 390×900 | A |
| [old390-picks](qa-discovery/old390-picks.jpg) | #/picks | 390×900 | V |
| [old390-sports](qa-discovery/old390-sports.jpg) | #/sports | 390×900 | A |
| [old390-stake](qa-discovery/old390-stake.jpg) | #/stake | 390×900 | V |
| [old768-Boxing](qa-discovery/old768-Boxing.jpg) | #/sports/Boxing | 768×900 | A |
| [old768-NBA](qa-discovery/old768-NBA.jpg) | #/sports/NBA | 768×900 | A |
| [old768-NHL](qa-discovery/old768-NHL.jpg) | #/sports/NHL | 768×900 | A |
| [old768-UFC](qa-discovery/old768-UFC.jpg) | #/sports/UFC | 768×900 | A |
| [old768-compare](qa-discovery/old768-compare.jpg) | #/sports/Volleyball | 768×900 | V |
| [old768-dock](qa-discovery/old768-dock.jpg) | #/sports/Volleyball | 768×900 | V |
| [old768-home](qa-discovery/old768-home.jpg) | #/ | 768×900 | A |
| [old768-picks](qa-discovery/old768-picks.jpg) | #/picks | 768×900 | V |
| [old768-sports](qa-discovery/old768-sports.jpg) | #/sports | 768×900 | A |
| [old768-stake](qa-discovery/old768-stake.jpg) | #/stake | 768×900 | V |

## Command and check log

Commands are grouped by invocation pattern. All build inputs and browser helpers were temporary under `test/scratch`. Only QA evidence and the handoff are delivered.

| Command | Exit and outcome |
|---|---|
| `git status -sb`, `git rev-parse HEAD`, `git cat-file -t 716b41baf0590ab0860000371592cd702157fcf3` | 0 · detached requested trunk, baseline commit exists |
| `ls`, `head`, `tail`, `cat`, `grep -n`, `sed -n`, `du`, `wc` on source, logs and outputs | 0 for reads, 1 for no matches and 1/2 for early missing log/dist probes during builds. Vite uses ../dist. Source checks included routes, selection state, art, accent rules and feed handling |
| `which chromium node`, `which convert`, `python3 -c 'import PIL'` | 1 · no system Chromium, convert or PIL. Used scratch Chromium for review |
| `mkdir -p`, `git archive HEAD web \| tar -x -C test/scratch/new` | 0 · clean web snapshot |
| `git archive 716b41baf0590ab0860000371592cd702157fcf3 web \| tar -x -C test/scratch/old` | Initial Git 128 / tar 2 · missing object could not cache in read-only Git pack directory. Follow-on cd and npm ci failed 1. Retried archive with scratch GIT_OBJECT_DIRECTORY and checkout objects as alternates, 0 |
| `cmp old/web/package-lock.json new/web/package-lock.json`, `diff -U0` on selected source files | cmp 0. diff 0 for games, sportArt, sportsCatalog and stakePage, 1 for main and sportBanner with layer import and data attributes |
| `npm ci` in each web archive | New 0. Old 1 ECONNRESET, then `npm ci --offline` 0 with same lock and populated scratch cache |
| `npx vite build` in each | New 0. Old first process 143 then 0. Both generated production bundles with chunk-size warnings. No prebuild |
| `npm install --no-save playwright @sparticuz/chromium`, `TMPDIR=$PWD node --input-type=module -e …` | 0 · scratch-only tools and Chromium launch. Early combined probe ended 1 from tail before build log existed |
| `python3 -m http.server` separately, `node probe.mjs`, `bash run probe` | Separate server session ended 143. Two standalone probes 1 ECONNREFUSED. Server and browser together 0, 35 enabled cards. All following runs served both dist trees on loopback in the same command with temporary servers stopped at exit |
| `REV=new bash run events` | 0 · all three widths. Original run and retries below |
| `REV=new bash run walk` | First wrapper 0 but screenshot/navigation timeouts invalidated samples. Disabled GPU and increased browser timeouts. Second 143. Third completed 390 and 1440, then sandbox blocked a Telegram subresource at 768, no numeric exit returned. Retried with external navigations recorded and cancelled |
| `REV=old bash run events` | First 143 after completing 390. Separate `W=1440` and `W=768` retries 0. Same two live games, counts and draft state |
| `REV=old bash run walk`, `W=768 REV=new bash run walk` | 0 each. Completed all remaining rail and navigation samples with no click failures |
| `REV=new bash run extra`, `REV=old bash run extra` | 0 each. 92 picker activations per width per build, all names, hashes, headings and image filenames matched across builds |
| `diff -qr old/dist/img new/dist/img` | 1 · 17 differing files across the whole img directory. Rail differences detailed above |
| `TMPDIR=$PWD node review.mjs` | 0 · scratch thumbnail sheets for visual review of new screenshots at all three widths |
| `python3 -B verify.py`, `python3 -B report.py`, `python3 -B finalcheck.py` | Early verify 1 on an incorrect identical-width assumption at verify.py:26, then 1 on missing old768.json while running. Updated checks distinguish changed photos from changed paths. Final 0 each, 69 JPEGs, all indexed once. Zero document-level excess horizontal width in measured route samples. Scrollable rails are intentional |
| `git status --short --untracked-files=all`, `git diff --check`, `wc -c`, Python path and size checks | 0 · report, screenshots and untracked handoff only outside scratch |

**Newly failing tests** — None in this paired browser walk. The build, network and harness retries above are separate from product regressions. No repository unit suite or typecheck was run for this documentation item. The supplied baseline failures were not independently reassessed.
