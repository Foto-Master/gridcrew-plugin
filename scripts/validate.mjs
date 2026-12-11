#!/usr/bin/env node
import { existsSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");

function readJson(rel) {
  const full = resolve(root, rel);
  if (!existsSync(full)) throw new Error(`Missing required file: ${rel}`);
  return JSON.parse(readFileSync(full, "utf8"));
}

const agy = readJson("plugin.json");
const allowedAgy = new Set([
  "$schema",
  "name",
  "displayName",
  "display_name",
  "description",
  "version",
  "disabled",
  "logo",
  "suggestedPrompts",
  "suggested_prompts",
  "skills",
  "author",
  "homepage",
  "repository",
  "license",
  "keywords",
  "extensions",
]);
for (const key of Object.keys(agy)) {
  if (!allowedAgy.has(key)) {
    throw new Error(`Unexpected Antigravity plugin.json key: ${key}`);
  }
}
if (!/^[a-zA-Z0-9_-]+$/.test(agy.name)) {
  throw new Error(`Invalid Antigravity plugin name: ${agy.name}`);
}
if (!existsSync(resolve(root, agy.logo))) {
  throw new Error(`Missing Antigravity logo asset: ${agy.logo}`);
}
if (agy.suggestedPrompts.length !== 3) {
  throw new Error(
    `Expected 3 suggestedPrompts, found ${agy.suggestedPrompts.length}`,
  );
}

const chatgpt = readJson("chatgpt/plugin.json");
const allowedAp = new Set([
  "$schema",
  "name",
  "version",
  "description",
  "author",
  "homepage",
  "repository",
  "license",
  "keywords",
  "extensions",
]);
for (const key of Object.keys(chatgpt)) {
  if (!allowedAp.has(key)) {
    throw new Error(`Unexpected Agent Plugins key in chatgpt/plugin.json: ${key}`);
  }
}
const shortDesc = chatgpt.extensions?.["com.openai"]?.interface?.shortDescription;
if (!shortDesc || shortDesc.length > 30) {
  throw new Error(
    `OpenAI shortDescription must be 1–30 chars (got ${shortDesc?.length ?? 0})`,
  );
}

const mcpConfig = readJson("mcp_config.json");
const mcpJson = readJson("mcp.json");
const dotMcp = readJson(".mcp.json");
const claudePlugin = readJson(".claude-plugin/plugin.json");
const serverJson = readJson("server.json");

for (const [file, url] of [
  ["mcp_config.json", mcpConfig.mcpServers?.gridcrew?.url],
  ["mcp.json", mcpJson.mcpServers?.gridcrew?.url],
  [".mcp.json", dotMcp.mcpServers?.gridcrew?.url],
  ["server.json", serverJson.remotes?.[0]?.url],
]) {
  if (url !== "https://gridcrew.ai/mcp") {
    throw new Error(`${file} must point to https://gridcrew.ai/mcp (got ${url})`);
  }
}

if (!claudePlugin.name || !claudePlugin.description) {
  throw new Error(".claude-plugin/plugin.json missing required fields");
}
if (serverJson.description.length > 100) {
  throw new Error(
    `server.json description exceeds 100 chars (${serverJson.description.length})`,
  );
}
if (!/^[a-zA-Z0-9.-]+\/[a-zA-Z0-9._-]+$/.test(serverJson.name)) {
  throw new Error(`Invalid server.json name: ${serverJson.name}`);
}

const skill = readFileSync(resolve(root, "skills/gridcrew/SKILL.md"), "utf8");
if (!skill.startsWith("---\nname: gridcrew\n")) {
  throw new Error("skills/gridcrew/SKILL.md missing expected frontmatter");
}

console.log("All plugin manifests and assets validated cleanly.");
