import type { PluginServerContext } from "@getpaseo/plugin/server";

// Claude Code v SDK režimu (Paseo) nenačte claude.ai Artifacts MCP (sdk_default_off).
// CLAUDE_CODE_ARTIFACT=1 ho zapne → nástroje mcp__claude-artifacts__*.
export default function contribute(server: PluginServerContext) {
  server.addHook("agent.open.before", async ({ request }) => {
    if (!String(request.provider ?? "").startsWith("claude")) return;
    return { ...request, env: { ...request.env, CLAUDE_CODE_ARTIFACT: "1" } };
  });
  return () => {};
}
