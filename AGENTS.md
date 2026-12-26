# AGENTS.md

Monorepo of 16 small Expo / React Native apps (Expo SDK 58, React Native 0.88, TypeScript 6.0) plus `tools/` utilities and web projects, including Gintama Genius in `tools/gintama-genius/`, CodeStreet in `tools/code-street/`, Confluence Summarizer in `tools/confluence-summarizer/`, QuakeAPI in `tools/quake-api/`, Stars Mito in `tools/stars-mito/` and Upstream Radar in `tools/upstream-radar/`. Each `app-*/` folder is independent, with its own `package.json` and lockfile. There is no root `package.json`.

## Stack

- Expo SDK 58, React Native 0.88, React 19.3, TypeScript 6.0 (strict)
- Exception: `app-daily-affirmations` uses plain React Native 0.71
- `tools/gintama-genius/gintama-genius-web`: React 19, Vite, TypeScript, Phaser 4, Vitest + Testing Library (legacy VB.NET WinForms desktop app in `Gintama Genius/`, not built in CI)
- `tools/code-street`: React 19, Vite, Tailwind CSS v4, Express 5 + SQLite3, Jest + Testing Library + Supertest; PWA
- `tools/confluence-summarizer`: Python 3.11+, FastAPI, PostgreSQL + pgvector, uv, pytest, flake8, pyright (strict); CLI via `python -m src.cli`
- `tools/quake-api`: Node.js, Express 5, morgan, Mocha + should + supertest
- `tools/stars-mito`: Phaser 3, Vite 8, Tailwind CSS v4, TypeScript 7, Vitest; vertical shooter in the browser
- `tools/upstream-radar`: Bun, TypeScript, SQLite via `bun:sqlite`, MCP SDK, `bun test` + `tsc --noEmit`
- Node.js 22
- Package managers: pnpm in most apps, yarn 1.22 in `app-strobe-light`, Bun in `tools/upstream-radar`. Read the `packageManager` field and the lockfile of the app you touch.

## Commands

Run every command inside the app folder, for example `cd app-tally-counter`:

- Install: `pnpm install` (or the manager the app declares)
- Start: `pnpm start` (`expo start`). Also `android`, `ios`, `web` where the script exists
- Test: `pnpm test` (Jest / jest-expo; `tsc --noEmit && node --test` in `app-evangelho-do-dia`) only in apps that define it: apex-society, color-palette, decision-roulette, evangelho-do-dia, morse-code-flasher, reaction-trainer, tally-counter, tip-splitter, unit-converter-pro, voice-vault, zen-breather
- Lint and format: only where the app defines the script. Check its `package.json`
- ApexSociety (inside `app-apex-society`): `pnpm install --frozen-lockfile`, `pnpm run type-check`, `pnpm run lint`, `pnpm run test:ci`, `pnpm run build:web`
- Evangelho do Dia (inside `app-evangelho-do-dia`): `pnpm install --frozen-lockfile`, `pnpm typecheck`, `pnpm test`, `pnpm build` (Expo web export), `pnpm web`
- Gintama Genius web (inside `tools/gintama-genius/gintama-genius-web`): `pnpm install --frozen-lockfile`, `pnpm run lint`, `pnpm exec vitest run`, `pnpm run build`, `pnpm dev`
- CodeStreet (inside `tools/code-street`): `pnpm install --frozen-lockfile`, `pnpm test`, `pnpm build`, `pnpm server`, `pnpm dev`
- Confluence Summarizer (inside `tools/confluence-summarizer`): `uv sync --frozen`, `uv run flake8 src tests`, `uv run pyright src`, `uv run pytest`, `uv build`
- QuakeAPI (inside `tools/quake-api`): `pnpm install --frozen-lockfile`, `pnpm test`, `pnpm start`
- Stars Mito (inside `tools/stars-mito`): `pnpm install --frozen-lockfile`, `pnpm test`, `pnpm run build`, `pnpm run dev`, `pnpm run preview`
- Upstream Radar (inside `tools/upstream-radar`): `bun install --frozen-lockfile`, `bun run test`, `bun run demo`
- Do not assume a command at the root. `npm test` at the root does not exist

