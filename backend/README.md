# Backend: AWS Strands (Python) over AG-UI

The agent server of the harness: `agent_server.py` (FastAPI) serves one AG-UI endpoint per agent with
`ag_ui_strands.create_strands_app`, on port 8281 (the docs use 8000).

| Path | What |
|---|---|
| `agent_server.py` | `/default`: the Strands (Python) quickstart's agent (`OpenAIModel` gpt-6-luna, `StrandsAgent`), `ADDED:` because the Vue quickstart registers a BuiltInAgent and shows none. `/showcase`: `build_showcase_agent()` (Shared State, Render agent state, Tool Call Rendering, HITL Overview, Sub-agents). `/interrupt`: `build_interrupt_agent()` (Pausing the Agent for Input, Headless Interrupts). `GET /health` for `start-all.sh` and CI. |
| `showcase/agents/`, `showcase/tools/` | The CopilotKit showcase's Strands agents (`integrations/strands/src/agents`) and shared Python tools, verbatim. The pages' `src/agents/agent.py` and `src/agents/interrupt_agent.py` snippets are excerpts of these files. |

## Run

```bash
cp .env.example .env      # set OPENAI_API_KEY
uv sync
uv run --env-file .env python agent_server.py
```

`bash ../start-all.sh` starts it together with the runtime and the Vite app.
