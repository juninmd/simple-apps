# CodeStreet — The Feature Futures Exchange

[![React 19](https://img.shields.io/badge/frontend-React%2019-blue.svg)](https://react.dev/)
[![Node.js](https://img.shields.io/badge/backend-Node.js-green.svg)](https://nodejs.org/)
[![Tailwind CSS v4](https://img.shields.io/badge/UI-Tailwind%20v4-blueviolet.svg)](https://tailwindcss.com/)
[![PWA](https://img.shields.io/badge/mobile-PWA%20Ready-orange.svg)](./public/manifest.webmanifest)
[![Tests](https://img.shields.io/badge/tests-Jest%20%2B%20Testing%20Library-red.svg)](./jest.config.js)

CodeStreet é uma simulação de bolsa para features de produto: usuários abrem IPOs (S-1), negociam
posições compradas ou vendidas em features do roadmap, compram opções e acompanham índices (ETFs)
sintéticos. O projeto é um SaaS de demonstração com frontend React 19/Vite/PWA e backend
Express + SQLite, com Stripe simulado e recursos de IA via Gemini.

Neste monorepo (`juninmd/simple-apps`) o projeto vive em `tools/code-street`; todos os comandos
abaixo rodam dentro dessa pasta.

## Screenshots

### Exchange / Board

![Exchange com índices, mapa de mercado e listagem de features](docs/evidence/codestreet-exchange.png)

### Portfólio e Empire

| Portfólio | SaaS Empire |
| --- | --- |
| ![Portfólio com posições compradas e vendidas, preço atual e ganho](docs/evidence/codestreet-portfolio.png) | ![Empire com renda por segundo e loja de infraestrutura](docs/evidence/codestreet-empire.png) |

### Executive Dashboard

![Painel administrativo com receita, fila de mercado e workspaces](docs/evidence/codestreet-admin-wealth.png)

### Mobile (PWA)

<img src="docs/evidence/codestreet-mobile.png" alt="CodeStreet em viewport mobile" width="320" />

## Stack

| Camada | Tecnologia |
| --- | --- |
| Frontend | React 19, Vite, React Router, Tailwind CSS v4, Recharts, lucide-react, `vite-plugin-pwa` |
| Backend | Node.js, Express, SQLite3 (`sqlite3`), `@google/genai`, `stripe` |
| Testes | Jest (jsdom + Testing Library), Supertest, Playwright (verificação visual) |
| Gerenciadores | `pnpm` (recomendado; `pnpm-lock.yaml` e `package-lock.json` estão versionados) |

## Rodando localmente

Pré-requisitos: Node.js 22.12+ e `pnpm`.

```bash
pnpm install

# Backend na porta 3000
pnpm server

# Frontend Vite na porta 5173 (proxy /api -> localhost:3000)
pnpm dev
```

O mercado começa vazio. Abra a primeira oferta pelo botão **File IPO (S-1)** ou pela API:

```bash
curl -X POST localhost:3000/api/features -H 'content-type: application/json' \
  -d '{"title":"Dark Mode","category":"frontend","initial_pledge":2500}'
```

Depois de `pnpm build`, a API também serve a interface em `http://localhost:3000`. Com Docker:

```bash
docker build -t code-street . && docker run --rm -p 3000:3000 code-street
```

Variáveis de ambiente opcionais:

- `ADMIN_TOKEN`: obrigatório para rotas administrativas (`/api/admin/*`, `POST /api/market/crash`,
  `POST /api/market/dividends`, `PATCH /api/features/:id/status`). Sem ele essas rotas respondem 503.
- `GEMINI_API_KEY`: habilita as gerações de IA do backend (`@google/genai`).
- `PORT`: porta do Express (padrão `3000`).

Exemplo com token de admin:

```bash
ADMIN_TOKEN="$(openssl rand -hex 32)" pnpm server
```

O painel de admin solicita o token na primeira chamada recusada e o mantém apenas na sessão do navegador.

## Scripts

```bash
pnpm test        # Jest (NODE_ENV=test), servidor e interface
pnpm build       # build de produção do Vite + service worker PWA
pnpm preview     # preview do build
pnpm server      # inicia a API Express
pnpm dev         # inicia o Vite em modo desenvolvimento
```

## Teste visual

Com o backend e o Vite rodando:

```bash
pip install playwright && playwright install chromium   # uma vez
python verify_visuals.py
```

O script usa Playwright para abrir `http://localhost:5173`, captura as telas de Admin Wealth e
IPO e salva `verification_*.png` na raiz (ignorados pelo `.gitignore`). As imagens versionadas em
`docs/evidence/` documentam o estado atual do produto e dos guardrails de CI.

## Funcionalidades

- **Exchange Board**: listagem de features com preço, volume de votos, pledge, sparkline, mapa de
  calor e índices sintéticos (`$SEC`, `$SPX`).
- **IPO (S-1)**: criação de novas features com ticker, categoria, deadline e aporte inicial.
- **Trading**: compra/venda simulada, short, dark pool, opções (call/put), dividendos e histórico de
  candles.
- **Ferramentas de IA**: Foundry (ideação/blueprint/MVP/marketing), Sniper Mode, Agency, VC Pitch,
  ICO e experimentos de gamificação (Crash, Empire, Luxury Store).
- **Portfólio e perfil**: posições, P&L, saldo em cash, carteira de opções e perfil do investidor.
- **Admin Wealth**: receita simulada (taxa de 5% / dark pool 15%), payouts, workspaces SaaS e
  controles de mercado.
- **PWA**: manifesto, service worker e instalação em mobile/desktop.

## Estrutura do projeto

```text
tools/code-street/
├── src/
│   ├── App.jsx, Layout.jsx       # shell e rotas com lazy loading
│   ├── pages/                    # Board, Portfolio, AdminWealth, Foundry, Pricing, ICO, ...
│   ├── components/               # ETFDashboard, MarketHeatmap, modais de trade/IA, LiveTicker
│   ├── hooks/                    # usePolling
│   ├── utils/                    # portfólio, adminFetch, leveling, haptics
│   └── assets/                   # dados dos ETFs (.ets)
├── server/
│   ├── index.js                  # rotas REST Express
│   ├── db.js                     # schema SQLite e seed inicial
│   ├── dbAccess.js               # helpers e transações atômicas
│   ├── adminAuth.js              # validação Bearer ADMIN_TOKEN
│   ├── gemini.js                 # integração Gemini
│   └── tests/                    # testes de API, auth, concorrência e opções
├── public/                       # favicon e manifests PWA
├── docs/evidence/                # screenshots versionados
├── .github/workflows/            # CI, deploy, release drafter e guardrails de segurança
└── verify_visuals.py             # verificação visual com Playwright
```

## Qualidade e CI

- `pnpm test` cobre backend (rotas, autenticação de admin, atomicidade de transações, opções,
  payouts, concorrência) e frontend (componentes e páginas com Testing Library).
- No monorepo, o workflow da raiz `.github/workflows/code-street.yml` roda com filtro de paths em
  `tools/code-street/**`: instala as dependências com `pnpm install --frozen-lockfile`, roda
  `pnpm test` e `pnpm build` com Node 22 e actions de terceiros fixadas por SHA.
- Os workflows em `tools/code-street/.github/workflows/` (`validate.yml`, `security.yml`, `sast.yml`,
  `comments-scan.yml`, `deploy.yml`, `release.yml` e `release-drafter.yml`) são o histórico do
  repositório original e não são executados pelo GitHub dentro do monorepo; os guardrails ativos
  vêm dos workflows da raiz.
- Actions de terceiros são fixadas por SHA de commit; workflows têm `permissions` explícitas,
  `timeout-minutes` em jobs com runner e `concurrency` em gatilhos de PR.

## Documentos do projeto

- [AGENTS.md](./AGENTS.md) — contexto e convenções de engenharia
- [CONTRIBUTING.md](./CONTRIBUTING.md) — como contribuir
- [ROADMAP.md](./ROADMAP.md), [STRATEGY.md](./STRATEGY.md), [MONETIZATION.md](./MONETIZATION.md),
  [DECISION.md](./DECISION.md) — produto, estratégia e monetização

## Licença

Os metadados de licença estão em `package.json` (linha `license`).
