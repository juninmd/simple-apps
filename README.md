<div align="center">

<img src=".github/assets/readme-header.svg" alt="Grade com os 16 apps da coleção, um por pasta app-*" width="860" />

# Simple Apps Collection

**Monorepositório com 16 apps móveis pequenos, cada um com uma utilidade específica, em Expo / React Native, e o jogo web Gintama Genius em React / Vite / Phaser.**<br/>
Cada pasta `app-*` é independente: pasta própria, `package.json` e dependências próprias. Todo comando roda dentro da pasta do app.

[![Expo](https://img.shields.io/badge/Expo_SDK-58.x-000020?style=flat-square&logo=expo)](https://expo.dev/)
[![React Native](https://img.shields.io/badge/React_Native-0.88-61DAFB?style=flat-square&logo=react)](https://reactnative.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178C6?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)

</div>

> Para rodar um app, entre na pasta dele: `cd app-tally-counter && pnpm install && pnpm start`. Não há `package.json` na raiz.

## Por que

Escopo: cada app faz uma coisa só, e a coleção não tem um app principal.

- **Independente.** Cada pasta tem seu `package.json`, seu lockfile (ou nenhum) e seus scripts.
- **Sem configuração.** Nenhuma variável de ambiente é exigida (ver [Configuração](#configuração)).
- **Roda no navegador.** 15 dos 16 apps têm script `web`.

## Tour

<div align="center">

<img src=".github/assets/app-tally-counter.png" alt="Tela principal do Tally Counter com o contador em 0, botões de mais e menos e um banner de anúncio de exemplo" width="320" />

<sub><b>app-tally-counter</b>, capturado do <code>expo start --web</code> em 480 px de largura.</sub>

</div>

TODO(screenshot): telas principais dos outros 15 apps. Não capturadas: exigem `pnpm web` em cada pasta (app-daily-affirmations não tem script `web`; precisa de emulador).

## Instalação e uso

### Requisitos

- Node.js 22.
- pnpm 10.34.5 nos apps que declaram `packageManager`; `app-strobe-light` declara yarn 1.22; onde não há lockfile, use o gerenciador indicado na tabela.
- Expo Go em um dispositivo, ou emulador Android/iOS, para abrir o app. `expo start --web` abre no navegador.

```bash
git clone https://github.com/juninmd/simple-apps.git
cd simple-apps/app-tally-counter   # qualquer pasta app-*
pnpm install                       # packageManager: pnpm@10.34.5
pnpm start                         # expo start (também: android, ios, web)
```

## Apps

| Pasta | Descrição | Gerenciador | Scripts úteis |
|-------|-----------|-------------|---------------|
| `app-apex-society` | Plataforma social para entusiastas de carros: mapa, eventos e equipes | pnpm | `type-check`, `lint`, `test`, `test:ci`, `build:web` |
| `app-color-palette` | Gerador e explorador de paletas de cores | pnpm | `test` |
| `app-daily-affirmations` | Afirmações diárias positivas (React Native 0.71 puro, sem Expo SDK 58) | sem lockfile | `lint` |
| `app-decision-roulette` | Roleta para decisões aleatórias | pnpm | `test`, `lint`, `format`, `e2e` (Maestro) |
| `app-evangelho-do-dia` | Evangelho diário com liturgia, meditação, oração, narração e favoritos | pnpm | `typecheck`, `test`, `build` |
| `app-hydration-tracker` | Monitoramento de ingestão de água | sem lockfile | `start`, `android`, `ios`, `web` |
| `app-morse-code-flasher` | Conversor e piscador de código Morse | pnpm | `test`, `lint` |
| `app-pomodoro-focus` | Timer Pomodoro para foco | sem lockfile | `lint` |
| `app-reaction-trainer` | Treinador de tempo de reação | pnpm | `test`, `lint`, `format` |
| `app-simple-bmi` | Calculadora de IMC | sem lockfile | `start`, `android`, `ios`, `web` |
| `app-strobe-light` | Efeito de luz estroboscópica | sem lockfile (yarn 1.22 em `packageManager`) | `start`, `android`, `ios`, `web` |
| `app-tally-counter` | Contador simples | pnpm | `test` |
| `app-tip-splitter` | Divisor de conta e gorjeta | pnpm | `test`, `lint` |
| `app-unit-converter-pro` | Conversor de unidades | pnpm | `test` |
| `app-voice-vault` | Gravador e armazenamento de voz | pnpm | `test` |
| `app-zen-breather` | Exercício guiado de respiração | pnpm | `test`, `lint`, `format` |

Os scripts da tabela vêm do `package.json` de cada app. Onde não há lockfile, use o gerenciador de sua preferência (o README do app indica o recomendado).

## Ferramentas (`tools/`)

Além dos apps móveis, `tools/` reúne utilitários e jogos web, cada um com README e comandos próprios:

| Pasta | Descrição | Stack |
|-------|-----------|-------|
| `tools/backup-sentinel` | Copia o SQLite dos pods e valida a cópia com integrity_check e contagem de linhas | Bun/TypeScript |
| `tools/code-street` | Bolsa simulada de features (IPO, trading, opções, ETFs, PWA) com API Express + SQLite | React/Vite/JavaScript + Express/SQLite |
| `tools/confluence-summarizer` | Backup, curadoria e refino de documentação do Confluence com agentes de IA | Python/FastAPI/PostgreSQL (pgvector) |
| `tools/cron-sentinel` | Dead-man's switch para jobs agendados, com alerta no Telegram | Bun/TypeScript |
| `tools/extract-acts` | Converte transcrições de reunião em listas de tarefas no terminal | TypeScript |
| `tools/gate` | Forward-auth do Traefik com senha, TOTP opcional e cookie SSO assinado | Bun/TypeScript |
| `tools/gintama-genius` | Jogo de memória e reflexos com tabuleiro neon Phaser, combo, modo Fever e conquistas (inclui versão desktop VB.NET legada em `Gintama Genius/`) | React/Vite/TypeScript/Phaser (+ VB.NET legado) |
| `tools/hookrelay` | Inspetor e relay de webhooks com verificação HMAC e fan-out | Bun/TypeScript |
| `tools/jobrunner` | Cron-as-a-service para disparar requisições HTTP agendadas com histórico | Bun/TypeScript |
| `tools/jogo-da-velha` | Jogo da velha contra uma LLM (Ollama ou API compatível com OpenAI), com fallback tático e provocações | Bun/TypeScript |
| `tools/llm-bench` | Placar determinístico de modelos em gateways OpenAI-compatible | Bun/TypeScript |
| `tools/minesweep` | Campo minado no navegador, sem dependências | JavaScript |
| `tools/nfc-this-week` | Lê recibos NFC-e e divide a conta, 100% local | React/Vite/TypeScript |
| `tools/notify-hub` | Gateway de notificações com fan-out para Telegram, Discord e webhooks | Bun/TypeScript |
| `tools/quake-api` | API REST que interpreta logs de Quake 3 Arena e devolve partidas, jogadores e kills em JSON | Node.js/Express/Mocha |
| `tools/release-orchestrator` | Agenda releases, publica tags, faz rollback e notifica | TypeScript/Node.js |
| `tools/saude-diaria` | Digest diário de saúde (RSS + IA + Telegram) | Bun/TypeScript |
| `tools/stars-mito` | Shooter vertical no navegador com Phaser 3 sobre marcos brasileiros, hangar, skins e upgrades | Phaser 3/Vite/TypeScript |
| `tools/upstream-radar` | Watchlist das dependências usadas nos seus repos, releases com risco e digest no Telegram (MCP somente leitura) | Bun/TypeScript |

O `tools/gintama-genius` preserva a pasta `gintama-genius-web/` (app web ativo) e a pasta `Gintama Genius/` (VB.NET WinForms legado). Para rodar localmente:

```bash
cd tools/gintama-genius/gintama-genius-web
pnpm install --frozen-lockfile
pnpm dev
```

O `tools/code-street` traz frontend React/Vite com PWA, backend Express + SQLite e testes Jest. Para
rodar localmente:

```bash
cd tools/code-street
pnpm install --frozen-lockfile
pnpm test
pnpm build
pnpm server        # API + interface em http://localhost:3000
```

O `tools/stars-mito` é um shooter vertical com Phaser 3, Vite e TypeScript, com testes Vitest. Para
rodar localmente:

```bash
cd tools/stars-mito
pnpm install --frozen-lockfile
pnpm test
pnpm run build
pnpm run preview   # build em http://localhost:4173
```

O `tools/confluence-summarizer` traz API FastAPI, CLI (`python -m src.cli`) e pipeline de
backup/curadoria/refino em Python com `uv`. Para rodar localmente:

```bash
cd tools/confluence-summarizer
uv sync --frozen
uv run flake8 src tests
uv run pyright src
uv run pytest
uv build
```

O `tools/quake-api` expõe uma API REST Node/Express que lê logs de Quake 3 Arena e responde
`GET /api/v1/games`, `GET /api/v1/games/:game` e `/health`. Para rodar localmente:

```bash
cd tools/quake-api
pnpm install --frozen-lockfile
pnpm test
pnpm start          # API em http://localhost:4500
```

O `tools/upstream-radar` monta uma watchlist das dependências usadas nos seus repos, acompanha
releases com nota de risco e envia digest no Telegram, além de expor um servidor MCP somente
leitura. Para rodar localmente:

```bash
cd tools/upstream-radar
bun install --frozen-lockfile
bun run test        # bun test + tsc --noEmit
bun run demo        # watchlist, digest e auditoria com dados de exemplo, sem rede
```

Sub-utilitários em `tools/br-tools/`:

| Pasta | Descrição | Stack |
|-------|-----------|-------|
| `tools/br-tools/pixkey-cli` | Valida, gera e formata chaves PIX (CPF, CNPJ, e-mail, telefone e EVP/aleatória) | Node.js |
| `tools/br-tools/cep-lookup-cli` | Consulta CEP no ViaCEP, em lote e com saída JSON | Python |
| `tools/br-tools/feriado` | Feriados nacionais, estaduais e municipais, com exportação iCal | Python |
| `tools/br-tools/br-faker` | Gera dados brasileiros falsos para testes | Python |
| `tools/br-tools/brasilidade-app` | Enciclopédia e quiz de cultura brasileira em CLI e web | Python/JS |
| `tools/br-tools/cnpj-checker-cli` | Valida CNPJ e consulta dados da Receita Federal | Node.js |
| `tools/br-tools/cnpj-validation-bot` | Bot e biblioteca de validação de CNPJ no Telegram | Python/Node.js |
| `tools/br-tools/feriado-br-cli` | Lista e filtra feriados brasileiros com saída JSON | Python |

Exemplo com o Pixkey CLI:

```bash
cd tools/br-tools/pixkey-cli
node src/cli.js generate evp
node src/cli.js validate 123e4567-e89b-12d3-a456-426614174000
```

As ferramentas não entram no `package.json` da raiz nem no CI; rode os comandos dentro de cada pasta.

## Como funciona

```mermaid
flowchart LR
  PR["Pull request ou push em main"] --> V[".github/workflows/validate.yml"]
  V --> RV["base-actions reusable-validate.yml"]
  RV --> VP["validate-pr/action.yml"]
  VP --> SEC["Varredura de segredos"]
  VP -.->|"passos Node: só com package.json na raiz (não existe)"| NODE["install, build, lint, test, audit"]
  PUSH["Push em main"] --> SECW[".github/workflows/security.yml"]
  SECW --> RSEC["base-actions reusable-security-scan.yml"]
  PUSH --> SAST[".github/workflows/sast.yml"]
  SAST --> RSAST["base-actions reusable-sast.yml"]
  EV["issues, PRs, reviews, comentários ou manual"] --> CS[".github/workflows/comments-scan.yml"]
  CS --> RC["base-actions reusable-comments-scan.yml"]
  APP["app-*/package.json"] --> SC["scripts start, test, lint, format"]
  LOCK["lockfile de cada app"] --> INST["pnpm ou yarn dentro da pasta"]
  APEX["app-apex-society/**"] --> AW[".github/workflows/apex-society.yml"]
  EVA["app-evangelho-do-dia/**"] --> EWP[".github/workflows/evangelho-do-dia.yml"]
  TOOLS["tools/gintama-genius/**, tools/code-street/**, tools/confluence-summarizer/** e tools/stars-mito/**"] --> TW[".github/workflows/gintama-genius.yml, code-street.yml, confluence-summarizer.yml e stars-mito.yml"]
  QUAKE["tools/quake-api/**"] --> QW[".github/workflows/quake-api.yml"]
  UP["tools/upstream-radar/**"] --> UW[".github/workflows/upstream-radar.yml"]
```

- **Sem `package.json` na raiz:** o CI não instala nem testa a maioria dos `app-*`; a varredura de segredos roda sempre no PR, o workflow `apex-society.yml` cobre type-check/lint/testes/build web de `app-apex-society/**`, o workflow `evangelho-do-dia.yml` cobre typecheck/testes/build de `app-evangelho-do-dia/**`, e os workflows `gintama-genius.yml`, `code-street.yml`, `confluence-summarizer.yml` e `stars-mito.yml` rodam lint/testes/build apenas quando a pasta correspondente muda.
- **QuakeAPI:** o workflow `quake-api.yml` roda instalação, checagem de sintaxe, testes e verificação de carga apenas quando `tools/quake-api/**` muda.
- **Upstream Radar:** o workflow `upstream-radar.yml` roda `bun install --frozen-lockfile` e `bun run test` (testes + typecheck) apenas quando `tools/upstream-radar/**` muda.
- **Lockfile por app:** nenhum lockfile fica na raiz; cada pasta usa o gerenciador que declara, e cinco delas não têm lockfile.

## Gates de CI

Só os workflows em `.github/workflows/` da raiz rodam no GitHub:

| Workflow | Quando | O que checa |
|----------|--------|-------------|
| `validate.yml` | PR e push em `main` | Reusable `juninmd/base-actions` `reusable-validate.yml` (action `validate-pr`): varredura de segredos no intervalo do PR. Os passos Node (install, build, lint, test, audit) só rodam se existir `package.json` na raiz; como não existe, **não cobrem nenhum app** |
| `apex-society.yml` | PR e push em `main` com mudanças em `app-apex-society/**`, manual | Instala dependências com pnpm 10 (lockfile congelado) e roda `type-check`, `lint`, `test:ci` (Jest) e `build:web` (Expo) com Node 22; actions de terceiros fixadas por SHA |
| `gintama-genius.yml` | PR e push em `main` com mudanças em `tools/gintama-genius/**`, manual | Instala dependências do app web (`gintama-genius-web/`) e roda `lint`, `vitest run` e `build` com Node 22 e pnpm 9; actions de terceiros fixadas por SHA |
| `code-street.yml` | PR e push em `main` com mudanças em `tools/code-street/**`, manual | Instala dependências com pnpm 10 e roda `pnpm test` (Jest) e `pnpm build` (Vite) com Node 22; actions de terceiros fixadas por SHA |
| `confluence-summarizer.yml` | PR e push em `main` com mudanças em `tools/confluence-summarizer/**`, manual | Instala dependências com `uv sync --frozen` e roda `flake8 src tests`, `pyright src`, `pytest` e `uv build`; actions de terceiros fixadas por SHA |
| `evangelho-do-dia.yml` | PR e push em `main` com mudanças em `app-evangelho-do-dia/**`, manual | Instala dependências com pnpm 10 e roda `pnpm typecheck`, `pnpm test` (Node test) e `pnpm build` (`expo export --platform web`) com Node 22; actions de terceiros fixadas por SHA |
| `quake-api.yml` | PR e push em `main` com mudanças em `tools/quake-api/**`, manual | Instala dependências com pnpm 10, checa sintaxe, roda `pnpm test` (Mocha) e verifica a carga do app com Node 22; actions de terceiros fixadas por SHA |
| `stars-mito.yml` | PR e push em `main` com mudanças em `tools/stars-mito/**`, manual | Instala dependências com pnpm 10 e roda `pnpm test` (Vitest) e `pnpm run build` (tsc + Vite) com Node 22; actions de terceiros fixadas por SHA |
| `upstream-radar.yml` | PR e push em `main` com mudanças em `tools/upstream-radar/**`, manual | Instala dependências com Bun 1.4.4 (`--frozen-lockfile`) e roda `bun run test` (`bun test` + `tsc --noEmit`); actions de terceiros fixadas por SHA |
| `security.yml` | push em `main`, semanal (domingo 00:00 UTC), manual | Reusable `reusable-security-scan.yml` do `juninmd/base-actions` (Gitleaks + TruffleHog no histórico git), com `permissions: contents: read` |
| `sast.yml` | push em `main`/`master`, manual | Reusable `reusable-sast.yml` do `juninmd/base-actions` com `fail-semgrep: false` (TruffleHog, Trivy, Semgrep e zizmor) |
| `comments-scan.yml` | `issues`, `issue_comment`, `pull_request_review`, `pull_request_review_comment` e manual (sem cron) | Reusable `reusable-comments-scan.yml` do `juninmd/base-actions` (Gitleaks + TruffleHog em issues, PRs, reviews e comentários) com `contents: read`, `issues: read` e `pull-requests: read` |

Os workflows da raiz chamam os guardrails do `juninmd/base-actions` sempre por `@main` (validate, security-scan, sast e comments-scan). O release-drafter não está configurado na raiz; os `release-drafter.yml` dentro de `app-*/.github/` não são executados pelo GitHub neste monorepo.

Na prática, testes e lint dos `app-*` só rodam no CI para `app-apex-society` (type-check, lint, test e build web via workflow `apex-society.yml`) e para `app-evangelho-do-dia` (typecheck, test e build via workflow `evangelho-do-dia.yml`); para os demais, rode-os localmente. Os workflows dentro de `app-*/.github/` (build-apk, ci, release-drafter etc.), de `tools/code-street/.github/`, de `tools/confluence-summarizer/.github/`, de `tools/quake-api/.github/`, de `tools/stars-mito/.github/` e de `tools/upstream-radar/.github/` ficam em subpastas e não são executados pelo GitHub neste repositório.

## Configuração

Nenhuma variável de ambiente é exigida pelos apps.

## Desenvolvimento

Dentro da pasta do app, apenas nos que definem o script (ver tabela de apps):

```bash
pnpm test      # jest (jest-expo)
pnpm lint      # eslint . (pomodoro-focus usa `expo lint`)
pnpm format    # prettier --write . (decision-roulette, reaction-trainer, zen-breather)
```

Não há comando de teste, lint ou build na raiz. Um build de APK/EAS não é definido nos `package.json`.

## Contribuição

Convenções para agentes e contribuidores estão em [`AGENTS.md`](AGENTS.md). Dez dos 16 apps têm `CONTRIBUTING.md` na própria pasta.

## Limitações conhecidas

- Fora `app-apex-society` (coberto por `apex-society.yml`) e `app-evangelho-do-dia` (coberto por `evangelho-do-dia.yml`), testes e lint dos apps não rodam no CI: o gate de PR não instala nenhum app (ver [Gates de CI](#gates-de-ci)).
- Workflows em `app-*/.github/`, `tools/code-street/.github/`, `tools/confluence-summarizer/.github/` e `tools/stars-mito/.github/` não são executados pelo GitHub neste repositório.
- Workflows em `tools/quake-api/.github/` também não são executados pelo GitHub neste repositório.
- Workflows em `tools/upstream-radar/.github/` também não são executados pelo GitHub neste repositório.
- Cinco apps sem lockfile (`app-daily-affirmations`, `app-hydration-tracker`, `app-pomodoro-focus`, `app-simple-bmi`, `app-strobe-light`) instalam versões de dependências não travadas.
- `app-daily-affirmations` usa React Native 0.71 puro, fora do Expo SDK 58 dos demais apps; seu script `test` existe, mas o repositório não contém testes para ele.
- Só o `app-evangelho-do-dia` define script `build` (`expo export --platform web`). A geração de APK fica em `build-apk.yml`, dentro de cada app que o tem, e não é executada aqui.

## Licença

Este repositório não tem arquivo `LICENSE`; a licença ainda não foi definida.
