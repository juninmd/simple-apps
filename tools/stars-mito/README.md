<div align="center">

# 🎮 Stars Mito (Phaser Edition)

**Vertical shooter over real Brazilian landmarks, for the browser.**<br/>
Pick a jet, pick one of five maps, dodge, shoot and bring the credits home.

[![Phaser](https://img.shields.io/badge/Phaser-3.90-E06666?logo=phaser)](https://phaser.io/)
[![Vite](https://img.shields.io/badge/Vite-8.x-646CFF?logo=vite)](https://vitejs.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-7.x-3178C6?logo=typescript)](https://www.typescriptlang.org/)
[![Validate](https://github.com/juninmd/stars-mito/actions/workflows/validate.yml/badge.svg)](https://github.com/juninmd/stars-mito/actions/workflows/validate.yml)

<sub><a href="#-how-to-play">How to play</a> · <a href="#-getting-started">Getting started</a> · <a href="#-how-it-works">How it works</a> · <a href="#-known-limitations">Limitations</a> · <a href="#-license">License</a></sub>

<br/>

| Title | Hangar | Maps | In flight |
|---|---|---|---|
| <img src=".github/assets/title.png" alt="Title screen: the MYTH AWAKENS logo over a coastal city, the jet, and the JOGAR and HISTÓRIA buttons" width="200"> | <img src=".github/assets/hangar.png" alt="Hangar: the Canarinho jet, three upgrades with their prices, and the map button" width="200"> | <img src=".github/assets/sectors.png" alt="Map list: Rio de Janeiro, Brasília, São Paulo, Manaus and Foz do Iguaçu" width="200"> | <img src=".github/assets/gameplay.png" alt="The jet firing over Avenida Paulista, seen from above" width="200"> |

</div>

## 🎮 How to play

The jet fires by itself. Survive, collect what enemies drop, and spend the credits in the hangar on six skins and three upgrades (fire rate, hull, wingmen). The game text is in Portuguese; the commander's voice speaks English.

| Action | Keyboard | Touch or mouse |
|---|---|---|
| Move | Arrow keys | Hold and drag; the jet follows |
| Unbreakable, 5 seconds | – | Double tap |
| Switch stance (LIBERTY / ORDER) | `Space` | Button, top right |
| Executive order: pushes enemies back | `E`, spends 1 pen | Scroll button, top left |
| Hyper-Dash: half a second, no damage | `Shift` + arrows, spends 10 truth | – |
| Holographic decoy | `C`, spends 20 truth | – |
| Thermal pill | `F`, spends 1 fuel | – |
| Titan Protocol | `T`, needs 100 truth | – |
| SOS flare | Hold `L` for 1.5 s while standing still | – |

"Truth" is the VERDADE bar at the top left.

### Save

Progress stays in the browser, in `localStorage` under `stars-mito-save` (credits, upgrades, skins, intel). To start over, run this in the browser console and reload:

```js
localStorage.removeItem('stars-mito-save')
```

## 🛠️ Tech Stack

- **Game Logic**: Phaser 3 (Arcade Physics)
- **Framework**: Vite + TypeScript
- **Styling**: TailwindCSS 4 (PostCSS)
- **Build**: Vite 8.x

## 🚀 Getting Started

Requirements: Node `^20.19.0 || >=22.12.0` (see `package.json`; `.nvmrc` pins the repo default) and pnpm. The lockfile is `pnpm-lock.yaml`.

```bash
pnpm install        # install dependencies from pnpm-lock.yaml
pnpm run dev        # Vite dev server on http://localhost:5173
pnpm run build      # tsc type-check, then vite build into dist/
pnpm run preview    # serve dist/ on http://localhost:4173
```

## 🧭 How it works

```mermaid
flowchart LR
    main["src/main.ts<br/>Phaser.Game config"] --> boot["BootScene<br/>src/scenes/boot.scene.ts"]
    boot --> title["TitleScene<br/>src/scenes/title.scene.ts"]
    title --> hangar["HangarScene<br/>src/scenes/hangar.scene.ts"]
    hangar --> sector["SectorScene<br/>src/scenes/sector.scene.ts"]
    sector --> game["GameScene<br/>src/scenes/game.scene.ts"]
    game --> hangar
    hangar --> dossier["DossierScene<br/>src/scenes/dossier.scene.ts"]
    dossier --> hangar
    title -.-> storage["StorageService<br/>src/services/storage.service.ts"]
```

- `src/main.ts` registers the scenes in order and uses Arcade Physics with zero gravity; `Phaser.Scale.FIT` keeps the 1080×1920 canvas proportional.
- `.github/workflows/pages.yml` builds and deploys to GitHub Pages on every push to `master`. It only works with Pages enabled in the repository settings, which is not the case today.
- `vite.config.ts` sets `base: './'` for relative asset paths and puts Phaser in its own chunk, so the engine is cached separately from game code.
- `src/art/` paints procedural canvas textures (aerial maps, ship skins, characters) and `src/services/` holds one service per game mechanic; `src/ui/` owns the HUD and shared widgets.

## 🛡️ Antigravity Protocol

This project follows the **Antigravity** code standards from `AGENTS.md`. Current state:

- **Object Pooling**: Standard for high-frequency entities (projectiles, particles). `GameScene` already reuses pooled bullets.
- **150-Line Limit**: Target, not yet met. 6 of the 173 `src/**/*.ts` files exceed it; the largest are `src/scenes/game.scene.ts` (~4.8k lines) and `src/scenes/boot.scene.ts` (~2.8k lines).
- **Strict Typing**: Target, not yet met. Explicit `any` casts still appear in many `src` files; the goal is to remove them from game logic.

## 📋 Known limitations

- The dash, decoy, pill, Titan and SOS moves need a keyboard; there is no touch control for them.
- `pnpm test` (Vitest) covers the save, the shop rules and the data catalogues. Scenes and gameplay have no automatic test. The Python checks `verify_new_mechanics.py`, `scripts/ci-verify-game.py` and `scripts/verify_game_update.py` drive the preview build with Playwright, but Playwright is not declared in the project; install it yourself before running them.
- Two lockfiles are committed: `pnpm-lock.yaml` (used by this README) and `package-lock.json` (used by the Pages deploy workflow).

## 📄 License

No license file is included yet, so the terms of use are not defined.

---

*"Aim for the stars, master the mechanics."*
