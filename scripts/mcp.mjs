#!/usr/bin/env node
// Minimal MCP "Streamable HTTP" client for the ReUI MCP server: for a shell that has a
// ReUI token but no MCP connection configured in the agent.
//
// The token is read from the environment (never printed):
//   MCP_TOKEN_REUI   personal token (reui_pat_...), created at https://reui.io/account/mcp
//   REUI_LICENSE_KEY license key, used when no personal token is set
//
// Usage (from the project root):
//   node --env-file=<path-to-.env> scripts/mcp.mjs init
//   node --env-file=<path-to-.env> scripts/mcp.mjs tools [--out <file>]
//   node --env-file=<path-to-.env> scripts/mcp.mjs call <tool> [jsonArgs] [--out <file>]
//   node --env-file=<path-to-.env> scripts/mcp.mjs raw <method> [jsonParams] [--out <file>]
//   node --env-file=<path-to-.env> scripts/mcp.mjs batch <batch.json> [--out-dir <dir>] [--delay <ms>]
//   node --env-file=<path-to-.env> scripts/mcp.mjs snapshot [--out-dir <dir>] [--force]
//
// batch.json: [{ "tool": "search", "args": {...}, "out": "search-foo.json" }]
// Existing out files are skipped, so a batch can be resumed. Every run costs a few
// requests against the account's daily allowance (free accounts have one), so prefer
// the bundled catalog (`scripts/reui.mjs`) and call the server for what must be live.
//
// snapshot re-reads what this skill keeps in data/mcp (the tool schemas, the prompts, the
// checklists and three fixed sample answers), under the file names the build reads. It keeps
// files that are already there; --force reads all of them again.
import fs from "node:fs";
import path from "node:path";

const BASE = (process.env.REUI_MCP_URL || "https://mcp.reui.io").replace(/\/+$/, "");
const TOKEN = process.env.MCP_TOKEN_REUI || process.env.REUI_LICENSE_KEY || "";
const PROTOCOL = "2025-06-18";

// Everything data/mcp holds. The samples are fixed calls, so a refresh shows how the server
// answers the same questions today.
const SNAPSHOT = [
  { method: "tools/list", out: "mcp-tools.json" },
  { method: "prompts/list", out: "prompts-list.json" },
  ...["build", "add", "fix", "improve"].map((name) => ({ method: "prompts/get", params: { name, arguments: {} }, out: `prompt-${name}.json` })),
  ...["list_components", "list_block_groups", "list_block_categories", "list_example_categories", "list_icon_categories", "get_audit_checklist"].map((tool) => ({ tool, args: {}, out: `${tool}.json` })),
  { tool: "compose_page", args: { intent: "project management dashboard" }, out: "sample-compose_page.json" },
  { tool: "get_block", args: { name: "card-1" }, out: "sample-get_block-locked.json" },
  {
    tool: "validate_usage",
    args: {
      components: [
        { name: "data-grid", props: ["table", "recordCount", "data", "columns"] },
        { name: "kanban", props: ["value", "onValueChange", "getItemValue", "columns"] },
      ],
    },
    out: "sample-validate_usage.json",
  },
];
const OUT_OF_ALLOWANCE = /allowance|rate limit|too many|429/i;

const [mode, ...rest] = process.argv.slice(2);
const forceAt = rest.indexOf("--force");
const FORCE = forceAt !== -1;
if (FORCE) rest.splice(forceAt, 1);

function flag(name) {
  const i = rest.indexOf(name);
  if (i === -1) return undefined;
  const value = rest[i + 1];
  rest.splice(i, 2);
  return value;
}

function fail(message) {
  console.error(`mcp.mjs: ${message}`);
  process.exit(1);
}

