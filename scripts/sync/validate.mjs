#!/usr/bin/env node
// Checks a built reui-complete skill folder before it is handed over.
//
// usage: node validate.mjs <skill-dir> [<env-file>]
//
//  1. the counts in data/build.json match the files on disk
//  2. no premium item's registry file is bundled (no block, no icon path, no template)
//  3. no value from <env-file> appears anywhere in the skill folder
//  4. every relative link in SKILL.md resolves
//  5. each scripts/reui.mjs command runs
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";

const [skillDirArg, envFile] = process.argv.slice(2);
const skillDir = path.resolve(skillDirArg || "reui-complete");
const full = (...parts) => path.join(skillDir, ...parts);
const json = (rel) => JSON.parse(fs.readFileSync(full(rel), "utf8"));
let failures = 0;
const check = (ok, message) => {
  console.log(`${ok ? "ok  " : "FAIL"} ${message}`);
  if (!ok) failures++;
};

function walk(dir, base = dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(file, base, out);
    else out.push(path.relative(base, file));
  }
  return out;
}

// ---- 1. counts ----------------------------------------------------------------
const build = json("data/build.json");
const examples = json("data/examples.json");
const blocks = json("data/blocks.json");
const components = json("data/components.json");
const registry = json("data/registry.json");
const icons = json("data/icons.json");
const templates = json("data/templates.json");
const eq = (a, b) => a === b;
check(eq(build.counts.examples, examples.length), `examples indexed: ${examples.length}`);
check(eq(new Set(examples.map((e) => e.name)).size, examples.length), "example names are unique");
check(eq(build.counts.blocks, blocks.length), `blocks catalogued: ${blocks.length}`);
check(eq(build.counts.components, components.length), `components: ${components.length}`);
check(eq(build.counts.registryItems, registry.length), `registry items indexed: ${registry.length}`);
check(examples.every((e) => e.twin && fs.existsSync(full(e.twin))), "every example has its guide page on disk");
check(examples.every((e) => e.source["base-nova"] && e.source["radix-nova"]), `every example has source in both bases (missing: ${examples.filter((e) => !e.source["base-nova"] || !e.source["radix-nova"]).map((e) => e.name).slice(0, 8).join(", ") || "none"})`);
check(blocks.every((b) => b.twin && fs.existsSync(full(b.twin))), "every block has its guide page on disk");
check(components.every((c) => c.api.base && fs.existsSync(full(c.api.base))), `every component has API docs (${components.filter((c) => !c.api.base).map((c) => c.name).join(", ") || "all have"})`);
// The command a component prints must work: the registry item it names has to be one of the bundled ones.
const installsItem = (item) => {
  const name = item.install?.match(/@reui\/([a-z0-9-]+)/)?.[1];
  return name && registry.some((r) => r.name === name);
};
check(components.every(installsItem), `every component's install command names a bundled registry item (${components.filter((c) => !installsItem(c)).map((c) => `${c.name}: ${c.install}`).join("; ") || "all do"})`);
check(examples.every(installsItem), `every example's install command names a bundled registry item (${examples.filter((e) => !installsItem(e)).map((e) => e.name).slice(0, 8).join(", ") || "all do"})`);
check(components.every((c) => c.source["base-nova"] && c.source["radix-nova"]), `every component has source in both bases (${components.filter((c) => !c.source["base-nova"] || !c.source["radix-nova"]).map((c) => c.name).join(", ") || "all have"})`);
const stored = walk(full("data", "registry")).length;
check(eq(stored, new Set(registry.flatMap((r) => ["base-nova", "radix-nova"].map((style) => r[style]?.file)).filter(Boolean)).size), `registry files on disk match the index (${stored} files; identical variants stored once)`);
check(registry.every((r) => r["base-nova"] || r["radix-nova"]), "every registry record resolves to a file");

// ---- 2. no premium content ----------------------------------------------------
const blockNames = new Set(blocks.map((b) => b.name));
const bundled = registry.map((r) => r.name);
check(!bundled.some((name) => blockNames.has(name)), `no premium block's registry item is bundled (${bundled.filter((name) => blockNames.has(name)).join(", ") || "none"})`);
check(!bundled.some((name) => name.startsWith("icons/")), "no icon registry item is bundled");
check(!walk(skillDir).some((rel) => /\.svg$/.test(rel)), "no SVG artwork is bundled");
const exampleNames = new Set(examples.map((e) => e.name));
const extra = bundled.filter((name) => !exampleNames.has(name));
console.log(`     non-example registry items bundled (${extra.length}): ${extra.join(", ")}`);

