# Confluence Summarizer

A robust system to refine and standardize Confluence documentation using AI Agents.

## Overview

Three stages, each usable on its own:

1. **Backup** – mirrors every page, blog post, attachment and image of a space to disk as
   Markdown (plus the untouched raw storage format), and indexes it in PostgreSQL/pgvector.
2. **Curation** – groups duplicated/overlapping pages by embedding similarity, detects
   contradictions and outdated content, and writes one unified, standardized document per
   group (with provenance and a human-review queue for unresolved conflicts).
3. **Refinement** – the original single-page Analyst → Writer → Reviewer agent flow.

## What it does, in one run

A real backup of a small demo space: page tree, warning, code, table and image come out as plain Markdown.

![Backup and verification of a demo space, the files it wrote and one page as Markdown](docs/evidence/backup-demo.png)

The same work through the API, documented at `/docs`:

![Interactive API docs with the refine, publish, backup and curate endpoints](docs/evidence/api-docs.png)

## Quick start

The backup needs no LLM and no embeddings, only Confluence credentials and PostgreSQL. After steps 1 to 3 of
[Setup](#setup):

```bash
uv run python -m src.cli backup DOC --no-index   # DOC is the key of your space
uv run python -m src.cli verify DOC              # OK, or the list of what is missing
```

The same through the API, with the key you set in `APP_API_KEY`:

```bash
curl -X POST -H "X-API-Key: $APP_API_KEY" "localhost:8000/backup/space/DOC?index=false"
curl -H "X-API-Key: $APP_API_KEY" localhost:8000/backup/space/DOC
```

To merge duplicates you also need the LLM and embedding endpoints. Back the space up without `--no-index`, so that the
pages are indexed, run `curate DOC`, and read what needs a decision with
`GET /curate/space/DOC?doc_status=needs_review`.

## Architecture

- **Storage**: PostgreSQL + **pgvector** (HNSW, cosine) for pages, versions, attachments,
  chunks/embeddings, curated documents and provenance. Files (Markdown, raw, binaries) live
  under `BACKUP_DIR`.
- **Models**: any **OpenAI-compatible** endpoint (vLLM, Ollama, TEI, OpenAI) via
  `LLM_BASE_URL` / `EMBEDDING_BASE_URL`. Suggested open models: Qwen3-32B (chat) and
  BAAI/bge-m3 (embeddings, 1024-d).
- **API**: FastAPI. **CLI**: `python -m src.cli`.

### Backup layout

```
backup/<SPACE>/
  manifest.json                  # inventory, versions, hashes, errors, deleted pages
  _raw/<page_id>/                # body.storage.html, page.json, comments.json
  assets/<sha256>.<ext>          # every attachment + external image, deduplicated
  <parent-slug-id>/<slug-id>/index.md   # mirrors the page tree; YAML front matter
  blog/<slug-id>/index.md
  curated/<title>-<id>.md        # output of the curation stage
```

- Conversion handles Confluence macros (code, info/note/warning/tip, expand, status, jira,
  include, draw.io previews, ADF panels, task lists), tables (GFM, HTML when merged cells)
  and links between pages. Unknown macros are kept as HTML comments, never dropped.
- Images are resolved per page (including images attached to *other* pages and external
  URLs), stored content-addressed and linked with relative paths. Any image that cannot be
  backed up is reported in the manifest and fails `verify`.
- Incremental and bounded: unchanged page Markdown is not rewritten or re-embedded, and
  cached attachment versions are reused. External images have no version metadata and are
  refetched on every run. Pages and attachment downloads run concurrently up to
  `BACKUP_CONCURRENCY` (default 5), with per-page failure isolation. Pages deleted in
  Confluence stay on disk and are flagged `deleted`.

## API Endpoints

### Backup and curation (new)

- `POST /backup/space/{space_key}?index=true`: back up a space (background job).
- `GET /backup/space/{space_key}`: last manifest summary.
- `GET /backup/space/{space_key}/verify`: check files, links, images and checksums.
- `POST /curate/space/{space_key}?threshold=0.85`: cluster + unify + review (background job).
  `threshold` goes from 0.5 to 1; anything else is a `422`, as is an unknown `doc_status` below.
- `GET /curate/space/{space_key}?doc_status=needs_review`: list curated documents.
- `GET /curate/doc/{id}`: one document with conflicts and source pages.
- `POST /curate/doc/{id}/approve`: human sign-off (locks it against regeneration). Answers `409`
  while the last run of that document is `failed`; a failed run keeps the text of the previous one.

### CLI

```bash
uv run python -m src.cli backup DOC      # exit code 1 if any page failed
uv run python -m src.cli verify DOC
uv run python -m src.cli curate DOC --threshold 0.85
```

### MCP server

Lets a coding agent (Claude Code, Codex, Cursor...) consult the curated documents. It only reads: there is no tool
to write, publish or call the LLM. Search needs the embedding endpoint used by the backup.

```bash
claude mcp add confluence -- uv --directory /path/to/confluence-summarizer run python -m src.mcp_server
```

- `search_documents(space_key, question)`: the curated documents closest to a question.
- `list_documents(space_key, status)`: what exists, for example everything in `needs_review`.
- `get_document(document_id)`: Markdown, status, open conflicts and source pages.

### Refinement

- `POST /refine/{page_id}`: Start refinement for one page.
- `POST /refine/space/{space_key}`: Start refinement for all pages in one space.
- `GET /status/{job_id}`: Get current refinement status/result.
- `POST /publish/{job_id}`: Publish completed refined content back to Confluence.

Refinement reads and writes Confluence storage format (XHTML), so macros, images and tables
survive a publish. A rewrite that comes back as Markdown, is malformed or drops a macro or image
fails the job with the reason and cannot be published.

## Setup

1. **Install Dependencies**:
   ```bash
   uv sync
   ```

2. **Start PostgreSQL with pgvector** (and, optionally, local models on a GPU):
   ```bash
   docker compose up -d db
   docker compose --profile models up -d   # vLLM (Qwen3) + TEI (bge-m3)
   ```
   The ports answer only on this machine: PostgreSQL on 5432, vLLM on 8001, TEI on 8080.

3. **Environment Variables**: copy `.env.example` to `secrets/.env` and fill it in. The
   essentials are `CONFLUENCE_*`, `APP_API_KEY`, `DATABASE_URL`, `LLM_BASE_URL`/`LLM_MODEL`
   and `EMBEDDING_BASE_URL`/`EMBEDDING_MODEL`/`EMBEDDING_DIM`. The schema (including
   `CREATE EXTENSION vector`) is created on startup; `EMBEDDING_DIM` must match the model.

   `CONFLUENCE_URL`, `CONFLUENCE_USERNAME`, `CONFLUENCE_API_TOKEN` and `APP_API_KEY` are
   required: the app refuses to start without them, or with an empty or example
   `APP_API_KEY` (generate one with `python -c 'import secrets; print(secrets.token_urlsafe(32))'`).
   Every endpoint expects the header `X-API-Key: <APP_API_KEY>`.

   Optional tuning: `BACKUP_CONCURRENCY` (default 5), `INGESTION_CONCURRENCY` (10),
   `REFINEMENT_CONCURRENCY` (5), `DUPLICATE_THRESHOLD` (0.85), `REDIS_URL` (enables the RAG
   query cache), `ALLOWED_ORIGINS` (JSON list for CORS) and `DB_PATH` (SQLite job store,
   default `jobs.db`).

4. **Run the API**:
   ```bash
   uv run uvicorn src.main:app --reload
   ```

## Development & Verification

Run the test suite:
```bash
uv run pytest
```

Run type checking:
```bash
uv run pyright src
```

Run linting:
```bash
uv run flake8 src tests
```

Run the security scan:
```bash
uv run bandit -r src
```

## Agents

See [docs/agent-personas.md](docs/agent-personas.md) for detailed agent personas and workflows.

## Troubleshooting

### Missing Environment Variables

If you see errors related to `OPENAI_API_KEY` or `CONFLUENCE_URL`, ensure your `secrets/.env` file is correctly formatted (see `src/config.py`).

- **OPENAI_API_KEY / LLM_BASE_URL**: One of them is required for Agent functionality (a self-hosted OpenAI-compatible server needs only `LLM_BASE_URL`). If both are missing, the agents return a mock response.
- **CONFLUENCE_CREDENTIALS**: Check that `CONFLUENCE_USERNAME` matches your Atlassian email and `CONFLUENCE_API_TOKEN` is a valid API token (not your password).

### Database Locks

Refinement job status still lives in SQLite (WAL mode). If you encounter "database is locked" errors, ensure no other process (like a DB browser) is holding a write lock on `jobs.db`.

## Testing

The project maintains high test coverage for core logic.

To run the full test suite with coverage report:

```bash
uv run pytest --cov=src --cov-report=term-missing
```

To run a specific test file:

```bash
uv run pytest tests/test_core.py
```