if (!TOKEN) fail("no token: set MCP_TOKEN_REUI (or REUI_LICENSE_KEY) in the environment");
if (!["init", "tools", "raw", "call", "batch", "snapshot"].includes(mode)) {
  fail("usage: init | tools | raw <method> [jsonParams] | call <tool> [jsonArgs] | batch <batch.json> | snapshot [--force]");
}

let sessionId = null;

async function rpc(method, params, id) {
  const headers = {
    "content-type": "application/json",
    accept: "application/json, text/event-stream",
    authorization: `Bearer ${TOKEN}`,
  };
  if (sessionId) headers["mcp-session-id"] = sessionId;
  if (method !== "initialize") headers["mcp-protocol-version"] = PROTOCOL;

  const body = { jsonrpc: "2.0", method };
  if (id !== undefined) body.id = id;
  if (params !== undefined) body.params = params;

  const res = await fetch(BASE, { method: "POST", headers, body: JSON.stringify(body) });
  const sid = res.headers.get("mcp-session-id");
  if (sid) sessionId = sid;
  const text = await res.text();

  if (!res.ok) throw new Error(`HTTP ${res.status} for ${method}: ${text.slice(0, 600)}`);
  if (!text.trim()) return null;

  // The server answers POSTs with an SSE stream; fall back to plain JSON.
  if (!text.trimStart().startsWith("{")) {
    const data = text
      .split(/\r?\n/)
      .filter((line) => line.startsWith("data:"))
      .map((line) => line.slice(5).trim())
      .join("\n")
      .split("\n")
      .filter(Boolean);
    for (const chunk of data) {
      try {
        const msg = JSON.parse(chunk);
        if (id === undefined || msg.id === id) return msg;
      } catch {
        // keep scanning
      }
    }
    return null;
  }
  return JSON.parse(text);
}

function resultOf(msg, what) {
  if (!msg) throw new Error(`no response for ${what}`);
  if (msg.error) throw new Error(`${what} -> ${msg.error.code}: ${JSON.stringify(msg.error.data ?? msg.error.message)}`);
  return msg.result;
}

/** Flatten MCP tool result content (text + images) into something readable. */
function unwrap(result) {
  const parts = [];
  for (const item of result.content ?? []) {
    if (item.type === "text") parts.push(item.text);
    else if (item.type === "image") parts.push(`[image ${item.mimeType}, ${item.data?.length ?? 0} b64 chars]`);
    else parts.push(JSON.stringify(item));
  }
  const joined = parts.join("\n");
  if (result.structuredContent !== undefined) {
    return { structuredContent: result.structuredContent, isError: !!result.isError, text: joined };
  }
  // Many servers put JSON in the text block; keep it as text when it is not JSON.
  try {
    return { json: JSON.parse(joined), isError: !!result.isError, text: joined };
  } catch {
    return { isError: !!result.isError, text: joined };
  }
}

function writeOut(file, data) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, typeof data === "string" ? data : JSON.stringify(data, null, 2));
}

