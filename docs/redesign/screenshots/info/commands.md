**Info item command ledger — look-v3**

Commands ran from the checkout root unless `web/` is specified. Browser commands used `PLAYWRIGHT_BROWSERS_PATH=<checkout>/test/scratch/info/browsers` and `TMPDIR=<checkout>/test/scratch/info/tmp`. Angle-bracket paths here describe the expanded checkout path; no machine/account configuration was read into the deliverable. Output redirects below refer to disposable scratch logs. Dependencies, browser downloads, caches, harnesses and build output are not submitted.

**Setup, builds and tests**

| Command / invocation | Exit | Outcome |
| --- | --- | --- |
| `pwd`, `git status --short`, `git branch --show-current`, `git rev-parse HEAD` | 0 | Clean, detached checkout at `c7f8eb93ba6a5561b787c2ac3f876039e353f4cf`. |
| `git switch -c look-v3-info` | 128 | Cannot create the branch lock: checkout Git metadata is read-only. No escalation or configuration change. |
| `mkdir -p test/scratch/info/logs test/scratch/info/tmp` | 0 | Disposable working directories created. |
| `npm ci --prefix web --cache test/scratch/info/npm-cache` | 0 | 254 packages installed. Existing audit summary: 5 moderate, 6 high, 1 critical. No lockfile/dependency updates. |
| First `npm install --prefix test/scratch/info/browser --no-package-lock --cache test/scratch/info/npm-cache playwright > test/scratch/info/browser-install.log` | 1 | Redirection started before the parallel directory preparation completed; no install ran. Retried after the directory existed. |
| Same Playwright install, second invocation | 0 | Two scratch-only packages installed; no application dependency/configuration change. |
| `git clone --bare --shared . test/scratch/info/review.git` | 0 | Isolated review metadata; no submodule. |
| `git --git-dir=test/scratch/info/review.git branch look-v3-info HEAD` | 0 | Review branch created. |
| `cp .git/index test/scratch/info/review.git/index` | 0 | Separate index initialized. |
| `git --git-dir=test/scratch/info/review.git symbolic-ref HEAD refs/heads/look-v3-info` | 0 | Scratch branch selected. |
| `git --git-dir=test/scratch/info/review.git --work-tree=. status --short` | 0 | Assigned working tree reviewed through the separate metadata. |
| `node -v`, `npm -v` | 0 | Node 22.23.3; npm 10.9.9. |
| `node test/scratch/info/browser/node_modules/playwright/cli.js install chromium` | 0 | Chromium/headless shell downloaded into scratch. |
| One-off `node --input-type=module` Chromium launch, `newPage`, `setContent`, close | 0 | Browser opens successfully: Chromium 161.0.8219.4. |
| `npm run typecheck --prefix web` before CSS edit | 0 | TypeScript passes. |
| From `web/`: `npx --no-install vite build` before CSS edit | 0 | Full production build passes; existing chunk warning. |
| From `web/`: `TMPDIR=<checkout>/test/scratch/info/tmp node --test tests/*.test.mjs` before CSS edit | 1 | 601 tests: 549 pass, 52 fail, zero skipped; 34.1 s. |
| From `web/`: `npx --no-install vite build` after CSS edit | 0 | Full layer passes; existing chunk warning; 18.0 s. |
| `npm run typecheck --prefix web` after CSS edit | 0 | TypeScript passes. |
| From `web/`: same full Node test command after CSS edit | 1 | 601 tests: 549 pass, 52 fail, zero skipped; 66.3 s while browser/typecheck work also ran. |
| `npm install --prefix test/scratch/info/browser --no-package-lock --cache test/scratch/info/npm-cache axe-core` | 0 | One scratch-only accessibility package; no production dependency change. |
| `node test/scratch/info/compare.mjs` | 0 | All 52 failure names, locations and reported error fields match. Zero new/resolved failures. Notices-through-EOF rules byte-identical. Source CSS +362 bytes. |
| `python3 test/scratch/info/write-docs.py` | 0 | Generates allowed surface note, screenshot README, provenance/regression records and required result. Result initially 28,059 bytes. |
| `git diff --check` | 0 | No whitespace errors. |

`npm run build` was deliberately not invoked: the task supplies direct typecheck/Vite commands because the existing prebuild gate fails. [regressions.json](regressions.json) names all 52 failures and their file/line; none appeared for the first time after this CSS change.

**Preview and browser invocations**

