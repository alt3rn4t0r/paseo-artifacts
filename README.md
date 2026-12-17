# Claude Artifacts for Paseo

A [Paseo](https://paseo.sh) plugin that turns on Claude Artifacts (the claude.ai Artifacts tools) for Claude agents. With it, an agent in Paseo can create, update, read, list and delete artifacts and work with their comments, as it can in the Claude app.

![Claude agent in Paseo creates an artifact; the artifact opened in the Paseo browser](assets/cover.png)

## Why

Paseo runs Claude Code through the Claude Agent SDK. In that mode Claude Code does not connect its Artifacts server. The Claude Code debug log says:

```
Artifacts MCP server not added: artifact_tool_off (sdk_default_off)
```

Setting `CLAUDE_CODE_ARTIFACT=1` turns it on. This plugin sets that variable in an `agent.open.before` hook for every provider whose ID starts with `claude`. A value that is already set for the agent wins.

Listing details, data access and limits: [OVERVIEW.md](OVERVIEW.md).

## Requirements

- Paseo 0.21.5 or later with plugins enabled (Settings → Plugins → Enable plugins)
- Claude provider signed in with a claude.ai account that has Artifacts in Claude Code

## Install from source

```bash
git clone https://github.com/alt3rn4t0r/paseo-claude-artifacts.git
cd paseo-claude-artifacts
npm install
npm run typecheck
paseo plugin install "$PWD"
```

After editing: `npm run typecheck && npm test && paseo plugin reload claude-artifacts`.

## Check that it works

Run Claude Code the way the SDK does and look for the Artifacts server in the debug log:

```bash
CLAUDE_CODE_ARTIFACT=1 claude --debug-file /tmp/artifacts.log -p "OK" --max-turns 1 < /dev/null
grep -i 'claude-artifacts' /tmp/artifacts.log
```

A working setup logs `MCP server "claude-artifacts": Successfully connected`. In Paseo, ask an agent to list your artifacts. To view one inside Paseo, open its link in the Paseo browser and sign in to claude.ai there once.

![Sample artifact open in the Paseo browser](assets/artifact-in-paseo.png)

## Layout

| Path | Runtime | Purpose |
| --- | --- | --- |
| `index.server.ts` | Daemon | `agent.open.before` hook that adds the variable |
| `test/` | Node | Unit tests (`npm test`) |
| `assets/` | — | Listing images: cover and a sample artifact with made-up data |

## License

MIT
