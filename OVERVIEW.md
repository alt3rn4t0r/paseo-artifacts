This plugin brings Claude Artifacts to Paseo: Claude agents get the claude.ai Artifacts tools. An agent can create a page as an artifact, publish new versions of it, read artifacts you own or that are shared with you, list them, delete them, and read and answer their comments.

## How it works

Claude Code started through the Claude Agent SDK, which is how Paseo runs Claude, leaves Artifacts off by default. This plugin sets the environment variable `CLAUDE_CODE_ARTIFACT=1` each time Paseo starts a Claude agent. Claude Code then connects its built-in Artifacts server, and the agent sees tools named `mcp__claude-artifacts__*`.

The plugin applies to every provider whose ID starts with `claude`, including custom Claude providers. If the variable is already set for an agent, for example in a provider's environment, the plugin leaves that value alone.

## Setup

- Paseo 0.21.5 or later, with plugins enabled.
- The Claude provider signed in with a claude.ai account that can use Artifacts in Claude Code. A provider that uses an API key gets no Artifacts tools.
- Agents that are already open pick up the change before their next message.

## Data and permissions

The plugin itself reads nothing, stores nothing and sends nothing. It only adds one environment variable when an agent starts.

The Artifacts tools send the pages and files an agent publishes to claude.ai under the signed-in account. New artifacts are private to their owner. Sharing is changed on the artifact's page on claude.ai.

## Limits

- `CLAUDE_CODE_ARTIFACT` is not documented by Anthropic. A future Claude Code release can change or remove it.
- An organization policy that turns Artifacts off still applies.
- A comment on an artifact does not wake the Paseo agent. Ask the agent to read the comments.
- To view an artifact inside Paseo, open its link in the Paseo browser and sign in to claude.ai there once.
