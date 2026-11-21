#!/usr/bin/env bash
set -e
source .venv/bin/activate
echo "Starting OMNIRA backend at http://127.0.0.1:8000"
uvicorn backend.app:app --reload --port 8000 &
BACKEND_PID=$!
echo "Open frontend: http://127.0.0.1:8000/ (served by FastAPI StaticFiles)"
wait $BACKEND_PID