async function main() {
  const out = flag("--out");
  const outDir = flag("--out-dir");
  const delay = Number(flag("--delay") ?? 150);

  const init = await rpc(
    "initialize",
    { protocolVersion: PROTOCOL, capabilities: {}, clientInfo: { name: "reui-skill-builder", version: "0.1.0" } },
    0
  );
  const info = resultOf(init, "initialize");
  await rpc("notifications/initialized", undefined);

  if (mode === "init") {
    console.log(JSON.stringify({ server: info.serverInfo, protocolVersion: info.protocolVersion, capabilities: info.capabilities }, null, 2));
    return;
  }

  if (mode === "raw") {
    // Arbitrary JSON-RPC method, e.g. `raw prompts/list` or `raw prompts/get '{"name":"build"}'`.
    const method = rest[0];
    const params = rest[1] ? JSON.parse(rest[1]) : undefined;
    const result = resultOf(await rpc(method, params, 1), method);
    if (out) writeOut(out, result);
    const text = JSON.stringify(result, null, 1);
    console.log(text.length > 6000 ? `${text.slice(0, 6000)}\n... [truncated, ${text.length} chars total${out ? `, full output in ${out}` : ""}]` : text);
    return;
  }

  if (mode === "tools") {
    const tools = resultOf(await rpc("tools/list", undefined, 1), "tools/list");
    const list = tools.tools ?? [];
    if (out) writeOut(out, tools);
    for (const t of list) {
      const props = Object.keys(t.inputSchema?.properties ?? {});
      const required = t.inputSchema?.required ?? [];
      console.log(`- ${t.name}(${props.join(", ")}) required=[${required.join(", ")}]`);
    }
    console.log(`\n${list.length} tools${out ? ` -> ${out}` : ""}`);
    return;
  }

  if (mode === "call") {
    const tool = rest[0];
    const args = rest[1] ? JSON.parse(rest[1]) : {};
    const result = unwrap(resultOf(await rpc("tools/call", { name: tool, arguments: args }, 2), `tools/call ${tool}`));
    if (out) writeOut(out, result);
    const preview = JSON.stringify(result.structuredContent ?? result.json ?? result.text, null, 1);
    console.log(preview.length > 6000 ? `${preview.slice(0, 6000)}\n... [truncated, ${preview.length} chars total${out ? `, full output in ${out}` : ""}]` : preview);
    return;
  }

  if (mode === "snapshot") {
    const dir = outDir || path.join(import.meta.dirname, "..", "data", "mcp");
    let written = 0;
    let kept = 0;
    for (const [i, job] of SNAPSHOT.entries()) {
      const file = path.join(dir, job.out);
      if (!FORCE && fs.existsSync(file)) {
        kept++;
        continue;
      }
      let payload;
      try {
        payload = job.method
          ? resultOf(await rpc(job.method, job.params, i + 10), job.method)
          : unwrap(resultOf(await rpc("tools/call", { name: job.tool, arguments: job.args }, i + 10), job.tool));
      } catch (err) {
        const message = String(err.message ?? err);
        if (OUT_OF_ALLOWANCE.test(message)) {
          console.error(`stopped at ${job.out}: ${message}\nThe files written before it are kept; run this again later to go on.`);
          process.exitCode = 3;
          break;
        }
        throw err;
      }
      writeOut(file, payload);
      written++;
      if (delay) await new Promise((resolve) => setTimeout(resolve, delay));
    }
    console.log(`snapshot: ${written} written, ${kept} kept, ${SNAPSHOT.length} total -> ${dir}${written ? "\nrun scripts/sync/sync.mjs to rebuild from it" : ""}`);
    return;
  }

  // batch
  const batchPath = rest[0];
  const batch = JSON.parse(fs.readFileSync(batchPath, "utf8"));
  const dir = outDir || path.join(path.dirname(batchPath), "results");
  let done = 0;
  let skipped = 0;
  for (const [i, job] of batch.entries()) {
    const file = path.join(dir, job.out || `${String(i).padStart(4, "0")}-${job.tool}.json`);
    if (fs.existsSync(file)) {
      skipped++;
      continue;
    }
    let payload;
    try {
      payload = unwrap(resultOf(await rpc("tools/call", { name: job.tool, arguments: job.args ?? {} }, i + 10), job.tool));
    } catch (err) {
      const message = String(err.message ?? err);
      if (OUT_OF_ALLOWANCE.test(message)) {
        console.error(`stopped at #${i} (${job.tool}): ${message}`);
        process.exitCode = 3;
        break;
      }
      payload = { isError: true, error: message };
    }
    writeOut(file, payload);
    done++;
    if (delay) await new Promise((resolve) => setTimeout(resolve, delay));
  }
  console.log(`batch: ${done} written, ${skipped} already present, ${batch.length} total -> ${dir}`);
}

main().catch((err) => {
  console.error(`mcp.mjs: ${err.message ?? err}`);
  process.exit(1);
});