| Command / invocation | Exit | Outcome |
| --- | --- | --- |
| From `web/`: `npx --no-install vite preview --host 127.0.0.1 --port 4173 --strictPort` | 130 on explicit stop | Server announced the local URL. A browser in a separate command could not reach it; stopped this unused server. |
| First `node test/scratch/info/inspect.mjs` | 1 | `page.goto` reported `ERR_CONNECTION_REFUSED` for the separate-command preview. No screenshot from that failed run used. |
| Same inspection harness after starting Vite preview in the browser's own command/runtime | 0 | Actual production pages and language variants reviewed at 390/768/1440; zero page errors. Before-fix PNGs remain only in scratch. |
| `node test/scratch/info/focused.mjs` | 0 | Before-fix EN/FR/HI/TH and root-text-200% checks: no page overflow; inline targets only 17–20 px at normal text size. Scratch evidence only. |
| First `node test/scratch/info/evidence.mjs` | 1 | Harness assumed zero tracking serializes as `0px`; actual browser serializes `normal`. Accepted both equivalent values; no CSS/application change. |
| Second full evidence invocation | 1 | Harness waited for an initial NHL skeleton that had already been replaced by the application's partial-schedule pending message. Changed the observation to the actual `Loading more schedules` state and its real `.load-fail` error control. No loading state fabricated. |
| Third full evidence invocation | 1 | All 56 captures completed; supplemental recovered-report assertion was case-sensitive (`preliminary` versus actual `Preliminary`). Corrected the harness only. |
| `INFO_RESUME=1 node test/scratch/info/evidence.mjs` | 0 | Completed the corrected archive assertion and saved the accumulated 56 captures/28 checks. |
| Final full `node test/scratch/info/evidence.mjs` | 0 | Recaptured all 56 PNGs at scroll 0, with separate viewport focus captures; 28 checks and zero page errors. Removes sticky-header/scroll-position artifacts in earlier diagnostic captures. These are the delivered PNGs and `evidence.json`. |
| `node test/scratch/info/supplement.mjs` | 0 | Browser geometry: record icon overlaps first character by 10×13.4 px; request radio labels 320×44 px; real Noto Devanagari/Thai heading glyph faces. Uses isolated port 4174; server closed. |

Final harness uses the production Vite preview, original markup and every redesign partial. It holds or aborts external transport to observe real pending/failure handlers, never supplies an invented response body, connects no wallet, activates no wallet prompt, submits no form and performs no transaction. The recovered archive is the original bundled preliminary research, named in [sources.json](sources.json).

**Public read-only source probes**

| Command / invocation | Exit | HTTP / outcome |
| --- | --- | --- |
| One-off `node --input-type=module` fetch: public Ethereum `eth_blockNumber` | 0 | Read-only connectivity probe; no wallet/provider attached. |
| One-off Node fetch: `eth_getLogs`, Intake contract, exact block 26530964, PublicNode | 0 | HTTP 403; JSON says archive requests require a personal token. No token sought or used. |
| One-off Node fetches: same exact-block read at Tenderly and MEV Blocker | 0 | Both HTTP 200; identical real Requested log, request topic and transaction. Compact public provenance in `sources.json`. |

These were public read-only service calls. No account, key or guessed route ID was introduced.

**Read-only inspection commands**

The repeated file/measurement inspections below did not change source. They are grouped by command family because ranges/patterns were refined as source locations were found; all successful invocations exited 0 unless an absence/early-read case is explicitly listed.

| Commands and inspected material | Exit / outcome |
| --- | --- |
| `rg --files` for package/Vite/info files, source modules, tests/fixtures, public/recovered and screenshot directory | 0; identifies actual components and bundled sources. |
| `cat` for `info.css`, prior surface/screenshot notes, `package.json`, `vite.config.ts`, redesign tokens/index, tier markup and scratch logs | 0; repository contents treated as data. |
| `sed -n` / `rg -n` on `main.tsx`, `pages.tsx`, `games.tsx`, `config.ts`, `live.ts`, `i18n.ts`, `recovered.ts`, `recoveredpage.tsx`, `tiers.tsx`, `researchRequestPage.tsx`, `scheduleRead.ts`, `fixtureFeeds.ts`, legacy CSS and redesign partials | 0 except no-match cases below; traced aliases, gate, genuine status handlers, contrast/focus, scope and target sizing. No component or legacy stylesheet edits. |
| `ls -ld` / `command -v chromium`, `chromium-browser`, `google-chrome`, and executable-name `rg` before install | 1 overall; no existing browser/dependency directory found. Scratch browser installed successfully afterward. |
| `ls -la .git`, `git status --short`, `git diff --numstat`, `git diff -- web/src/redesign/info.css`, `git show HEAD:web/src/redesign/info.css` | 0; read-only status/baseline checks. No configuration content copied to deliverables. |
| Exact-request-ID `rg` searches in documentation/public assets and bundled JSON fixtures | 1 on no matches; did not fabricate an ID. Used the named real fixture's block for the public log read instead. |
| Search including absent `web/tests/refusal*.mjs` | `rg` reports absent glob; pipeline inspection completes with no data change. Refused-body fixture found via the actual `v164.test.mjs` reference. |
| `rg` including absent `web/src/redesign/request.css` | `rg` reports absent path; request styles actually live in `swarm.css` and `researchRequest.css`; both read, neither edited. |
| Early `tail` of `build-before.log` before typecheck finished; early `du`/`ls` of screenshots before capture | 1 for missing output at that moment; later successful build/captures verified. |
| `cat preview.log`, process-status inspection, `ls dist/assets/index*.css` | 0; confirms preview announcement/build asset. Same-runtime server solved reachability. |
| Repeated `tail`/`head`/`cat` of scratch install/build/browser/test logs | 0 when logs existed; reports completion and harness failures above without repeating suites. |
| `nl -ba`/`sed` on info/record/legacy CSS and gate/request source | 0; provides exact finding lines. |
| One-off `node --input-type=module` reads of scratch/final evidence JSON and test-comparison JSON | 0; summarizes dimensions, contrast, motion, controls, page errors, check counts and CSS transfer size. |
| `du -h`/`du -sh` for actual PNGs and evidence directory | 0 after capture; about 16 MB of documentation evidence, excluded from runtime assets. |
| `view_image` for before/final information, language, gate, empty/request/dashboard, record and NHL captures | Tool success; actual pixels reviewed. Includes final 390/768/1440 layouts. No screenshot editing. |

