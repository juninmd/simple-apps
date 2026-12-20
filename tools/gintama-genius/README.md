<div align="center">

# 🍓 Gintama Genius

**Um jogo de memória e reflexos inspirado no universo de Gintama.**<br/>
Repita sequências de cores em um tabuleiro neon renderizado com Phaser, com combo, modo Fever e conquistas.

[![Validate](https://img.shields.io/github/actions/workflow/status/juninmd/simple-apps/gintama-genius.yml?branch=main&style=for-the-badge&label=validate&labelColor=1f2937)](https://github.com/juninmd/simple-apps/actions/workflows/gintama-genius.yml)
![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge&labelColor=1f2937)

<br/>

<img src=".github/assets/screenshots/gameplay.png" alt="Partida em andamento: tabuleiro circular com quatro fatias neon (verde, vermelho, amarelo e azul), kanji 銀 no centro, HUD com pontos, nível e tempo, e a mensagem SUA VEZ" width="860" />

</div>

## 📝 Descrição

**Gintama Genius** é um web game que desafia sua memória com personagens e referências da série Gintama. Desenvolvedores com foco em animações fluidas e uma experiência de usuário divertida (e um pouco caótica, como a própria série).

<div align="center">

<img src=".github/assets/screenshots/menu.png" alt="Menu inicial com seletores de nível e tempo e o botão Iniciar Missão" width="640" />

</div>

## 🎮 Como Jogar

1. Clique em **Iniciar Missão** e escolha dificuldade e tempo.
2. Observe a sequência de cores (verde, vermelho, azul, amarelo) e repita na mesma ordem.
3. Cada acerto aumenta pontos, combo (streak) e nível; 10+ acertos seguidos ativam o **modo Fever**.
4. Controles: mouse/toque no tabuleiro, teclas `1-4`, `R G B Y` ou setas; `Esc` pausa, `M` muda o som, `H` abre a ajuda de atalhos.

## ✨ Novidades

- **Phaser 4**: o tabuleiro é renderizado em um canvas Phaser (WebGL/Canvas) com fatias neon,
  brilho em camadas, partículas aditivas a cada nota e hub giratório com o kanji 銀.
- Tabuleiro flutuante com gradiente/glow e suporte a `prefers-reduced-motion`.
- Animações suaves via tweens (acender rápido, apagar gradual) e toque com hit-test geométrico.

## 🧭 Como Funciona

```mermaid
flowchart LR
    App["App.tsx"] --> Logic["hooks/useGameLogic.ts"]
    Logic --> Engine["hooks/game/useGameEngine.ts<br/>sequência, acertos, bônus"]
    Logic --> Score["hooks/game/useGameScore.ts<br/>recorde (localStorage)"]
    Logic --> Audio["hooks/game/useAudio.ts"]
    Logic --> Hist["hooks/useScoreHistory.ts<br/>hooks/useAchievements.ts"]
    App --> Board["components/GameBoard.tsx"]
    Board --> Scene["game/BoardScene.ts<br/>Phaser"]
    Scene --> Geo["game/boardGeometry.ts"]
    Board -->|"clique, toque, teclas"| Logic
```

## 🛠️ Tech Stack

- **Frontend**: [React 19](https://react.dev/) + [Vite](https://vite.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Testes**: [Vitest](https://vitest.dev/) + [Testing Library](https://testing-library.com/)
- **Engine de jogo**: [Phaser 4](https://phaser.io/) (tabuleiro, partículas, tweens)
- **Animações de UI**: [Framer Motion](https://www.framer.com/motion/)
- **Efeitos**: [Canvas Confetti](https://www.npmjs.com/package/canvas-confetti)
- **CI/CD**: GitHub Actions (workflow `gintama-genius.yml` na raiz do monorepo, com filtro de path)
- **Deployment**: Nginx + Docker (build local; a imagem não é publicada pelo CI do monorepo)

## 🚀 Como Rodar Localmente

Requisitos: Node.js 22+ e pnpm 9+.

```bash
# A partir da raiz do monorepo simple-apps, entre na pasta da web
cd tools/gintama-genius/gintama-genius-web

# Instale as dependências (lockfile version 9)
pnpm install --frozen-lockfile

# Inicie o servidor de desenvolvimento
pnpm dev
```

## 🧪 Testes

Todos os comandos abaixo rodam em `tools/gintama-genius/gintama-genius-web/`:

```bash
# Executar testes (modo watch por padrão)
pnpm test

# Executar uma vez, sem watch
pnpm exec vitest run

# Executar testes com cobertura
pnpm exec vitest run --coverage

# Lint
pnpm lint

# Type check + build de produção
pnpm build
```

## 📦 Build

```bash
pnpm build
```

O build gera arquivos otimizados em `dist/` com:
- Minificação via Terser
- Source maps para debug
- Code splitting (vendor, motion, phaser, confetti chunks)
- Cache busting com hashes nos arquivos

## 🔍 Qualidade

- **Linting**: ESLint com TypeScript (`pnpm lint`)
- **Type Checking**: TypeScript strict mode (`pnpm build` roda `tsc -b`)
- **Test Coverage**: limiares configurados em `vite.config.ts` (80% statements, functions e lines; 75% branches)
- **Segurança**: Gitleaks via workflows da raiz do monorepo (`security.yml` e `validate.yml`)

## 🐳 Docker

```bash
# Construir imagem (a partir da raiz do monorepo simple-apps)
docker build -t gintama-genius tools/gintama-genius

# Executar container
docker run -p 8080:8080 gintama-genius
# abra http://localhost:8080 (o container roda sem root, por isso a porta 8080)
```

## 📦 Deployment

No monorepo `simple-apps`, os workflows próprios do repositório original foram substituídos pelo CI da raiz:

| Workflow (raiz) | Gatilho | Ação |
|-----------------|---------|------|
| `gintama-genius.yml` | PR/push que alteram `tools/gintama-genius/**` | Install, lint, Vitest e build do app web |
| `validate.yml` | PR e push em `main` | Varredura de segredos via `juninmd/base-actions` |
| `security.yml` | push em `main` e semanal | Security scan via `juninmd/base-actions` |
| `sast.yml` | push em `main` e manual | SAST via `juninmd/base-actions` |

Os antigos workflows de deploy Docker/GHCR, GitHub Pages e release drafter não rodam neste monorepo; a imagem Docker é construída localmente com o comando acima.

## 📁 Estrutura do Projeto

```
tools/gintama-genius/
├── gintama-genius-web/
│   ├── src/
│   │   ├── components/    # Componentes React (HUD, menus, GameBoard)
│   │   ├── game/          # Cena Phaser (BoardScene) e geometria do tabuleiro
│   │   ├── hooks/         # Custom hooks
│   │   ├── utils/         # Utilitários
│   │   ├── styles/        # Arquivos CSS
│   │   └── assets/        # Recursos estáticos
│   ├── public/            # Arquivos públicos
│   └── ...config files
├── Gintama Genius/        # Versão desktop original em VB.NET (Windows Forms)
├── Dockerfile             # Build da imagem Nginx (contexto: tools/gintama-genius)
└── nginx.conf
```

## ⚠️ Limitações Conhecidas

> [!NOTE]
> A cobertura atual está abaixo dos limiares configurados em `vite.config.ts` (80% statements/functions/lines, 75% branches), então `pnpm exec vitest run --coverage` termina com erro de threshold. `src/game/BoardScene.ts` fica fora da cobertura.

- No monorepo `simple-apps`, a branch padrão é `main`.
- O recorde, o histórico de pontuação e as conquistas ficam no `localStorage` do navegador; não há servidor.

## 🔐 Variáveis de Ambiente

O app web não lê variáveis de ambiente em runtime. O workflow de CI não precisa de segredos extras; usa o `GITHUB_TOKEN` automático apenas para o checkout.

## 🤝 Contribuindo

Veja [CONTRIBUTING.md](CONTRIBUTING.md) para guidelines de contribuição.

## 📄 Licença

MIT

---

> "ZURA JA NAI, KATSURA DA!"
