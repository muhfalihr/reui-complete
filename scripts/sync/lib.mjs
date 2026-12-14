// Shared helpers for the reui-complete build and sync scripts. Node 20+, no dependencies.
import fs from "node:fs";
import path from "node:path";

export const STYLES = ["base-nova", "radix-nova"];
export const ORIGIN = "https://reui.io";

export const read = (file) => fs.readFileSync(file, "utf8");
export const readJson = (file) => JSON.parse(read(file));
export const exists = (file) => fs.existsSync(file);

/** Relative paths of every file under dir that passes filter. */
export function walk(dir, filter = () => true, base = dir, out = []) {
  if (!exists(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, filter, base, out);
    else if (filter(full)) out.push(path.relative(base, full).split(path.sep).join("/"));
  }
  return out;
}

/** An MCP answer as saved by mcp.mjs: the payload behind whichever wrapper was used. */
export function mcpPayload(file) {
  const saved = readJson(file);
  return saved.structuredContent ?? saved.json ?? JSON.parse(saved.text);
}

/** Splits a markdown twin into title, description, meta list and `## ` sections. */
export function parseTwin(text) {
  const cut = text.search(/^## /m);
  const head = cut === -1 ? text : text.slice(0, cut);
  const body = cut === -1 ? "" : text.slice(cut);
  const title = head.match(/^# (.+)$/m)?.[1]?.replace(/\s+block$/, "").trim() ?? "";
  const description = [...head.matchAll(/^> (.*)$/gm)].map((m) => m[1]).join(" ").trim();
  const meta = {};
  for (const m of head.matchAll(/^- ([^:\n]+): (.*)$/gm)) if (!(m[1] in meta)) meta[m[1]] = m[2];
  // Free prose between the blockquote and the meta list (blocks carry a longer description).
  const longDescription = head
    .split("\n")
    .filter((line) => line.trim() && !/^(#|>|- [^:\n]+: )/.test(line))
    .join(" ")
    .trim();
  const sections = {};
  for (const part of body.split(/^## /m).slice(1)) {
    const nl = part.indexOf("\n");
    const name = (nl === -1 ? part : part.slice(0, nl)).trim();
    sections[name] = nl === -1 ? "" : part.slice(nl + 1).trim();
  }
  return { title, description, longDescription, meta, sections };
}

/** Bulleted lines of a section; an indented line continues the bullet above it. */
export function bullets(section) {
  const out = [];
  for (const line of (section || "").split("\n")) {
    if (/^- /.test(line)) out.push(line.slice(2).trim());
    else if (/^\s+\S/.test(line) && out.length) out[out.length - 1] += ` ${line.trim()}`;
  }
  return out;
}

/** The section whose heading starts with the prefix, case-insensitively ("When not" -> "When not to use"). */
export function sectionByText(sections, prefix) {
  const key = Object.keys(sections).find((k) => k.toLowerCase().startsWith(prefix.toLowerCase()));
  return key ? sections[key] : "";
}

/** `- <when>: use [Label](url) (`get_x("name")`)` -> { when, instead, name, type, url } */
export function parseInstead(line) {
  const m = line.match(/^(.*?): use (?:the )?\[([^\]]+)\]\(([^)]+)\)\s*(?:\(`([^`]+)`\))?\s*\.?$/);
  if (!m) return { when: line.trim(), instead: null, name: null, type: null, url: null };
  const [, when, label, url, getter] = m;
  const quoted = getter?.match(/"([^"]+)"/)?.[1] ?? null;
  const slug = url.split("?")[0].replace(/\.md$/, "").split("/").pop();
  return { when: when.trim(), instead: label, name: quoted ?? slug, type: getter ? getter.split("(")[0].replace(/^get_/, "") : "page", url };
}

export const splitList = (value) =>
  (value || "")
    .split(",")
    .map((part) => part.trim())
    .filter(Boolean);

/** The first fenced code block of a section. The fence's label may carry more than a language ("```bash component"). */
export const firstCode = (section) => section.match(/```[^\n]*\n([\s\S]*?)```/)?.[1]?.trim() ?? "";

/** A "Best for" sentence closes most listing lines: `[Title](url): description. Best for ...` */
function listedItem(title, itemPath, name, rest) {
  const bestFor = rest.match(/(?:^|\.\s+)Best for (.+)$/)?.[1]?.trim() ?? null;
  const description = bestFor ? rest.replace(/\s*Best for .+$/, "").trim() : rest.trim();
  return { name, title, path: itemPath, description, bestFor };
}

/** One bullet of a category page's list: an example (kind "example") or a block (kind "block"). */
export function parseListLine(line, kind) {
  if (kind === "example") {
    const m = line.match(/^\[([^\]]+)\]\(https:\/\/reui\.io\/components\/([a-z0-9-]+)\/([a-z0-9-]+)\.md\):\s*(.*)$/);
    return m ? listedItem(m[1], m[2], m[3], m[4]) : null;
  }
  const m = line.match(/^\[([^\]]+)\]\(https:\/\/reui\.io\/blocks\/([a-z0-9-]+)\/(?:([a-z0-9-]+)\/)?([a-z0-9-]+)\.md\):\s*(.*)$/);
  return m ? listedItem(m[1], m[3] ? `${m[2]}/${m[3]}` : m[2], m[4], m[5]) : null;
}

/** JSON-LD documents of an HTML page, flattened. */
export function jsonLd(html) {
  return [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
    .map((m) => {
      try {
        return JSON.parse(m[1]);
      } catch {
        return null;
      }
    })
    .filter(Boolean)
    .flatMap((doc) => (doc["@graph"] ? doc["@graph"] : [doc]));
}

/** Template and icon catalogs from the public listing pages under <siteDir>. */
export function parseCatalog(siteDir) {
  const templates = [];
  for (const file of fs.readdirSync(path.join(siteDir, "templates"))) {
    if (!file.endsWith(".html")) continue;
    const slug = path.basename(file, ".html");
    const docs = jsonLd(read(path.join(siteDir, "templates", file)));
    const app = docs.find((d) => d["@type"] === "SoftwareApplication");
    if (!app) continue;
    const crumbs = docs.find((d) => d["@type"] === "BreadcrumbList")?.itemListElement ?? [];
    const faq = docs.find((d) => d["@type"] === "FAQPage")?.mainEntity ?? [];
    const related = docs.find((d) => d["@type"] === "ItemList")?.itemListElement ?? [];
    templates.push({
      slug,
      name: app.name,
      description: app.description,
      category: crumbs[2]?.name ?? null,
      url: app.url ?? `${ORIGIN}/template/${slug}`,
      free: app.isAccessibleForFree === true,
      version: app.softwareVersion ?? null,
      updated: (app.dateModified ?? "").slice(0, 10) || null,
      keywords: typeof app.keywords === "string" ? app.keywords.split(",").map((k) => k.trim()) : app.keywords ?? [],
      faq: faq.map((q) => ({ q: q.name, a: q.acceptedAnswer?.text ?? "" })),
      related: related.map((r) => ({ name: r.name, url: r.url })),
    });
  }
  templates.sort((a, b) => a.name.localeCompare(b.name));

  const iconCategories = [];
  const iconNames = new Set();
  for (const file of fs.readdirSync(path.join(siteDir, "icons")).filter((f) => f.endsWith(".html"))) {
    const category = path.basename(file, ".html");
    const docs = jsonLd(read(path.join(siteDir, "icons", file)));
    const list = docs.find((d) => d["@type"] === "ItemList")?.itemListElement ?? [];
    const icons = list.map((item) => ({ label: String(item.name ?? "").replace(/\s+Icon$/, ""), name: String(item.url ?? "").split("/").pop() }));
    for (const icon of icons) iconNames.add(icon.name);
    iconCategories.push({ category, count: icons.length, icons });
  }
  iconCategories.sort((a, b) => b.count - a.count);
  return { templates, iconCatalog: { total: iconNames.size, categories: iconCategories } };
}

/** The directories a build reads: <workDir>/site, /registry, /skill-bundle. */
export const dirs = (workDir) => ({
  site: (...parts) => path.join(workDir, "site", ...parts),
  registry: (style) => path.join(workDir, "registry", style),
  bundle: path.join(workDir, "skill-bundle"),
});
