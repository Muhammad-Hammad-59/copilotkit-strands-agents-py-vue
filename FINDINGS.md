# Findings: CopilotKit docs, AWS Strands (Python) + Vue

Open doc defects for https://docs.copilotkit.ai/vue/strands (Vue pages). Page statuses come from the team's QA status document (`team-testing-doc.docx`, "AWS Strands (Python)": Quickstart and Vue Guide); no page was probed to set its status. Numbers are stable IDs (code cites `FINDINGS.md #N`); gaps are removed findings.

Stack: `@copilotkit/vue` 1.90.0, `@copilotkit/runtime` 1.90.0 (`@copilotkit/core` 1.90.0), `@ag-ui/client` 1.0.5, `vue` 3.5.46 · `strands-agents[openai]` 1.69.0, `ag-ui-strands` 1.1.0, FastAPI 0.165.2 / uvicorn 0.55.0, model gpt-6-luna · Node 26.13.1, npm 11.20.0, Python 3.13 (uv) · Microsoft Windows 10 Home · docs snapshot 2026-12-07. CI installs npm `latest` CopilotKit / AG-UI each run (`VERSIONS.md`).

## Dev blockers (seen with `npm run dev` and normal use of the page)

### [Shared State](https://docs.copilotkit.ai/vue/strands/shared-state)
**#1 Shared state does not work as documented.**
- **Doc:** the Strands steps quote `with_state_context`, `_StateContextWrapper` and `set_notes` from `src/agents/agent.py`; `_format_preferences_block` and `notes_state_from_args` are described in prose only, and the Vue snippets use `agentId: "workspace"`, which no runtime on the page registers.
- **Result (team QA document):** ❌ Not working; no reason recorded.

### [Render agent state in your app](https://docs.copilotkit.ai/vue/strands/shared-state/rendering-in-app)
**#2 Agent state is not rendered as documented.**
- **Doc:** the page shows only the Vue side (`useAgent`, `Canvas.vue`, provider); no agent that writes the canvas state is shown.
- **Result (team QA document):** ❌ Not working; no reason recorded.

### [Sub-agents](https://docs.copilotkit.ai/vue/strands/multi-agent/subagents)
**#3 Sub-agents do not work as documented.**
- **Doc:** only the Python supervisor (`src/agents/agent.py` excerpt). "Rendering a live delegation log" shows no Vue code, and its link to [State streaming](https://docs.copilotkit.ai/vue/strands/shared-state/streaming) returns 404.
- **Result (team QA document):** ❌ Not working; no reason recorded.

## Minor notes

- [Quickstart](https://docs.copilotkit.ai/vue/strands): the page registers a `BuiltInAgent` (with a callout not to use it for an existing agent) and shows no Strands agent or Strands runtime wiring. The team QA document marks it ✅. Harness: `backend/agent_server.py` (the Strands Python quickstart's agent, `ADDED:`) and `my-copilot-app/server.strands.ts` (HttpAgents, `HARNESS`) serve the guide pages; the quickstart route runs the page's own `server.ts`.
- [WebMCP](https://docs.copilotkit.ai/vue/strands/webmcp): "Keep one tool private" shows React code (`DeleteOrder.tsx`, `useFrontendTool` from `@copilotkit/react-core/v2`) on the Vue page; `deleteOrder()` is never defined.

## Build-only

None recorded.
