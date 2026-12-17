# paseo-claude-artifacts

- Paseo plugin: claude.ai Artifacts tools for Claude agents
- User-facing description: `OVERVIEW.md` · development: `README.md`

## Development

- Main install `claude-artifacts` → the repository checkout on `main`
- Test a worktree as a second install `claude-artifacts-dev`
  - `paseo plugin install <worktree> --id claude-artifacts-dev`
  - after merge: `paseo plugin remove claude-artifacts-dev`
- Checks: `npm run typecheck`, `npm test`
- Verify in Claude Code, not by asking the model for tool names
  - `claude --debug-file <log> -p …` → `claude-artifacts` connected
  - tool names are lowercase `mcp__claude-artifacts__*`
- No client UI; listing images in `assets/`
  - `cover.png`: rendered from HTML with headless Brave, 2x
  - `artifact-in-paseo.png`: sample artifact "Trailhead 2.0 launch" (made-up data) in the Paseo browser, 1440×900
  - the Paseo app window itself is not in the images (2026-12-17)
- Name and ID chosen for search "claude artifacts" (2026-12-17)
  - ID `claude-artifacts`, repo `paseo-claude-artifacts`
  - before: ID and repo `paseo-artifacts`

## Decisions

- **Scope v1** — maintainer, 2026-12-17
  - only the environment variable, no settings screen
  - on/off = enable or disable the plugin in Settings → Plugins
  - own panel for artifacts rejected: it could show only static HTML
- **Variable** — 2026-12-17
  - `CLAUDE_CODE_ARTIFACT=1` verified on Claude Code 2.1.348
  - `enableArtifact: true` via `--settings` does not help in SDK mode
