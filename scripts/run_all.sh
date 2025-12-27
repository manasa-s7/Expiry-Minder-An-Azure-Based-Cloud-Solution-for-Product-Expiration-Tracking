#!/usr/bin/env bash
set -euo pipefail

# One-command runner for local development
# - verifies api/local.settings.json exists
# - installs backend/frontend deps
# - creates storage tables/containers
# - starts Azure Functions (7072) and Vite dev server (5173)
# - tails logs for both services

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

echo "Running from: $ROOT"

if [ ! -f api/local.settings.json ]; then
  echo "ERROR: api/local.settings.json not found." >&2
  echo "Create it (copy api/local.settings.json.template) and add your Azure storage connection string to Values.AzureWebJobsStorage and Values.AZURE_STORAGE_CONNECTION_STRING." >&2
  exit 1
fi

echo "Installing backend dependencies..."
npm --prefix api install

echo "Installing frontend dependencies..."
npm --prefix web install

echo "Creating storage resources (tables/containers)..."
NODE_PATH=./api/node_modules node scripts/create_missing_tables.js

mkdir -p .runlogs
LOGS_DIR="$ROOT/.runlogs"
FUNC_LOG="$LOGS_DIR/func.log"
VITE_LOG="$LOGS_DIR/vite.log"

echo "Starting Azure Functions on port 7072 (logs: $FUNC_LOG)"
nohup func start --script-root api --port 7072 >"$FUNC_LOG" 2>&1 &

echo "Waiting for Functions host to become healthy..."
for i in $(seq 1 30); do
  if curl -sS http://127.0.0.1:7072/admin/functions >/dev/null 2>&1; then
    echo "Functions host is ready"
    break
  fi
  sleep 1
done

echo "Starting Vite dev server on port 5173 (logs: $VITE_LOG)"
nohup npm --prefix web run dev -- --host 127.0.0.1 --port 5173 >"$VITE_LOG" 2>&1 &

sleep 1

echo
echo "Application started (background)."
echo "Frontend: http://127.0.0.1:5173"
echo "Backend API base: http://127.0.0.1:7072/api"
echo "Logs: $LOGS_DIR"
echo
echo "Tailing logs (press Ctrl-C to stop tail; services continue running in background)."
tail -n +1 -f "$FUNC_LOG" "$VITE_LOG"

