import type { PluginServerContext } from "@getpaseo/plugin/server";

// Claude Code started through the Agent SDK (as Paseo does) leaves the
// claude.ai Artifacts MCP server off ("sdk_default_off"). CLAUDE_CODE_ARTIFACT=1
// turns it on, which gives the agent the mcp__claude-artifacts__* tools.
const VAR = "CLAUDE_CODE_ARTIFACT";

export function isClaudeProvider(provider: unknown): boolean {
  return typeof provider === "string" && provider.startsWith("claude");
}

export default function contribute(server: PluginServerContext) {
  server.addHook("agent.open.before", async ({ request }) => {
    if (!isClaudeProvider(request.provider)) return;
    // A value set elsewhere (provider env, another plugin) wins, including "0".
    if (request.env?.[VAR] !== undefined) return;
    return { ...request, env: { ...request.env, [VAR]: "1" } };
  });
  return () => {};
}
