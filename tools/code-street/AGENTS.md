# AGENTS.md

CodeStreet is a stock-market game for product features: a React 19 SPA with an Express + SQLite API. All money is
simulated, Stripe included. The interface text is in English; README and strategy docs are in Portuguese.

## Commands

```bash
pnpm install          # Node 22.12+
pnpm server           # API on :3000, data in ./database.sqlite (created empty)
pnpm dev              # Vite on :5173, proxies /api to :3000
pnpm test             # Jest for src/ and server/; one file: pnpm test src/pages/Board.test.jsx
pnpm build            # dist/, which the API also serves on :3000
```

There is no lint script. To try the app without touching `database.sqlite`, build it and run
`NODE_ENV=test PORT=3999 node server/index.js`: the database then lives in memory.

## Where things are

| Path | What it holds |
|---|---|
| `server/index.js` | every route, including prices (`current_price`) and candles |
| `server/db.js`, `server/dbAccess.js` | schema and column migrations; `withTransaction` |
| `server/adminAuth.js` | `requireAdmin`: Bearer `ADMIN_TOKEN`; without the variable those routes answer 503 |
| `server/gemini.js` | AI texts; returns `null` without `GEMINI_API_KEY`, and the route falls back to sample text |
| `src/App.jsx`, `src/Layout.jsx` | routes (lazy) and shell |
| `src/pages/`, `src/components/` | screens, and the modals and panels inside them |
| `src/utils/portfolio.js` | cash and positions of the player, kept in `localStorage`, not on the server |
| `src/index.css` | Tailwind v4 theme tokens (`surface`, `ink`, `line`, `night`, `rounded-card`) |

## Rules

- Writes that touch more than one row go through `withTransaction`.
- A trade leaves a fee, 5% or 15% in the dark pool. A new kind of trade records it in `payouts`.
- Check request bodies (`isPositiveAmount` for amounts) and use `?` placeholders in SQL.
- A new column goes in `server/db.js` twice: in the `CREATE TABLE` and as an `ALTER TABLE` for existing databases.
- Amounts are SQLite `REAL` and JavaScript numbers. Round when showing; compare with a tolerance in tests.
- Use the theme tokens, and keep keyboard access and AA contrast.
- A fix comes with a test that fails without it. A visual change comes with before and after pictures in `docs/evidence/`.

## Gotchas

- `pnpm-lock.yaml` and `package-lock.json` are both committed: a dependency change updates both.
- Merging to `main` publishes the Docker image (`deploy.yml`).
- `verify_visuals.py` needs Python Playwright and writes `verification_*.png`, which git ignores.
- `GEMINI.md` is the memory of another tool. Change it only on purpose.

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
