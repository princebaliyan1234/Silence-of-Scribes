# Silence of Scribes: Project Log

Append-only. Every ID reads the whole file before starting and adds one entry at the end of a session. Entry format is in Silence_of_Scribes_Build_Plan.md, section 6.3. Entry numbers are per part (P4-01, P4-02), so IDs working at the same time do not collide. A change after a session is a new entry that starts with a Revises line.

---

## Entry P0-01: Planning, 4 December 2026

ID: owner and planning chat
Branch: none
Revises: none
Status: done

Built:
- Silence_of_Scribes_Website_Research_Document.md, the design authority.
- Silence_of_Scribes_Build_Plan.md, the framework and the division into parts.

Decisions made:
- Four colors with fixed jobs: black and white for space, green for the focal point, blue for the main order button and the lines that point to it.
- Three pages plus a first-visit screen. Orders are taken on the site, in an order panel.
- One scale for space and type (research section 6).
- The site speaks as "we".

What changed, from and to:
- Silence_of_Scribes_Build_Plan.md: did not exist -> framework, parts, Git workflow and log rules.
- Silence_of_Scribes_Website_Research_Document.md: earlier versions -> version with scale, layouts, stories, comparison screens and order flow.

Differences from the research document: none

Questions for the owner:
- Colors and fonts, from the Part 1 test page.
- Prices, payment, and what the visitor sees after an order.
- Real figures and each author's agreement for the five RoyalRoad fictions.
- Whether the number of covers is 13 or 15.
- The date by which the site must be ready to host (taken to be 15 December).

Change requests: none

Checks run: not applicable

For the next part:
- Start with Part 1. Phase B starts only after Part 1 is merged to main.

## Entry P1-01: Part 1 Foundation, 4 December 2026

Entry numbers are per part, so IDs working at the same time never collide:
P4-01 is the first entry of Part 4, P4-02 the second, and so on.
Revises: none
ID: Part 1 Foundation ID
Branch: part/1-foundation
Status: partly done

Status reason: everything in section 7 for Part 1 is written, but this workspace had no network, so `npm install` could not run. `next`, `gsap`, `eslint`, `stylelint` and `@types/react` were never installed. Therefore `npm run check`, the real Stylelint, `next build` and `npm run shot` were NOT run. Steps 1 to 3 below must be done by the owner before this branch is merged. What I could verify instead is listed under Checks run.

Built:
- Project configuration: package.json, tsconfig.json (strict, noUncheckedIndexedAccess, alias `@/*`), next.config.mjs, eslint.config.mjs (flat config, next/core-web-vitals and next/typescript), .stylelintrc.json, .gitignore, next-env.d.ts. GSAP is a dependency; no motion code exists.
- src/styles/tokens.css (full scale S1 to S8, type steps, line spacing, measures, grid, eleven named space variables, small-screen steps, four colors), src/styles/global.css (reset, font variables, ground variables, reduced motion), src/styles/fonts.ts (the one place fonts load).
- src/types/index.ts exactly as build plan 3.5.
- src/app/layout.tsx mounting `<OrderProvider>` and `<Shell>`; pages `/`, `/covers`, `/thumbnails`; dev page `/_dev/tokens`.
- Stubs: 12 static primitives (Part 2) and 7 motion primitives (Part 3) plus the `useScrollBeats` hook, `useOrder()`, `<Crowd />`, `<OrderProvider />`, `<Shell />`, `<FirstVisitGate />`. Each shows its name and props in a dashed box. `Screen` is already a working wrapper.
- 25 screen stubs (E0, H1 to H7, C1 to C7, T1 to T7), each exporting `meta` copied from research section 8, with registries and content files.
- Content: marker strings for every text slot, `artwork.ts` (20 thumbnails, 13 covers, 30 AI covers, 30 AI thumbnails, all `placeholder: true`), `proof.ts` (five fictions, all `verified: false`).
- Placeholders: public/assets/placeholder/cover-2x3.svg (600x900) and thumbnail-16x9.svg (1280x720).
- Scripts: `check`, `shot`, `lint:selftest`, and ten fixtures.
- README.md.

