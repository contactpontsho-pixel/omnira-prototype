#!/usr/bin/env bash
set -e
python3 -m venv .venv
source .venv/bin/activate
pip install -r backend/requirements.txt
mkdir -p data
cp -n .env.example .env || true
echo "✅ Setup complete. Run ./scripts/dev.sh"