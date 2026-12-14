#!/usr/bin/env node
// Refreshes this skill from reui.io and rebuilds rules/, references/ and data/.
// It downloads only what ReUI publishes for free, and needs no token.
//
//   node scripts/sync/sync.mjs             # refresh and rebuild
//   node scripts/sync/sync.mjs --dry-run   # report what the site lists today, change nothing
//   node scripts/sync/sync.mjs --keep      # keep the temporary download folder
//   node scripts/sync/sync.mjs --force     # also download registry items that are already on disk
//
// Set REUI_SYNC_WORK to a folder of your own to keep the downloads between runs.
// Pages are read again on every run, so new items are always found. Registry
// items already in that folder are reused unless you pass --force, because the
// registry serves about one file a second and a full download takes an hour.
//
// How it finds things without the MCP: the site's index pages list every
// category, each category page lists its items, and each free registry item
// names the shared @reui/* files it needs. Premium blocks, icons and templates
// are read as listing pages only; their registry items are never requested.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { ORIGIN, STYLES, read, readJson, exists, parseTwin, bullets, sectionByText, parseListLine } from "./lib.mjs";
import { fetchManifest } from "./fetch.mjs";
import { build } from "./build.mjs";

// Inside the skill this file sits at scripts/sync/sync.mjs; REUI_SKILL_DIR overrides that for testing.
const SKILL_DIR = process.env.REUI_SKILL_DIR ? path.resolve(process.env.REUI_SKILL_DIR) : path.resolve(import.meta.dirname, "..", "..");
const argv = process.argv.slice(2);
const DRY_RUN = argv.includes("--dry-run");
const KEEP = argv.includes("--keep");
const FORCE = argv.includes("--force");
const log = (line = "") => console.log(line);
// Folders the build generates in full; SKILL.md, scripts/ and everything else are left alone.
const GENERATED = ["references", "rules", "agents", "data"];

/** Site-relative links under a prefix: "/components" with depth 2 matches /components/accordion. */
function links(html, prefix, depth) {
  const escaped = prefix.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const pattern = depth === 2 ? new RegExp(`href="${escaped}/([a-z0-9-]+)"`, "g") : new RegExp(`href="${escaped}/([a-z0-9-]+/[a-z0-9-]+)"`, "g");
  return [...new Set([...html.matchAll(pattern)].map((m) => m[1]))];
}

const previous = exists(path.join(SKILL_DIR, "data", "build.json")) ? readJson(path.join(SKILL_DIR, "data", "build.json")) : null;
const before = previous?.counts ?? {};
// A fixed folder, so a run that fails part-way resumes where it stopped instead of starting over.
// REUI_SYNC_WORK points the downloads at a folder of your own; the folder itself is never deleted.
const work = process.env.REUI_SYNC_WORK ? path.resolve(process.env.REUI_SYNC_WORK) : path.join(os.tmpdir(), "reui-sync-work");
fs.mkdirSync(work, { recursive: true });
const site = (...parts) => path.join(work, "site", ...parts);
const save = (file, content) => {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
};

async function run(manifest, options) {
  const { tally, problems } = await fetchManifest({ baseDir: work, items: manifest }, { ...options, log });
  const failed = problems.filter((p) => p.status !== "http-404");
  const unpublished = [...new Set(problems.filter((p) => p.status === "http-404").map((p) => path.basename(p.out, path.extname(p.out))))];
  log(`  ${JSON.stringify(tally)}${unpublished.length ? ` (not published: ${unpublished.slice(0, 8).join(", ")}${unpublished.length > 8 ? ", ..." : ""})` : ""}`);
  if (failed.length) {
    for (const problem of failed.slice(0, 5)) log(`  FAILED ${problem.status} ${problem.url}`);
    throw new Error(`${failed.length} downloads failed; run the sync again to resume`);
  }
}

// Pages come from the ordinary site and are read again each time; registry items are paced (see fetch.mjs).
const readPages = (items) => run(items, { concurrency: 4, force: true });
const fetchRegistry = (items) => run(items, { concurrency: 1, delay: 1000, force: FORCE });

/** Renames a folder. A scanner or file watcher may hold a fresh file open for a moment, which Windows
 *  answers with EPERM; that clears by itself, so wait for it instead of giving up on the rebuild. */