Files created, changed, deleted:
- Root: .gitignore, .stylelintrc.json, README.md, eslint.config.mjs, next-env.d.ts, next.config.mjs, package.json, tsconfig.json: created
- PROJECT_LOG.md: changed (this entry appended)
- public/assets/placeholder/cover-2x3.svg, public/assets/placeholder/thumbnail-16x9.svg: created
- scripts/shot.mjs, scripts/lint-selftest.mjs: created
- scripts/fixtures/bad-backdrop.css, bad-blur.css, bad-gradient.css, bad-hex.css, bad-px-custom-property.css, bad-px.css, bad-radius.css, bad-rem.css, bad-shadow.css, good.css: created
- src/app/layout.tsx, src/app/page.tsx, src/app/covers/page.tsx, src/app/thumbnails/page.tsx: created
- src/app/%5Fdev/layout.tsx, src/app/%5Fdev/tokens/page.tsx, src/app/%5Fdev/tokens/tokens.module.css, src/app/%5Fdev/tokens/Computed.tsx, src/app/%5Fdev/tokens/ContrastTable.tsx: created
- src/styles/tokens.css, src/styles/global.css, src/styles/fonts.ts, src/types/index.ts: created
- src/components/primitives/: Screen.tsx, Screen.module.css, StubBox.tsx, StubBox.module.css, index.ts, BracketLabel.tsx, Rule.tsx, Cells.tsx, Ticker.tsx, OutlineText.tsx, ArtworkImage.tsx, OutlineFocus.tsx, ProgressSegments.tsx, Button.tsx, GiantNumeral.tsx, ListOpen.tsx, ScrollTrack.tsx, SheetStack.tsx, FrameRow.tsx, FlipDetail.tsx, SplitCompare.tsx, FilmStrip.tsx, ScrollScale.tsx: created
- src/components/crowd/Crowd.tsx, Crowd.module.css, index.ts: created
- src/components/shell/Shell.tsx, Shell.module.css: created
- src/components/order/OrderProvider.tsx: created
- src/lib/motion/useScrollBeats.ts, src/lib/motion/index.ts, src/lib/order/useOrder.ts, src/lib/order/index.ts: created
- src/screens/registry.tsx, src/screens/ScreenStub.tsx, src/screens/ScreenStub.module.css: created
- src/screens/entry/E0.tsx, FirstVisitGate.tsx, index.ts; src/screens/home/H1.tsx to H7.tsx and index.ts; src/screens/covers/C1.tsx to C7.tsx and index.ts; src/screens/thumbnails/T1.tsx to T7.tsx and index.ts: created
- src/content/markers.ts, entry.ts, home.ts, covers.ts, thumbnails.ts, shell.ts, index.ts, artwork.ts, proof.ts: created

