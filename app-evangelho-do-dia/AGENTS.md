# AGENTS.md

Evangelho do Dia: a daily Catholic Gospel reader for mobile and web, built with Expo. It shows the liturgical reading, text-to-speech narration, meditation, prayer and a daily purpose. A Node script scrapes the day's Gospel and a second one sends it through Telegram.

## Stack

- Expo (managed workflow, `expo` ~58 in `package.json`), React Native, React
- TypeScript with strict typing (`tsconfig.json`)
- `expo-speech` (pt-BR narration), AsyncStorage (preferences and favorites). No navigation or state library
- Node scripts: axios, parse5 and css-select (scraper), Telegram delivery (`scripts/send-telegram.js`)
- Package manager: pnpm only (`packageManager`, `pnpm-lock.yaml`). Node 24 in CI and Docker; the tests also run on 22

## Commands

```bash
pnpm install --frozen-lockfile
pnpm test                          # tsc --noEmit + node --test; the gate before any PR
node --test tests/scripts.test.js  # one file
pnpm build                         # expo export to dist/; also a CI gate
pnpm web                           # dev server on :8081
pnpm scrape                        # needs network; writes gospel-data.json (gitignored)
```

- `pnpm send-telegram` posts to a real channel. Never run it to test: use `formatGospelMessage` in `tests/scripts.test.js`.
- There is no linter.

## Structure

- `App.tsx`: root screen, daily navigation (yesterday, today, tomorrow), theme toggle
- `components/`: UI pieces (`Header`, `ReadingView`, `HeroQuoteCard`, `AudioPlayerBar`, `ReflectionView`, `PrayerPurposeView`, `FavoritesView`, `LiturgicalBadge`, `FontSizeModal`, `Logo`, `Toast`)
- `services/`: `gospel-service.ts` (liturgy and texts), `speech-service.ts` (narration), `storage-service.ts` (preferences and favorites)
- `assets/`: `logo.svg` is the source artwork; `icon.png`, `adaptive-icon.png`, `splash.png`, `favicon.png`, `logo-mark.png` and `public/apple-touch-icon.png` are renders of it
- `theme/`: colors, contrast and liturgical colors. `types/`: shared types
- `scripts/`: backend utilities (`scrape-gospel.js`, `send-telegram.js`)
- `docs/`: `scraper.md`, `telegram.md`, `architecture.md`, `roadmap.md`, `references.md`. PR screenshots go to `docs/evidence/`

## Conventions

- Expo managed workflow: `android/` and `ios/` are generated, not versioned.
- Rules with no UI (calendar, dates, message format) live in modules without React imports, so `node --test` loads the `.ts` directly. Only `import type` from other local files there: Node does not resolve extensionless paths.
- Every touchable has `accessibilityRole` and `accessibilityLabel` with a 44 px target (`hitSlop` counts). Check 320 and 390 px, light and dark.
- Liturgical content is in Portuguese (pt-BR).
- Serif text uses `fonts.reading*` from `theme/` (Literata, one file per weight). Never add `fontWeight` or `fontStyle` to those styles: Android would fall back to the system font.

## Gotchas

- The app does not use the scraper: it rotates three hand-picked readings in `services/gospel-service.ts`. The scraper only feeds Telegram. The source of the daily text is the owner's decision, and Bible translations are copyrighted: do not paste new passages.
- Season, color and cycle come from the date (`services/liturgical-calendar.ts`), never from the text.
- Dates are local calendar days. `toISOString()` is UTC and is already tomorrow after 21h in Brazil.
- `app.config.js` sets `baseUrl` only when `EXPO_BASE_URL` exists (GitHub Pages). Docker serves from `/`, so never hardcode an asset path.
- Every push to `master` publishes the Docker image and GitHub Pages.
- The scripts read `process.env`, not `.env`. Never commit `.env`, bot tokens or chat IDs.

<!-- base-actions-main-policy -->
## GitHub Actions — padrão obrigatório (@main)

- Referencie as actions internas sempre pelo branch, nunca por SHA:
  - `uses: juninmd/base-actions/<action>@main`
  - `uses: juninmd/base-actions/.github/workflows/<arquivo>.yml@main`
- Não fixe `@<sha>` em `juninmd/base-actions`: a atualização é centralizada no
  `main` e passa a valer no próximo run.
- PRs cujos checks não iniciam por billing/spending limit são mesclados pelo bot central
  `juninmd/base-actions/.github/workflows/auto-merge-billing-blocked.yml`.
  Para impedir o merge automático de um PR, aplique a label `do-not-merge`.