async function move(from, to) {
  for (let attempt = 0; ; attempt++) {
    try {
      fs.renameSync(from, to);
      return;
    } catch (err) {
      if (attempt >= 20 || !["EPERM", "EBUSY", "ENOTEMPTY", "EACCES"].includes(err.code)) throw err;
      await new Promise((resolve) => setTimeout(resolve, Math.min(250 * (attempt + 1), 2000)));
    }
  }
}

async function main() {
  // ---- 1. indexes ------------------------------------------------------------
  log("1/6 indexes, docs list, official skill");
  // Pages land under <work>/site, registry items under <work>/registry: that is the layout build() reads.
  const page = (url, out, type) => ({ url, out: `site/${out}`, type });
  const indexItems = ["components", "blocks", "icons", "templates"].map((name) => page(`${ORIGIN}/${name}`, `_index/${name}.html`, "html"));
  indexItems.push(page(`${ORIGIN}/llms.txt`, "llms.txt", "text"));
  indexItems.push({ url: "https://mcp.reui.io/api/skills/download", out: "skill-bundle/bundle.json", type: "json" });
  await readPages(indexItems);

  const componentCategories = links(read(site("_index", "components.html")), "/components", 2);
  const blockCategories = links(read(site("_index", "blocks.html")), "/blocks", 3);
  const iconCategories = links(read(site("_index", "icons.html")), "/icons", 2);
  const templateSlugs = links(read(site("_index", "templates.html")), "/template", 2);
  log(`  ${componentCategories.length} component categories, ${blockCategories.length} block categories, ${iconCategories.length} icon categories, ${templateSlugs.length} templates`);

  const bundle = readJson(path.join(work, "skill-bundle", "bundle.json"));
  for (const file of bundle.files) {
    const target = path.resolve(work, "skill-bundle", "reui", file.path);
    if (!target.startsWith(path.join(work, "skill-bundle", "reui") + path.sep)) throw new Error(`skill bundle file escapes its folder: ${file.path}`);
    save(target, file.content);
  }
  log(`  official skill ${bundle.version} (${bundle.files.length} files)`);

  // ---- 2. category pages, docs, listings -------------------------------------
  log("2/6 category pages, documentation, icon and template listings");
  const overview = [
    ...componentCategories.map((slug) => page(`${ORIGIN}/components/${slug}.md`, `components/_categories/${slug}.md`, "md")),
    ...blockCategories.map((slug) => page(`${ORIGIN}/blocks/${slug}.md`, `blocks/_categories/${slug}.md`, "md")),
    ...iconCategories.map((slug) => page(`${ORIGIN}/icons/${slug}`, `icons/${slug}.html`, "html")),
    ...templateSlugs.map((slug) => page(`${ORIGIN}/template/${slug}`, `templates/${slug}.html`, "html")),
  ];
  // Every documentation page llms.txt lists, except the per-component API docs.
  const docSlugs = [...read(site("llms.txt")).matchAll(/https:\/\/reui\.io\/docs\/([a-z0-9/-]+)\b/g)]
    .map((m) => m[1])
    .filter((slug) => !slug.startsWith("components/") && slug !== "llms.txt");
  for (const slug of [...new Set(docSlugs)]) overview.push(page(`${ORIGIN}/docs/${slug}.md`, `docs/${slug}.md`, "md"));
  overview.push(page(`${ORIGIN}/llms-full.txt`, "llms-full.txt", "text"));
  await readPages(overview);

  // ---- 3. what the categories list -------------------------------------------
  const examples = new Map();
  const blocks = new Map();
  const reuiComponents = new Set();
  const scan = (file, kind, categoryPath, bucket) => {
    if (!exists(file)) return;
    const parsed = parseTwin(read(file));
    if (kind === "example" && /^reui component/i.test(parsed.meta.Type ?? "")) reuiComponents.add(categoryPath);
    for (const line of bullets(sectionByText(parsed.sections, kind === "example" ? "examples" : "blocks"))) {
      const item = parseListLine(line, kind);
      // A category page also links to items of other categories in its guidance; keep its own.
      if (item && item.path === categoryPath) bucket.set(item.name, item);
    }
  };
  for (const slug of componentCategories) scan(site("components", "_categories", `${slug}.md`), "example", slug, examples);
  for (const slug of blockCategories) scan(site("blocks", "_categories", `${slug}.md`), "block", slug, blocks);
  log(`  ${examples.size} examples, ${blocks.size} blocks, ${reuiComponents.size} ReUI components`);
  log(`  bundled before: ${before.examples ?? "?"} examples, ${before.blocks ?? "?"} blocks, ${before.components ?? "?"} components`);

  // API docs of every ReUI component: the ones the categories mark, and the ones already bundled.
  const known = new Set(reuiComponents);
  for (const name of previous ? readJson(path.join(SKILL_DIR, "data", "components.json")).map((c) => c.name) : []) known.add(name);
  if (DRY_RUN) {
    log("\nDry run: nothing was changed.");
    return;
  }

  // ---- 4. item pages and API docs --------------------------------------------
  log("3/6 item pages and component API docs");
  const itemPages = [
    ...[...examples.values()].map((item) => page(`${ORIGIN}/components/${item.path}/${item.name}.md`, `components/${item.path}/${item.name}.md`, "md")),
    ...[...blocks.values()].map((item) => page(`${ORIGIN}/blocks/${item.path}/${item.name}.md`, `blocks/${item.path}/${item.name}.md`, "md")),
  ];
  for (const name of known) {
    for (const base of ["base", "radix"]) itemPages.push(page(`${ORIGIN}/docs/components/${base}/${name}.md`, `docs/components/${base}/${name}.md`, "md"));
  }
  await readPages(itemPages);

  // ---- 5. registry items, one at a time --------------------------------------
  log("4/6 free registry items (the slow part: the registry answers 429 when hit fast, so these go one at a time)");
  // file-upload ships as the use-file-upload hook; the registry has no item of its own name.
  const wanted = new Set([...examples.keys(), ...[...reuiComponents].map((name) => (name === "file-upload" ? "use-file-upload" : name)), "use-file-upload"]);
  const done = new Set(examples.keys()); // the examples were fetched just above
  const registryItem = (style, name) => ({ url: `${ORIGIN}/r/styles/${style}/${name}.json`, out: `registry/${style}/${name}.json`, type: "json" });
  // Examples come first so an interrupted run still leaves a usable skill.
  await fetchRegistry([...examples.keys()].flatMap((name) => STYLES.map((style) => registryItem(style, name))));

  log("5/6 ReUI components and the shared files free items depend on");
  for (let round = 0; ; round++) {
    const pending = [...wanted].filter((name) => !done.has(name));
    if (!pending.length) break;
    for (const name of pending) done.add(name);
    await fetchRegistry(pending.flatMap((name) => STYLES.map((style) => registryItem(style, name))));
    // Follow only what a free item names; those shared files are public by design.
    const referenced = new Set();
    for (const style of STYLES) {
      const dir = path.join(work, "registry", style);
      if (!exists(dir)) continue;
      for (const file of fs.readdirSync(dir)) {
        // A file left over from an earlier run, for an item the site no longer lists, does not count.
        if (!file.endsWith(".json") || !wanted.has(file.slice(0, -5))) continue;
        try {
          for (const dep of readJson(path.join(dir, file)).registryDependencies ?? []) if (dep.startsWith("@reui/")) referenced.add(dep.slice(6));
        } catch {
          // an item that failed to parse is reported by the fetch step
        }
      }
    }
    for (const name of referenced) {
      // A dependency name never points at a premium item, and it must stay that way.
      if (!blocks.has(name) && !name.startsWith("icons/")) wanted.add(name);
    }
    if (round > 12) throw new Error("registry dependencies did not settle after 13 rounds");
  }

  // ---- 6. rebuild ------------------------------------------------------------
  log("6/6 rebuild");
  // Rebuilding replaces whole folders, so be sure this really is the skill before touching anything.
  if (!exists(path.join(SKILL_DIR, "SKILL.md")) || !/^name: reui-complete$/m.test(read(path.join(SKILL_DIR, "SKILL.md")))) {
    throw new Error(`${SKILL_DIR} has no SKILL.md named reui-complete; refusing to rebuild there`);
  }
  // A kept download folder may still hold items the site no longer lists. Drop them, so that what
  // gets built from it is exactly the free set this run found.
  for (const style of STYLES) {
    const dir = path.join(work, "registry", style);
    if (!exists(dir)) continue;
    for (const file of fs.readdirSync(dir)) {
      if (file.endsWith(".json") && !wanted.has(file.slice(0, -5))) fs.rmSync(path.join(dir, file));
    }
  }
  // Build beside the skill and swap the generated folders in at the end, so a build or a swap that
  // fails part-way leaves the working skill as it was. SKILL.md and scripts/ are never generated;
  // the MCP snapshot in data/mcp is the one thing inside the generated folders that the build only copies.
  const staging = path.join(path.dirname(SKILL_DIR), `${path.basename(SKILL_DIR)}.rebuild`);
  // Folders still waiting in the staging folder are the only copy of parts of the skill.
  const kept = exists(staging) ? fs.readdirSync(staging).filter((name) => name.startsWith("old-")).map((name) => name.slice(4)) : [];
  if (kept.length) throw new Error(`${staging} still holds ${kept.join(", ")} from an earlier rebuild; move ${kept.join(", ")} into ${SKILL_DIR} by hand first`);
  fs.rmSync(staging, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 });
  let result;
  let keepStaging = false;
  try {
    result = build({ workDir: work, skillDir: staging, mcpDir: path.join(SKILL_DIR, "data", "mcp") });
    const swapped = [];
    try {
      // The old folder goes aside first: until the new one is in place, the old one is all there is.
      for (const rel of GENERATED) {
        if (!exists(path.join(staging, rel))) continue;
        const live = path.join(SKILL_DIR, rel);
        const aside = path.join(staging, `old-${rel}`);
        if (exists(live)) {
          await move(live, aside);
          swapped.push({ rel, aside });
        }
        await move(path.join(staging, rel), live);
      }
    } catch (error) {
      // Put back every folder that was moved out, so the skill is left exactly as it was.
      const stuck = [];
      for (const { rel, aside } of swapped.reverse()) {
        const live = path.join(SKILL_DIR, rel);
        try {
          if (exists(live)) fs.rmSync(live, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 });
          await move(aside, live);
        } catch {
          stuck.push(rel);
        }
      }
      if (stuck.length) {
        keepStaging = true;
        throw new Error(`the rebuild failed (${error.message}) and the previous ${stuck.join(", ")} could not be put back: they are kept in ${staging}`, { cause: error });
      }
      throw new Error(`the rebuilt folders could not be moved into place (${error.message}). A program probably has a file open in ${SKILL_DIR}, such as an editor, a terminal or a file indexer; close it and run the sync again. Nothing was changed.`, { cause: error });
    }
  } finally {
    if (keepStaging) log(`\nThe previous folders are kept in ${staging}; move them into ${SKILL_DIR} by hand before running the sync again.`);
    else {
      try {
        fs.rmSync(staging, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 });
      } catch (error) {
        log(`\nCould not remove the temporary folder ${staging} (${error.code}); delete it by hand.`);
      }
    }
  }
  log(`\nbuilt ${SKILL_DIR} on ${result.built} (official skill ${result.officialSkillVersion})`);
  for (const [key, value] of Object.entries(result.counts)) {
    const old = before[key];
    log(`  ${key.padEnd(16)} ${String(value).padStart(5)}${old === undefined ? "" : old === value ? "" : `  (was ${old})`}`);
  }
  log(`  missing: ${Object.entries(result.missing).map(([k, v]) => `${k} ${v}`).join(", ") || "none"}`);
  log(`  size: references ${result.sizeMb.references.toFixed(1)} MB, data ${result.sizeMb.data.toFixed(1)} MB`);
}

let finished = false;
try {
  await main();
  finished = true;
} finally {
  // The downloads stay when something went wrong, so the next run resumes instead of starting over.
  if (finished && !KEEP && !process.env.REUI_SYNC_WORK) fs.rmSync(work, { recursive: true, force: true });
  else log(`\nDownloads kept in ${work}${finished ? "" : " - run the sync again to resume from there"}`);
}