What changed, from and to:
- Whole repository: did not exist -> Next.js project on branch part/1-foundation. Reason: Part 1.
- package.json: did not exist -> scripts dev, build, start, typecheck, lint, lint:css, lint:selftest, check (typecheck, lint, lint:css, build), shot. Dependencies next ^15, react ^19, react-dom ^19, gsap ^3.12.5. Versions are ranges I could not verify against the registry; no lock file exists.
- .stylelintrc.json: did not exist -> rejects border-radius (and per-corner forms), box-shadow, text-shadow, backdrop-filter, any value containing gradient, blur( or drop-shadow(, any px value other than 1px and 2px, units other than px % vw vh svh dvh lvh vmin vmax fr s ms deg, hex colors, named colors, and rgb/hsl/lab/oklch/color/color-mix functions. src/styles/tokens.css is exempt from the value, unit and hex rules. Reason: build plan 3.8. The color and unit rules go beyond the plan's list; they enforce "used only through the variables" and "no other value is used".
- src/styles/tokens.css: did not exist -> build plan 3.3 values for --s1..--s8 (8, 16, 24, 40, 64, 104, 168, 272 px), type steps --t-body..--t-mega, --hairline 1px, --line 2px, --lh-* (mega, display, h1 0.95; h2, h3 1.05; lead 1.25; body 1.5), --measure-body 60ch, --measure-lead 45ch, --columns 12, --design-width 1440px, --gutter S3, --margin S6 (S4 below 1280px, S3 below 768px), and named space --space-group S1, -label S2, -paragraph S3, -cell S4, -heading S5, -block-tight S5, -block-open S6, -section-tight S6, -section-open S7, -focal S7, -entry S8. Below 768px: block-open S5, section-tight S5, section-open S6, focal S6, entry S7; type h3 S3, h2 S4, h1 S5, display S6, mega S7.
- src/styles/tokens.css colors: plan had `--blue: #2c3aff` -> `--blue-test-a: #2c3aff`, `--blue-test-b: #4d5bff`, `--blue: var(--blue-test-a)`. Reason: the test page needs two blue options. #4d5bff is my own TEST pick, not from the documents. --black #0a0a0a, --white #ffffff, --green #d5ff02 unchanged from the plan.
- src/styles/fonts.ts: did not exist -> loads Archivo (with width axis), Familjen Grotesk, Big Shoulders Display, Fraunces through next/font/google; the last two are not preloaded. global.css maps --font-display to Archivo and --font-text to Familjen Grotesk (TEST stand-ins).
- src/app/layout.tsx: did not exist -> mounts `<OrderProvider>` around `<Shell>` around the page. Reason: layout is frozen after this part, and Parts 5 and 6 need a place to mount the navigation and the order panel. They replace the stub bodies without touching the layout.
- src/screens/entry/FirstVisitGate.tsx: did not exist -> renders E0 then its children. Used by src/app/page.tsx. Reason: lets Part 5 build the once-per-browser logic without editing a page file.
- src/app/%5Fdev/*: did not exist -> dev pages. The folder is `%5Fdev` because Next.js ignores folders that start with an underscore; the URL is /_dev/tokens. Its layout returns 404 in production unless SOS_DEV_PAGES=1.
- src/app/%5Fdev/tokens/page.tsx: did not exist -> test page with sections: the scale, named space, type steps (S2 to S8, line spacing shown), colors on black, colors on white, live contrast ratios, three test buttons (main, black, white) on black and on white, two blues on both grounds, four font pairs. Pair 1 Archivo + Familjen Grotesk, pair 2 Big Shoulders Display + Archivo, pair 3 Fraunces + Familjen Grotesk, pair 4 Archivo + Fraunces. Values are read live from the page. The buttons are local to this page; Part 2 builds the real Button.
- src/components/primitives/*.tsx (19 stubs): did not exist -> each exports `<Name>` and `NameProps` as in the table under "For the next part". ListOpen also exports `ListOpenItem`. Button and ListOpen are client components.
- src/components/primitives/index.ts: did not exist -> barrel exporting every primitive. Reason: pages import from one path; Parts 2 and 3 change file contents and never this list.
- src/components/primitives/StubBox.tsx: did not exist -> shared box that prints a name and props. Not in the plan's tree; do not delete before Part 11.
- src/components/crowd/Crowd.tsx: did not exist -> static grid to the CrowdProps contract; ours is the first tile; no outline, no motion.
- src/lib/order/useOrder.ts: did not exist -> returns { isOpen: false, open: noop, close: noop }.
- src/screens/<page>/*.tsx (25 screens): did not exist -> stub showing id, page, ground, job, focal point, exit, layout and every slot marker, wrapped in `Screen`. `meta` text is copied from research section 8.
- src/content/{entry,home,covers,thumbnails}.ts: did not exist -> one `markers(id, slots)` entry per screen. Slot lists are my reading of each screen's structure in research section 8 (see Decisions).
- src/content/shell.ts: did not exist -> markers for the navigation, footer and order panel text (SHELL.* and ORDER.*).
- src/content/artwork.ts: did not exist -> 10 gaming thumbnails (Pranjal), 10 trading thumbnails (Priyanshu), 7 illustrated covers (Prince), 3 photographic and 3 typographic covers (Pranjal), 30 ai-cover, 30 ai-thumbnail. All point to the placeholder SVGs, `placeholder: true`. ids look like `cover-illustrated-01`.
- src/content/proof.ts: did not exist -> five items: The Lapsed Lease (A Cosmic Foreclosure LitRPG), Soldier System (A JRPG Progression Fantasy), Cold Steel Mac Defy the Gods, Talentless Perspective, First Date Oblivion (LitRPG Comedy Isekai). figure null, quote null, authorAgreed false, verified false. It also defines the `ProofItem` type and `verifiedProof()`.
- scripts/shot.mjs: did not exist -> `npm run shot -- /route ...` starts `next dev` on port 3111 and screenshots each route at 1440 and 390 into .shots/.
- PROJECT_LOG.md: P0-01 only -> P0-01 plus this entry.

Decisions made (within this plan):
- Layout mounts <OrderProvider> and <Shell>, and page.tsx uses <FirstVisitGate>, so the frozen layout needs no later edit (see from and to).
- Folder name `%5Fdev` for the dev routes (see from and to).
- Screen grounds: copied from research section 8. E0's ground is "black or white, chosen at the build step" in the research document, and the type needs one value. I set E0 to black as a TEST value. Part 5 may change it in `meta`. T3 and T4 are both black next to each other, as the research document has them; I did not change this.
- Slot names per screen are mine, derived from the layouts in research sections 7 and 8 (for example H4 has princeName and princeLine; H6 has five sheets for the five fictions; C5 has an `idea` slot and four items; C7 and T1 have a `button` slot). The count of stages or items (four) follows H5, T5 and the four order steps; research section 8.6 says the real stages and times were not supplied, so the counts are provisional. Part 10 may drop or add slots.
- Line spacing variables are by role (h1, display, mega 0.95; h2, h3 1.05), so they do not change when type steps move down on small screens.
- Only named space variables step down below 768px; raw --s1..--s8 never change. Parts should use the named variables for gaps of S6 and up.
- Proof titles come from the page addresses in the research document and may differ from the pages in spelling.

Differences from the research document:
- E0's ground is set to black as a test value where the research document leaves it open (see Decisions).
- Two additions to the build plan's file list, no change to design: src/components/primitives/StubBox.tsx and src/screens/ScreenStub.tsx, src/screens/registry.tsx (shared helpers), and the mount points described above.

Questions for the owner:
- Colors: decide the four values from /_dev/tokens. Measured with the test values: blue A (#2c3aff) is 2.98:1 on black and 6.65:1 on white; blue B (#4d5bff) is 4.01:1 on black and 4.93:1 on white; green is 17.10:1 on black and 1.16:1 on white. Blue A is below 3:1 on black. Blue B is my own pick; you may want to choose another.
- Fonts: choose a pair from /_dev/tokens (four pairs from the research shortlist). The page screenshots were taken without the web fonts (see Checks run), so look at it in a real browser.
- Is the first-visit gate only on `/` (still proposed, build plan 3.2)? Part 1 built it that way.
- E0 ground: black or white?
- Still open from P0-01: prices, payment and what the visitor sees after an order; real RoyalRoad figures and each author's agreement; 13 or 15 covers (artwork.ts has 13 = 7 + 3 + 3); the 15 December date.
- Was the motion-library confirmation "GSAP with ScrollTrigger" meant as final? Treated as final; installed as a dependency only.

Change requests (frozen files):
- none now. Two things the owner must do that change frozen files: (1) the first `npm install` creates package-lock.json, commit it; (2) if `npm run check` reports an error in a config file (see Checks run), fix it as a Revises entry. The versions in package.json and the ESLint flat-config setup were written without being able to install.

Checks run:
- npm run check: NOT RUN. No network in this workspace; next, gsap, eslint, stylelint and @types/react are not installed. Owner: run `npm install`, then `npm run check`, then `npm run lint:selftest`.
- npm run lint:selftest: NOT RUN (needs stylelint).
- Instead I did these, none of which replaces the real checks:
  - `node --check` on scripts/shot.mjs, scripts/lint-selftest.mjs, eslint.config.mjs, next.config.mjs: all pass (syntax only).
  - TypeScript 6.0.3 over every file in src with strict and noUncheckedIndexedAccess, against minimal hand-written shims for react and next (no @types/react exists here): 0 errors. This checks imports, props and exports, not the real React and Next types.
  - A script that applies the exact property lists, regexes and unit list from .stylelintrc.json (it is not Stylelint): 0 violations in all 11 CSS files under src; it rejects all nine bad-*.css fixtures (px 13px, px in a custom property, gradient, box-shadow, blur, backdrop-filter, border-radius, hex color, rem) and passes good.css. The real Stylelint may parse differently, so run lint:selftest.
- Screenshots at 1440 and 390 of /, /covers, /thumbnails and /_dev/tokens: taken and looked at, but NOT through Next. I bundled the real components with esbuild, shimmed next/link, next/image, next/navigation and next/font, mounted them with React in Google Chrome, and served public/ for the placeholders. So CSS Modules, tokens and layouts are real; fonts were not loaded (browser fallback serif shown), next/font and the server components were not exercised. Findings: Home shows 8 screens (E0 and H1 to H7), Covers 7, Thumbnails 7, all in order; no page errors; the tokens page showed live values, contrast ratios and swatches. I found and fixed one fault: /_dev/tokens overflowed to 401px wide at 390px because the scale bars widened their grid track (fixed with minmax(0, ...) in tokens.module.css); it is 390px now. Not looked at closely: the lower sections of /_dev/tokens (two blues, font pairs) and the 390px versions of the stub pages; the owner should open /_dev/tokens in a real browser.
- Git: branch part/1-foundation created from main (main holds only the P0 log commit).

For the next part:
- Run `npm install`, commit package-lock.json, run `npm run check` and `npm run lint:selftest`, and `npm run dev`, before merging this branch to main. Phase B starts only after that and after the owner decides colors and fonts (or accepts the test values).
- Import everything through the stubs: primitives from `@/components/primitives`, `useOrder` from `@/lib/order`, `Crowd` from `@/components/crowd`, `useScrollBeats` from `@/lib/motion`, types from `@/types`, content from `@/content/<page>`, pieces from `@/content/artwork`. Replace a stub's body; keep its export name and props.
- Part 5 owns src/components/shell/Shell.tsx and src/screens/entry/ (E0 and FirstVisitGate). Part 6 owns src/components/order/OrderProvider.tsx and the real `useOrder`. Neither edits src/app/layout.tsx.
- Primitive props (Part 2): Screen { id, ground, children }; BracketLabel { children, ground? }; Rule { orientation?, weight?: 1|2, color?: white|black|green|blue }; Cells { cells: ReactNode[], columns?, indexed?, ground? }; Ticker { items: string[], glyph?, ground? }; OutlineText { children, ground? }; ArtworkImage { piece, priority?, sizes? }; OutlineFocus { children, active? }; ProgressSegments { total, current, ground? }; Button { children, variant?: main|black|white, href?, onClick? }; GiantNumeral { value, size?: s7|s8, cropped?: left|right|none, ground? }; ListOpen { items: ListOpenItem[], openId?, onOpen?, ground? }. Part 3: ScrollTrack { panels, ground? }; SheetStack { sheets, ground? }; FrameRow { frames: Piece[], activeIndex?, ground? }; FlipDetail { pieces, ground? }; SplitCompare { left, right, ground? }; FilmStrip { frames, chosenIndex?, ground? }; ScrollScale { piece, ground? }; useScrollBeats(count) returns { beat, count, reducedMotion }. These prop sets are my minimum reading of the plan; a part that needs another prop adds it as optional in its own file and says so in its log entry.
- Gaps of S6 and up use the named space variables so they step down on small screens. Colors come only from the variables; hex values live only in tokens.css.
- Stub screens use `[data-ground]` for `--bg` and `--fg` (global.css). Use these for anything that follows the ground.
- `markers.ts` is the only place marker strings are made. Part 10 replaces the `markers(...)` calls with real strings and keeps the slot names.
- proof.ts: show an item only when `verified` is true. artwork.ts: real files change `src` and drop `placeholder`; no component changes.
- Dev pages exist only under `npm run dev` (or SOS_DEV_PAGES=1). Each part adds its showcase under src/app/%5Fdev/<name>/ (folder name `%5Fdev`, URL /_dev/<name>).

## Entry P1-02: Part 1 Foundation, fixes after first run, 4 December 2026

Revises: P1-01
ID: owner and planning chat (commands run on the owner's Windows machine)
Branch: fix/p1-font-name, merged to main as pull request #2
Status: done

Built:
- No new features. Three fixes and the first install, so Part 1 now passes every check on the owner's machine.

Files created, changed, deleted:
- src/styles/fonts.ts: changed
- scripts/lint-selftest.mjs: changed
- package-lock.json: created
- public/assets/placeholder/cover-2x3.svg: deleted by mistake, then restored (no net change)
- next-env.d.ts: not changed (see below)

What changed, from and to:
- src/styles/fonts.ts: imported and used `Big_Shoulders_Display` from next/font/google -> imports and uses `Big_Shoulders`. Reason: the old name does not exist in Next 15.5.29, so `npm run typecheck` failed with TS2305. Google renamed the family to "Big Shoulders".
- scripts/lint-selftest.mjs: started Stylelint with spawnSync('npx', ...) and no shell -> the same call with `shell: true`, plus a line that stops with an error message if Stylelint could not start. Reason: on Windows npx is npx.cmd, so the call failed to start and the script read that as "rejected". Every bad fixture looked correct by accident, and good.css failed. After the change all ten fixtures behave as expected: nine rejected, good.css passed. Node prints a harmless DEP0190 deprecation warning because of shell: true.
- package-lock.json: did not exist -> created by the first `npm install` (Node v26.14.0, npm 11.21.3) and committed. Reason: reproducible installs for every ID.
- public/assets/placeholder/cover-2x3.svg: deleted in the GitHub web editor (commit 84f7c24) -> restored by revert commit 3da7b36. No net change. Reason: the owner deleted it by mistake. No file is to be edited on the GitHub website from now on.
- next-env.d.ts: `next build` rewrites it on every run -> left uncommitted and restored with `git restore next-env.d.ts`. Reason: its change is build noise.

Decisions made (within this plan):
- Colors and fonts stay as the TEST values from P1-01 (blue A #2c3aff is the default, blue B #4d5bff is available, green #d5ff02, fonts Archivo and Familjen Grotesk). The owner reported the pages as fine and chose to change them later if needed. A later change is a Revises entry that edits src/styles/tokens.css and src/styles/fonts.ts.
- The open questions of P1-01 are treated as accepted by default: E0 ground stays black, the first-visit gate appears only on `/`, and GSAP with ScrollTrigger is final.

Differences from the research document: none

Questions for the owner:
- npm audit reports 2 vulnerabilities (1 moderate, 1 high). Not examined yet. To be checked in Part 11. Do not run `npm audit fix --force`.
- Blue A measures 2.98:1 on black. Keep it, or switch to blue B (4.01:1 on black, 4.93:1 on white)?
- Which of the four font pairs? (Big Shoulders may be dropped. The first build also printed "Failed to find font override values for font Big Shoulders", a harmless warning that did not appear on the second build.)

Change requests (frozen files): none

Checks run (owner's Windows machine, Node v26.14.0, npm 11.21.3, Git 2.56.1):
- npm run typecheck: pass (after the fonts.ts fix)
- npm run lint: pass
- npm run lint:css: pass
- npm run lint:selftest: pass (after the Windows fix)
- npm run build: pass, routes /, /covers, /thumbnails, /_dev/tokens
- npm run check on main after the merge: pass
- Pages opened in a browser by the owner: reported fine. No screenshots were taken. npm run shot has not been run on Windows.

For the next part:
- The owner works on Windows in PowerShell. Do not add scripts that need bash.
- Every note under "For the next part" in P1-01 still applies, including the primitive props, the import paths and the folder ownership.
- Run `git restore next-env.d.ts` before committing if `next build` has changed it.