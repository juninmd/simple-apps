# AGENTS.md

upstream-radar: a Telegram bot that watches the upstream projects you depend on, tracks their releases, and sends a digest with an AI summary (LiteLLM).

## Stack

- Bun runtime, TypeScript. SQLite through `bun:sqlite` (`DB_PATH`).
- AI summaries through LiteLLM (`LITELLM_*`). Telegram delivery (`TELEGRAM_*`).
- `bun test` for tests, `tsc --noEmit` for typecheck. No linter is configured.

## Commands

```bash
bun install
bun run dev         # src/index.ts --watchlist
bun run start       # src/index.ts --loop, scheduled by CRON_RADAR
bun run radar       # src/index.ts, one run: calls npm, GitHub, the LLM and Telegram for real
bun run audit       # src/auditoria.ts, npm watchlist against OSV
bun run demo        # scripts/demo.ts, the whole flow with sample data: no network, no token
bun run test        # tests + typecheck, the same command as CI
```

To see a change working, use `bun run demo`. `bun run radar` sends a message to the configured chat.

## Structure

- `src/index.ts`: entry point. `src/args.ts`: flags (`--watchlist`, `--loop`, `--help`); an unknown flag exits 2 and never starts a run.
- `src/ai.ts`, `digest.ts`, `telegram.ts`: AI summary, digest building, delivery.
- `src/releases.ts`: release tracking. `src/inventory.ts`: watched projects, scanned from `WATCH_DIR` (`WATCH_TOP`, `SCAN_DEPTH`).
- `src/risco.ts`: deterministic risk score. It can raise the AI's action to `agir_agora`, never lower it. `src/impacto.ts`: the same score as a CLI for release notes on stdin.
- `src/vulnerabilidades.ts`, `src/auditoria.ts`: OSV lookup and its CLI.
- `src/db.ts`: SQLite, opened on import at `DB_PATH`. `src/config/`: configuration.
- `tests/`: `bun test` suites; none reaches the network. `docs/readme/`: README images, captured from `bun run demo` and `bun run dev`.
- `REFERENCES.md`: cited projects and documentation.

## Conventions

- Environment variable names are in `.env.example`. Values never go in the repo, and `.env` is gitignored.
- Run `bun run test` before committing.
- Code, output and README are in Portuguese; commit messages in English.
- If `demo` output changes, capture `docs/readme/` again.

## Gotchas

- A release is marked as seen only after Telegram accepts the digest. Keep that order, or a failed send loses the release.
- The first run only records the current state and sends no digest.
- The workflows in `.github/workflows/` call reusable workflows from `juninmd/base-actions@main`: `validate.yml`, `security-scan.yml`, `sast.yml` and `comments-scan.yml`.
- `src/mcp.ts`: read-only MCP server over stdio (`bun run mcp`). It uses an in-memory database so a query never marks a release as seen. Nothing may print to stdout there: stdout is the protocol. `tests/mcp.test.ts` drives it with a real client.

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