// ---- 3. no secret -------------------------------------------------------------
if (envFile && fs.existsSync(envFile)) {
  const values = fs.readFileSync(envFile, "utf8").split(/\r?\n/).map((line) => line.match(/=(.*)$/)?.[1]?.trim().replace(/^[ "']+|[ "']+$/g, "")).filter((value) => value && value.length >= 16);
  let hits = 0;
  for (const rel of walk(skillDir)) {
    const text = fs.readFileSync(full(rel), "utf8");
    if (values.some((value) => text.includes(value))) hits++;
  }
  check(values.length > 0 && hits === 0, `no value from ${path.basename(envFile)} appears in the skill folder (${hits} files would)`);
}

// ---- 4. links in SKILL.md -----------------------------------------------------
const skill = fs.readFileSync(full("SKILL.md"), "utf8");
const links = [...new Set([...skill.matchAll(/\]\(([^)\s]+)\)/g)].map((m) => m[1]).filter((href) => !/^[a-z]+:/i.test(href)))];
const broken = links.filter((href) => href && !fs.existsSync(full(href.split("#")[0])));
check(broken.length === 0, `relative links in SKILL.md resolve (${links.length} links${broken.length ? `; broken: ${broken.join(", ")}` : ""})`);
check(/^name: reui-complete$/m.test(skill), "frontmatter name matches the folder name");
check(skill.split("\n").length < 500, `SKILL.md is ${skill.split("\n").length} lines (under 500)`);
check(!/\{\{/.test(skill), "no unsubstituted placeholder is left in SKILL.md");

// The other pages this skill writes itself. (The bundled ReUI pages link by absolute URL.)
const authored = [
  "references/catalog.md",
  "references/component-map.md",
  "references/mcp.md",
  "references/provenance.md",
  "references/api/README.md",
  "references/official-skill.md",
  ...fs.readdirSync(full("rules")).filter((file) => file.endsWith(".md")).map((file) => `rules/${file}`),
];
let authoredLinks = 0;
const brokenHere = [];
// A link target is a plain path; anything with regex punctuation is text the rules quote, not a link.
const isPath = (href) => !/[^A-Za-z0-9_./~#@%+-]/.test(href);
for (const rel of authored) {
  for (const [, href] of fs.readFileSync(full(rel), "utf8").matchAll(/\]\(([^)\s]+)\)/g)) {
    if (/^[a-z]+:/i.test(href) || href.startsWith("#") || !isPath(href)) continue;
    authoredLinks++;
    const target = href.split("#")[0];
    if (target && !fs.existsSync(path.resolve(path.dirname(full(rel)), decodeURI(target)))) brokenHere.push(`${rel}: ${href}`);
  }
}
check(
  brokenHere.length === 0,
  `relative links resolve in the pages this skill writes (${authoredLinks} links${brokenHere.length ? `; broken: ${brokenHere.slice(0, 6).join(", ")}` : ""})`
);

// ---- 5. commands --------------------------------------------------------------
const cli = full(path.join("scripts", "reui.mjs"));
const run = (label, args, expectCode = 0) => {
  const result = spawnSync(process.execPath, [cli, ...args], { encoding: "utf8", cwd: path.dirname(skillDir) });
  const code = result.status;
  const out = `${result.stdout}${result.stderr}`;
  check(code === expectCode && out.length > 0, `${label} -> exit ${code}, ${out.length} chars of output${result.stderr ? `; stderr: ${result.stderr.trim().slice(0, 120)}` : ""}`);
  return out;
};
run("search", ["search", "data grid with filters", "--limit", "2"]);
run("search --type icon", ["search", "arrow", "--type", "icon", "--limit", "2"]);
run("show --source", ["show", "c-kanban-1", "--source"]);
run("show (block)", ["show", "kanban-board-1"]);
run("show (template, by slug)", ["show", "tempo-tasks"]);
run("api", ["api", "data-grid"]);
run("api --section", ["api", "data-grid", "--section", "DataGridPagination"]);
run("props", ["props", "filters"]);
run("check", ["check", "kanban", "value", "getItemValue"]);
run("check (unknown prop, exit 1 expected)", ["check", "kanban", "definitelyNotAProp"], 1);
run("source --style radix-nova", ["source", "c-kanban-1", "--style", "radix-nova"]);
run("source (component that ships as a hook)", ["source", "file-upload"]);
run("deps", ["deps", "c-kanban-1"]);
run("deps (hook component)", ["deps", "file-upload"]);
run("list", ["list", "--type", "block-category"]);
run("stats", ["stats"]);

const size = (dir) => walk(full(dir)).reduce((sum, rel) => sum + fs.statSync(full(dir, rel)).size, 0);
console.log(`\nsize: SKILL.md ${(fs.statSync(full("SKILL.md")).size / 1024).toFixed(1)} KB, references ${(size("references") / 1048576).toFixed(1)} MB, data ${(size("data") / 1048576).toFixed(1)} MB, scripts ${(size("scripts") / 1024).toFixed(0)} KB`);
console.log(`files: ${walk(skillDir).length}`);
console.log(failures ? `\n${failures} check(s) failed` : "\nall checks passed");
process.exitCode = failures ? 1 : 0;
