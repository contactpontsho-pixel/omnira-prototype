# OMNIRA

OMNIRA is being developed from the existing prototype toward the production
platform described in [the project blueprint](./docs/README.md).

## Local production-stack scaffold

The Docker Compose scaffold starts PostgreSQL with pgvector, Redis, the current
FastAPI backend, and a Next.js web-app shell:

```powershell
Copy-Item .env.example .env
docker compose -f infrastructure/docker/docker-compose.yml up --build
```

- Web app: <http://localhost:3000>
- API and prototype frontend: <http://localhost:8000>
- API health: <http://localhost:8000/health>

The example credentials and services are for local development only. Replace
them and configure proper secrets before using any deployed environment.

The existing prototype can still be run without Docker using
`./scripts/setup.sh` and `./scripts/dev.sh`; that path uses SQLite.

