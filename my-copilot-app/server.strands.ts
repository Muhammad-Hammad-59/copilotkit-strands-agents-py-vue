// HARNESS: the Vue quickstart registers a BuiltInAgent (my-copilot-app/server.ts, quickstart route only) and the
// guide pages use runtime-url="/api/copilotkit" with no runtime or proxy shown for Vite. This is the quickstart's
// server.ts (createCopilotNodeListener) with HttpAgents to this repo's Strands agent server (backend/agent_server.py,
// 8281) in place of BuiltInAgent. One CopilotRuntime per path prefix:
//   /api/copilotkit              -> 8281 /default   the Strands (Python) quickstart agent
//   /<page>/api/copilotkit       -> 8281 /showcase  showcase agents/agent.py (pages that quote it)
//                                -> 8281 /interrupt showcase agents/interrupt_agent.py (interrupt pages)
// Port 8280 (doc: 8200, QA-RULES §4).
import { createServer } from "node:http";
import { HttpAgent } from "@ag-ui/client";
import { CopilotRuntime } from "@copilotkit/runtime/v2";
import { createCopilotNodeListener } from "@copilotkit/runtime/v2/node";
import { chatListeners } from "./server.chat"; // HARNESS (chat pages): their runtimes, see server.chat.ts

const AGENTS = process.env.AGENT_URL ?? "http://localhost:8281"; // HARNESS: doc 8000 -> 8281
const DEFAULT = `${AGENTS}/default/`;
const SHOWCASE = `${AGENTS}/showcase/`;
const INTERRUPT = `${AGENTS}/interrupt/`;

// Every prefix registers "default" plus the agent ids its page's components use.
function runtimeFor(url: string, extra: Record<string, unknown> = {}) {
  return new CopilotRuntime({
    ...extra,
    agents: {
      default: new HttpAgent({ url }),
      // HARNESS: Shared State uses agentId "workspace"; never registered on the page.
      workspace: new HttpAgent({ url }),
      // HARNESS: Pausing the Agent for Input uses "gen-ui-interrupt", Headless Interrupts "interrupt-headless":
      // the showcase's names for its interrupt agent ("points the interrupt demos' agent names at it").
      "gen-ui-interrupt": new HttpAgent({ url }),
      "interrupt-headless": new HttpAgent({ url }),
    },
  });
}

// prefix -> agent URL
const RUNTIMES: Record<string, string> = {
  "": DEFAULT,
  "/mcp-apps": DEFAULT,
  "/shared-state": SHOWCASE,
  "/tool-rendering": SHOWCASE,
  "/hitl": SHOWCASE,
  "/subagents": SHOWCASE,
  "/use-interrupt": INTERRUPT,
  "/headless-interrupts": INTERRUPT,
};
const RUNTIME_OPTIONS: Record<string, Record<string, unknown>> = {};
// doc (MCP Apps, server.ts), the mcpApps block verbatim except the url. The doc's `agents: { default: agent }`
// uses an `agent` it never defines: the HttpAgent from runtimeFor() stands in.
RUNTIME_OPTIONS["/mcp-apps"] = {
  mcpApps: {
    servers: [
      {
        type: "http",
        url: process.env.MCP_URL ?? "https://mcp.excalidraw.com/mcp", // HARNESS: doc placeholder https://mcp.example.com/mcp; Excalidraw is the page's own example server
        serverId: "support-tools",
      },
    ],
  },
};

const listeners = Object.entries(RUNTIMES)
  .sort((a, b) => b[0].length - a[0].length)
  .map(([prefix, url]) => ({
    prefix,
    listener: createCopilotNodeListener({
      runtime: runtimeFor(url, RUNTIME_OPTIONS[prefix]),
      basePath: `${prefix}/api/copilotkit`,
      cors: true,
    }),
  }));

listeners.unshift(...chatListeners); // HARNESS (chat pages): before the "" fallback

const port = Number(process.env.PORT ?? 8280);

createServer((req, res) => {
  const hit = listeners.find((l) => (req.url ?? "").startsWith(`${l.prefix}/api/copilotkit`));
  if (!hit) {
    res.statusCode = 404;
    res.end("not found");
    return;
  }
  return hit.listener(req, res);
}).listen(port, () => {
  console.log(`Copilot Runtime listening at http://localhost:${port}/api/copilotkit`);
});
