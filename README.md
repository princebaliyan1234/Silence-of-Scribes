# Silence of Scribes

Website for Silence of Scribes: YouTube thumbnails, illustrated covers and photographic covers.
Next.js (App Router), React, TypeScript strict, CSS Modules with CSS variables, GSAP with ScrollTrigger.

The design authority is `Silence_of_Scribes_Website_Research_Document.md`. The way the work is divided is
`Silence_of_Scribes_Build_Plan.md`. Every session is recorded in `PROJECT_LOG.md`. This repo holds the
result of Part 1 (Foundation): the framework, the tokens, the contracts and stubs for everything else.
There is no real screen, component or copy yet.

## First run

```
npm install
npm run check
npm run dev
```

Part 1 was written in a workspace with no network, so `npm install` and `npm run check` had not been run
when it was handed over. The first `npm install` creates `package-lock.json`: commit it. See PROJECT_LOG.md.

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | Development server. The `/_dev/*` pages exist here. |
| `npm run check` | Typecheck, ESLint, Stylelint, production build. Every part runs this before handing over. |
| `npm run shot -- /route` | Starts the dev server and writes screenshots at 1440 and 390 wide into `.shots/`. Several routes may be given. `SHOT_URL` uses a running server. `SHOT_CHROME` picks the browser. |
| `npm run lint:selftest` | Proves the Stylelint rules: every `scripts/fixtures/bad-*.css` must be rejected, `good.css` must pass. |
| `npm run typecheck`, `lint`, `lint:css`, `build` | The parts of `check`, one at a time. |

## Routes

| Route | What it is |
|---|---|
| `/` | Home. Part 1 renders the first-visit screen E0 and then Home. Part 5 makes the gate real. |
| `/covers`, `/thumbnails` | The two service pages. |
| `/_dev/tokens` | Test page: scale, named space, type steps, the four colors on black and white with live contrast, buttons, two blues, four font pairs. The owner decides colors and fonts here. |
| `/api/order` | Part 6. |

The folder is `src/app/%5Fdev` because Next.js treats a folder starting with `_` as private. `%5F` gives the
literal URL `/_dev/...`. The pages return 404 in a production build unless `SOS_DEV_PAGES=1`.

## The rules, short

- Four flat colors: black and white for space, green for the one focal point, blue for the main order button and the lines that point to it. No tints, gradients, shadows, blur, grain or frosted glass. Square corners. No emojis.
- One scale for space and type (`src/styles/tokens.css`). Use the variables. Use the named space variables (`--space-section-open` and so on) for gaps of S6 and up, because they step down on small screens.
- Artwork keeps its own colors and is never altered at rest.
- No text lives in a component. Text is in `src/content/*.ts`; until Part 10 each slot is a visible marker like `[[H3.headline]]`.
- Nothing is invented. Missing material is a marker or a placeholder (`placeholder: true`, `verified: false`).

Stylelint rejects: a length that is not a scale variable, `0`, `%`, a viewport unit, `fr`, or a 1px/2px line;
hex, named and function colors outside `tokens.css`; gradients; `box-shadow`, `text-shadow`, `blur`,
`backdrop-filter`; `border-radius`. Media-query breakpoints are written as pixels (768 and 1280) because
queries cannot use variables.

## Folder tree

```
src/app/                routes only; layout.tsx mounts <OrderProvider> and <Shell>
src/components/primitives/   Part 2 and 3 (StubBox.tsx is the shared Part 1 stub helper)
src/components/shell/        Part 5   Shell stub (navigation, footer)
src/components/crowd/        Part 4   Crowd stub
src/components/order/        Part 6   OrderProvider stub
src/screens/<page>/          E0, H1-H7, C1-C7, T1-T7 as stubs; index.ts lists a page's screens in order
src/screens/registry.tsx     ScreenEntry and <ScreenList />
src/screens/ScreenStub.tsx   Part 1 only; real screens stop importing it
src/content/                 copy markers, artwork.ts, proof.ts
src/lib/motion, src/lib/order
src/styles/                  tokens.css, global.css, fonts.ts
src/types/                   the frozen contracts
```

## How a part replaces a stub

Keep the export name and the props. Change the body. Pages and other parts keep their imports.
Replace a screen by building it from primitives and no longer importing `ScreenStub`. Each screen keeps
exporting `meta`. Primitives are imported from `@/components/primitives`; that barrel is not edited.

## Fonts

Loaded only in `src/styles/fonts.ts` through `next/font/google` (needs network at build time). Used through
`--font-display` and `--font-text` in `global.css`. Archivo and Familjen Grotesk are TEST stand-ins.

## Git

`main` always passes `npm run check`; only the owner merges to it. One branch per part,
`part/<n>-<name>`, commit messages start with `[P<n>]`. See build plan section 5.
