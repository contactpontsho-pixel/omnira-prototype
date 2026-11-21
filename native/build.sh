#!/usr/bin/env bash
set -e
if ! command -v emcc >/dev/null; then
  echo "Emscripten not found. Install: https://emscripten.org/docs/getting_started/downloads.html"
  exit 1
fi
cd "$(dirname "$0")"
make clean all
cp math_engine.wasm ../frontend/native/ 2>/dev/null || mkdir -p ../frontend/native && cp math_engine.wasm ../frontend/native/
echo "Built math_engine.wasm → frontend/native/"