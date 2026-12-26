# AGENTS.md

Stars Mito: vertical shooter for the browser (Phaser 3 Arcade Physics, Vite 8, TypeScript 7 strict). Portrait 1080x1920 canvas, scaled to the window. Game text in Portuguese.

## Commands

```bash
pnpm install --frozen-lockfile
pnpm run dev        # http://localhost:5173
pnpm test           # Vitest: save, shop rules, catalogues
pnpm run build      # tsc, then vite build into dist/
pnpm run preview    # serves dist/ on http://localhost:4173
```

There is no lint. The tests do not cover scenes, so play the change in `preview` before calling it done. `run_tests.sh` builds and runs `verify_new_mechanics.py`, which needs Python Playwright installed by hand.

## Code map

- `src/main.ts`: `Phaser.Game` config. The instance is `window.game`.
- `src/scenes/`: Boot (textures), Title, Hangar, Sector (maps), Game, Dossier. Export new ones in `index.ts` and register them in `main.ts`.
- `src/scenes/game.scene.ts`: input, collisions and the main loop (about 4.8k lines). Put new logic in a service, not here.
- `src/services/`: one `*.service.ts` per mechanic. `storage.service.ts` owns the save.
- `src/art/`: canvas-painted textures. `src/data/`: maps and skins. `src/ui/`: theme, buttons, panels, HUD.

## Rules

- Max 150 lines per file. Six older files are over it; do not add to them.
- Pool projectiles and other frequent objects (`group.get()`), never create them per shot.
- Use `button()`, `panel()` and `textStyle()` from `src/ui/` for screens.
- Time in the game scene comes from `scene.time.now` or `time.delayedCall`, never `Date.now()`.
- Read and write the save only through `StorageService`: it survives blocked or corrupt `localStorage`.
- Type new entities; the remaining `any` casts are debt. A call to a missing method through `any` compiles and then freezes the game: an exception in `update` stops Phaser's loop.
- To destroy members while walking a group, use `children.each` or `getChildren().slice()`, never `children.iterate`.

## Gotchas

- To open a scene directly: `game.scene.stop('TitleScene'); game.scene.start('GameScene', { sector: 'map_rio' })` in the browser console.
- The deploy (`pages.yml`) uses `npm ci`, so a dependency change must update `package-lock.json` as well as `pnpm-lock.yaml`.
- `dist/`, `verification_*.png` and `verification_screenshots/` are output, git-ignored.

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
