# OMNIRA Prototype and Production Scaffold

Animated, themeable productivity SPA with a Python backend, C++ WebAssembly math engine, and mock AI + payments.

The production monorepo scaffold is being added alongside this prototype. The
new Next.js shell is under `apps/web`; the current working prototype remains in
`frontend` and is still served by FastAPI.

## Stack
- Frontend: HTML5, CSS3 (tokens, themes, animations), JavaScript ES modules
- Backend: Python 3.11, FastAPI, SQLAlchemy, SQLite
- Native: C++17 compiled to WebAssembly via Emscripten
- Tooling: Bash, Makefile

## Run
1. `./scripts/setup.sh`
2. `./scripts/dev.sh`
3. Open http://127.0.0.1:8000/

## Docker development stack

From the repository root, copy `.env.example` to `.env`, then run:

```sh
docker compose -f infrastructure/docker/docker-compose.yml up --build
```

This starts PostgreSQL with pgvector, Redis, the FastAPI backend, and the
Next.js web shell. Example credentials are for local development only.

## Optional
- Real AI: put `OPENAI_API_KEY` in `.env`
- WASM math: run `./native/build.sh` (requires Emscripten)

## Roadmap
This prototype maps to the master blueprint (§13–§16):
- ✅ Launch animation, theme system, dashboard, tasks, notes, AI chat, mock payments
- ⬜ Real OAuth connectors, real Stripe/Paystack checkout, workflow builder, RAG search
- ⬜ Auth, multi-tenancy, approvals, audit log, audit UI