Patch tool writes were limited to the assigned stylesheet/documents, required result and disposable `test/scratch/info/` harnesses. Final delivery audit and local review-commit command outcomes are recorded in the required `artifacts/goal/batches/look-v3/items/info/result.md` after completion.

**Upload-size repair — current delivery**

No application source changed during this repair. All encoder installations, candidate files and scripts are under ignored `test/scratch/info/repair/`; only final evidence and documentation are delivered. Historical build/browser/test outcomes above were preserved, not rerun or claimed as new. Current checkout: `imd-submission`, inherited `a03062e`; no new commit, merge or deployment.

| Command / invocation | Exit | Outcome |
| --- | --- | --- |
| `pwd`, `git status --short`, `git branch --show-current`, `git log -3 --oneline`, `git diff --stat c7f8eb93ba6a5561b787c2ac3f876039e353f4cf`, `du -ah …`, `rg --files …`, `cat`/`head`/`tail`/`wc` on assigned deliverables | 0 | Inspected prior completed work and diagnosed oversized browser evidence. No configuration read or changed. |
| `cat web/src/redesign/info.css && ls test/scratch …` | 2 | Source read succeeded; previous disposable scratch was absent in the repair checkout. |
| `python3 -c "from PIL import Image; print(Image.__version__)"` | 1 | Pillow absent. No Pillow install needed. |
| `command -v cwebp`, `ffmpeg`, `convert`, `python3`, `pip`; `rg` for existing encoder modules | 0 overall | Only Python and the existing PNG parser were found among queried encoder options. |
| `mkdir -p test/scratch/info/repair && npm install --prefix test/scratch/info/repair --no-save --package-lock=false --cache test/scratch/info/npm-cache sharp` | 0 | Scratch encoder installed. No application dependency or lockfile change. |
| First inline Node encoder probe using `sharp/lib/index.js` | 1 | Installed package has a different entry point; corrected scratch import to package `require`. |
| Second inline Node PNG/WebP probe | 1 | Enlarged English document exceeds WebP height limit; no delivered file changed. |
| Third inline Node probe, guarding WebP dimensions | 0 | Compared candidate sizes. |
| `node test/scratch/info/repair/compress.cjs`, initial attempt | 1 | Pixel comparison rejected implicit PNG palette quantization. All candidates remained in scratch. Corrected encoder to explicit `palette:false`. |
| Inline Node raw-pixel/metadata diagnostic | 0 | Confirmed quantization difference; no delivered pixels changed. |
| `node test/scratch/info/repair/compress.cjs`, corrected | 0 | 56 lossless PNG candidates, all pixels identical. Only modest size reduction. |
| `node test/scratch/info/repair/webp.cjs` | 0 | 56 verified candidates: 55 lossless WebP and one PNG. Byte-for-byte RGBA identity and dimensions pass; images 14,595,058 → 6,585,193 bytes. |
| Inline Python JSON/key/count/size inspections, `git diff HEAD -- web/src/redesign/info.css` | 0 | Verified manifest shape and unchanged application source during repair. |
| `python3 test/scratch/info/repair/apply.py` | 0 | Installed verified encodings in allowed screenshot paths, updated references/hashes and minified JSON without removing measurements. |
| `python3 test/scratch/info/repair/annotate.py` | 0 | Updated README, surface note, result and this command ledger; required result stays below 32,000 bytes. |
| `git check-ignore artifacts/goal/batches/look-v3/items/info/result.md test/scratch/info/repair` | 0 | Both are ignored; required output remains untracked and no force-add occurs. |
| `node test/scratch/info/repair/verify.cjs` | 0 | Validates every delivered image against original committed PNG bytes, old/new hashes and RGBA; verifies all browser measurements unchanged, all 56 references and required widths present, allowed paths, result size/untracked status, and aggregate source payload below 8 MiB. Prints exact payload measurements. |
| `git diff --check`, final read-only Git scope/diff/status and size inspection | 0 | Clean whitespace; source/evidence edits confined to allowed paths. No runtime files or dependencies delivered. |

The original 52 failing test names/locations remain in `regressions.json` and the required result. No new application-test failures identified; full suite/build/browser were not rerun for evidence encoding. The byte-exact pixel comparison checks preservation of the earlier browser captures, not a new visual or accessibility audit.
