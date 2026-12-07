#!/usr/bin/env bash
# HARNESS: starts AWS Strands (Python) + Vue on its harness ports (QA-RULES §4: never 3000/8000).
#   8281 Strands agent server (backend/agent_server.py, FastAPI; doc: 8000). One AG-UI endpoint per agent:
#        /default (the Strands Python quickstart agent), /showcase (showcase agents/agent.py),
#        /interrupt (showcase agents/interrupt_agent.py)
#   8280 runtime (my-copilot-app/server.strands.ts; doc: 8200), one runtime per path prefix
#   8285 the Vue quickstart's own server.ts (BuiltInAgent; doc: 8200), used by the quickstart route only
#   5280 Vite (doc: 5173)
# Keys: backend/.env (OPENAI_API_KEY), my-copilot-app/.env.intelligence (CPK_INTELLIGENCE_API_KEY, threads pages). Names in .env.example.
cd "$(dirname "$0")"
mkdir -p logs
(cd backend && uv run --env-file .env python agent_server.py > ../logs/backend-8281.log 2>&1) &
echo "waiting for the agent server on :8281 ..."
for _ in $(seq 1 90); do
  curl -sf http://localhost:8281/health > /dev/null 2>&1 && break
  sleep 2
done
cd my-copilot-app
(PORT=8280 npx tsx server.strands.ts > ../logs/runtime-8280.log 2>&1) &
# HARNESS: Vue quickstart: its own server.ts verbatim (BuiltInAgent), port 8200 -> 8285 via the doc's PORT override
(PORT=8285 npx tsx --env-file=../backend/.env server.ts > ../logs/runtime-8285.log 2>&1) &
(npm run dev > ../logs/vite-5280.log 2>&1) &
wait