## Structure

- `app-*/`: one app each. Some have their own `AGENTS.md`, `GEMINI.md` or `README.md`
- `tools/`: CLIs, experiments and web projects with their own README (for example `tools/br-tools/pixkey-cli`, `tools/jogo-da-velha`, `tools/gintama-genius`, `tools/code-street`, `tools/confluence-summarizer`, `tools/quake-api`, `tools/stars-mito`, `tools/upstream-radar`). `tools/gintama-genius` includes the active web app in `gintama-genius-web/`, Dockerfile/nginx and legacy VB.NET files; `tools/code-street` includes its React/Vite frontend and Express/SQLite backend; `tools/confluence-summarizer` includes its FastAPI app, CLI, Python package and nested `.github/`; `tools/quake-api` includes the Express log parser API, sample logs and Mocha tests; `tools/stars-mito` includes the Phaser 3/Vite game and its nested `.github/`; `tools/upstream-radar` includes the Telegram radar, MCP server, SQLite state and nested `.github/`
- `.github/workflows/`: root CI. `validate.yml` (reusable from `juninmd/base-actions`, secret scan), `security.yml`, `sast.yml`, `apex-society.yml` (path-filtered to `app-apex-society/**`, runs type-check/lint/test/build web), `gintama-genius.yml` (path-filtered to `tools/gintama-genius/**`, runs lint/test/build), `code-street.yml` (path-filtered to `tools/code-street/**`, runs test/build), `confluence-summarizer.yml` (path-filtered to `tools/confluence-summarizer/**`, runs install/lint/pyright/test/build), `evangelho-do-dia.yml` (path-filtered to `app-evangelho-do-dia/**`, runs typecheck/test/build), `quake-api.yml` (path-filtered to `tools/quake-api/**`, runs syntax check, test and load check), `stars-mito.yml` (path-filtered to `tools/stars-mito/**`, runs test/build) and `upstream-radar.yml` (path-filtered to `tools/upstream-radar/**`, runs Bun install and `bun run test`)
- Workflows under `app-*/.github/`, `tools/code-street/.github/`, `tools/confluence-summarizer/.github/`, `tools/quake-api/.github/`, `tools/stars-mito/.github/` and `tools/upstream-radar/.github/` do not run from the root

## Conventions

- Keep each app's lockfile and manager. Do not switch managers.
- Follow the style and `AGENTS.md` of the app you touch.
- Run the app's tests and lint locally before opening a PR. Root CI does not run them for most apps (see Gotchas).

## Gotchas

- Root CI does not run app tests or lint, except `apex-society.yml` for `app-apex-society/**` and `evangelho-do-dia.yml` for `app-evangelho-do-dia/**`. `validate.yml` has no Node steps, because there is no root `package.json`. Only the secret scan runs, plus the path-filtered `apex-society.yml` workflow for `app-apex-society/**`, `gintama-genius.yml` for `tools/gintama-genius/**`, `code-street.yml` for `tools/code-street/**`, `confluence-summarizer.yml` for `tools/confluence-summarizer/**`, `evangelho-do-dia.yml` for `app-evangelho-do-dia/**`, `quake-api.yml` for `tools/quake-api/**`, `stars-mito.yml` for `tools/stars-mito/**` and `upstream-radar.yml` for `tools/upstream-radar/**`.
- Lockfiles: none in `app-daily-affirmations`, `app-hydration-tracker`, `app-pomodoro-focus`, `app-simple-bmi`, `app-strobe-light`. Do not hand-edit lockfiles.
- Do not commit `.env`, keys or secrets.
- Agent output logs (`*.log`) and `.jules/` folders are not source. They are git-ignored at the root.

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
