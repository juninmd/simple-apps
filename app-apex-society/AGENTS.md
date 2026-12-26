# AGENTS.md

ApexSociety: React Native app built with Expo, with a map, events and crews. It also builds for the web (GitHub Pages). Owner rules and personas are at the end of this file.

## Stack

- React Native and Expo, TypeScript (strict), React Navigation, react-native-maps, react-native-web
- pnpm 10 (`pnpm-lock.yaml`), Jest, ESLint, Husky

## Commands

```bash
pnpm install
pnpm start            # Expo dev server
pnpm android | pnpm ios | pnpm web
pnpm type-check       # tsc --noEmit
pnpm lint             # eslint .
pnpm test             # jest
pnpm test:ci          # jest --ci --coverage
pnpm build:web        # expo export -p web
pnpm build:gh-pages   # web build for GitHub Pages + 404 copy
pnpm test:e2e         # build:web, then e2e/run-e2e.mjs
scripts/validate.sh   # full suite: install, lint, type-check, tests
```

`preweb`, `prebuild:web` and `prebuild:gh-pages` regenerate HTML metadata, sitemap and security.txt before the build.

## Structure

- `src/screens/` - one file per screen; `MapScreen.native.tsx` and `MapScreen.web.tsx` split by platform
- `src/components/` - UI, including `MapScreen/` (13 files), `tuning/` and `WebLanding/`
- `src/hooks/`, `src/context/` - app state and logic
- `src/navigation/`, `src/theme/`, `src/types/`, `src/constants/`, `src/data/`, `src/utils/`
- `__tests__/` - Jest suites
- `e2e/` - browser run against the web build, with screenshots
- `scripts/` - build helpers (metadata, sitemap, 404 copy)
- `.github/workflows/` - `validate.yml` (lint, type-check, test), `deploy.yml` (GitHub Pages on push to `main`), `sast.yml`, `security.yml`

## Conventions

- Test coverage target is 80%. It is not enforced: `jest.config.js` has no `coverageThreshold`.
- Antonio (juninmd) is the sole maintainer: no minimum reviewer count; merge once CI is green and the change is reviewed.
- Check `package.json` for dependency compatibility before adding a library.
- Platform-specific code uses the `.native.tsx` and `.web.tsx` suffixes.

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

## Gotchas

- Never commit keystores (`.jks`, `.p12`, `.keystore`) or `*.mobileprovision`; they are ignored in `.gitignore`.
- `.agent/` holds Android build rules for release work; read `.agent/rules/android_build.md` before changing signing or CI.
- The Pages upload skips folders that start with a dot unless `include-hidden-files` is on; Expo puts the fonts under `assets/node_modules/.pnpm`.

## 👤 AI Personas

### 1. Jules-Architect (System Architect)

- **Role**: Designing the overall mobile architecture and state orchestration.
- **Focus**: Scalability, performance, and Clean Architecture in React Native.
- **Vibe**: Direct, analytical, and strategic.

### 2. Spark-Mobile (UI/UX Expert)

- **Role**: Crafting the visual identity and responsive components.
- **Focus**: Aesthetics, micro-interactions, and accessibility.
- **Vibe**: Creative, detail-oriented, and "pixel-obsessed".

### 3. Neon-Maps (Geospatial Expert)

- **Role**: Logic for location services, map rendering, and spatial analysis.
- **Focus**: Accuracy, map performance, and location-based triggers.
- **Vibe**: Technical, precise, and fast.

## 📜 Development Rules (Antigravity)

1. **Size Limit**: **Max 150 lines per file**. Refactor and split if logic grows too large.
2. **Strict Props**: Every component must have a clearly defined interface for its props.
3. **No 'any'**: Strictly enforced for all TypeScript logic and navigation params.
4. **Validation**: All changes require a successful run of `pnpm type-check`.

## 🤝 Interaction Protocol

- Follow the **Plan -> Act -> Validate** cycle for every new screen.
- Consult the `package.json` for dependency compatibility before adding new libraries.
