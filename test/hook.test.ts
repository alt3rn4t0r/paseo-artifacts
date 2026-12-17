import { test } from "node:test";
import assert from "node:assert/strict";
import { isClaudeProvider } from "../index.server.ts";

test("claude providers match", () => {
  assert.equal(isClaudeProvider("claude"), true);
  assert.equal(isClaudeProvider("claude-work"), true);
});

test("other providers do not match", () => {
  for (const p of ["codex", "opencode", "", undefined, null, 1]) assert.equal(isClaudeProvider(p), false);
});
