#!/usr/bin/env node
// Offline lookup over the ReUI knowledge base bundled with this skill.
//
//   node scripts/reui.mjs search "<what you want>" [--type example|block|component|icon|template|all]
//                                [--category <slug>] [--component <name>] [--limit N] [--json]
//   node scripts/reui.mjs show <name> [--source] [--style base-nova|radix-nova]
//   node scripts/reui.mjs source <name> [--file <path>] [--style base-nova|radix-nova]
//   node scripts/reui.mjs api <component> [--base base|radix] [--outline | --section "<heading>" | --grep <term>]
//   node scripts/reui.mjs props <component> [--base base|radix] [--part "<heading>"]     every documented prop, per part
//   node scripts/reui.mjs check <component> <prop> [<prop>...] [--base base|radix] [--part "<heading>"]
//   node scripts/reui.mjs deps <name>
//   node scripts/reui.mjs list [--type example|block|component|icon|template|category|block-category]
//                              [--category <slug>] [--component <name>]
//   node scripts/reui.mjs stats
//
// Needs only Node 20+; nothing is fetched. Paths printed are relative to the skill folder.
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const STYLES = ["base-nova", "radix-nova"];
const [command, ...argv] = process.argv.slice(2);

const flag = (name) => {
  const i = argv.indexOf(name);
  if (i === -1) return undefined;
  return argv.splice(i, 2)[1];
};
const has = (name) => {
  const i = argv.indexOf(name);
  if (i === -1) return false;
  argv.splice(i, 1);
  return true;
};
const positional = () => argv.filter((a) => !a.startsWith("--"));

if (!command || has("--help")) {
  console.log(readFirst("scripts/reui.mjs").split("\n").filter((l) => l.startsWith("//")).map((l) => l.slice(3)).join("\n"));
  process.exit(0);
}

function readFirst(rel) {
  return fs.readFileSync(path.join(ROOT, rel), "utf8");
}
const readJson = (rel) => JSON.parse(readFirst(rel));
const exists = (rel) => fs.existsSync(path.join(ROOT, rel));

// ---- corpora -----------------------------------------------------------------
// [field, weight]: a rarer term is worth more, a hit in the name most of all.
const CORPORA = {
  component: { file: "data/components.json", free: true, fields: [["name", 9], ["title", 6], ["summary", 2]] },
  example: { file: "data/examples.json", free: true, fields: [["name", 9], ["title", 6], ["label", 5], ["category", 5], ["componentsUsed", 4], ["bestFor", 3], ["description", 3], ["agentNotes", 1]] },
  block: { file: "data/blocks.json", free: false, fields: [["name", 9], ["title", 6], ["category", 5], ["componentsUsed", 4], ["group", 2], ["bestFor", 3], ["description", 3], ["longDescription", 1], ["agentNotes", 1]] },
  icon: { file: "data/icons.json", free: false, fields: [["name", 9], ["label", 6], ["category", 3]] },
  template: { file: "data/templates.json", free: false, fields: [["name", 8], ["keywords", 5], ["category", 4], ["description", 3], ["faq", 1]] },
};
const TYPES = Object.keys(CORPORA);
const LABEL = { component: "components", example: "examples", block: "blocks", icon: "icons", template: "templates" };

const loaded = {};
function corpus(type) {
  if (loaded[type]) return loaded[type];
  const spec = CORPORA[type];
  let records = readJson(spec.file);
  if (type === "icon") {
    // icons.json is { total, categories: [{ category, icons: [{ name, label }] }] }
    records = records.categories.flatMap((c) => c.icons.map((i) => ({ ...i, category: c.category })));
  }
  return (loaded[type] = records.map((record) => {
    const terms = new Map();
    for (const [field, weight] of spec.fields) {
      const value = record[field];
      if (value === undefined || value === null) continue;
      for (const term of tokenize(Array.isArray(value) ? value.join(" ") : String(value))) {
        if (!terms.has(term) || terms.get(term) < weight) terms.set(term, weight);
      }
    }
    return { record, terms };
  }));
}

const STOP = new Set("a an and are as at be but by for from how i in is it me my of on or our so that the this to use using want we what when with without you your".split(" "));
// Everyday words mapped to the registry's own vocabulary. Expansions are bonus terms.
const SYNONYMS = {
  table: ["data-grid"], tables: ["data-grid"], grid: ["data-grid"], spreadsheet: ["data-grid"],
  modal: ["dialog"], popup: ["popover"], dropdown: ["select", "combobox"], multiselect: ["combobox"],
  date: ["calendar", "date-selector"], picker: ["calendar"], time: ["time-picker"], datetime: ["date-selector"],
  upload: ["file-upload"], uploader: ["file-upload"], toast: ["sonner"], notification: ["sonner", "toast"], alerts: ["alert"],
  menu: ["dropdown-menu", "context-menu"], nav: ["navbar", "sidebar"], navigation: ["navbar", "sidebar", "sidebar"],
  tabs: ["tabs"], stepper: ["stepper", "wizard"], steps: ["stepper"], slider: ["slider"],
  rating: ["rating"], stars: ["rating"], phone: ["phone-input"], color: ["color-picker"], emoji: ["emoji-picker"],
  code: ["code-block"], signature: ["signature-pad"], calendar: ["event-calendar", "calendar"], schedule: ["event-calendar", "schedule"],
  treeview: ["tree"], hierarchy: ["tree"], checklist: ["tree"], sortable: ["sortable"], draggable: ["sortable", "kanban"],
  drag: ["sortable", "kanban", "dnd"], drop: ["sortable", "kanban", "dnd"], board: ["kanban"], gantt: ["gantt"],
  login: ["auth"], signin: ["auth"], signup: ["auth"], register: ["auth"], pricing: ["pricing", "billing"],
  kpi: ["stats", "stat"], metric: ["stats", "stat"], metrics: ["stats", "stat"], chart: ["chart", "charts"],
  skeleton: ["skeleton"], loading: ["skeleton", "spinner"], empty: ["empty", "empty-state"], error: ["alert", "empty-state"],
};

function tokenize(text) {
  return String(text).toLowerCase().split(/[^a-z0-9]+/).filter((t) => t.length > 1);
}

function queryTerms(query) {
  const terms = tokenize(query).filter((t) => !STOP.has(t));
  const required = [...terms];
  const bonus = new Set();
  for (const term of terms) for (const extra of SYNONYMS[term] ?? []) bonus.add(extra);
  return { required, bonus: [...bonus].filter((t) => !required.includes(t)) };
}

function searchType(type, query, { limit, category, component }) {
  const docs = corpus(type);
  const { required, bonus } = queryTerms(query);
  const df = new Map();
  for (const doc of docs) for (const term of doc.terms.keys()) df.set(term, (df.get(term) ?? 0) + 1);
  const idf = (term) => Math.log(1 + docs.length / (df.get(term) ?? 1));

  const rows = [];
  for (const doc of docs) {
    const r = doc.record;
    if (category && (r.category !== category && r.group !== category && r.path !== category)) continue;
    if (component && !(r.componentsUsed ?? []).includes(component) && r.name !== component) continue;
    let sum = 0;
    let matched = 0;
    for (const term of required) {
      const weight = doc.terms.get(term);
      if (weight === undefined) continue;
      matched++;
      sum += weight * idf(term);
    }
    for (const term of bonus) {
      const weight = doc.terms.get(term);
      if (weight !== undefined) sum += weight * idf(term) * 0.7;
    }
    if (!matched && required.length) continue;
    // A doc that covers the whole query outranks one that matches a single word of it.
    const coverage = required.length ? matched / required.length : 1;
    const phrase = required.length > 1 && tokenize(`${r.name} ${r.title ?? ""}`).join(" ").includes(required.join(" "));
    rows.push({ record: r, score: sum * (0.25 + 0.75 * coverage * coverage) * (phrase ? 1.6 : 1), coverage });
  }
  rows.sort((a, b) => b.score - a.score || a.record.name.localeCompare(b.record.name));
  return { total: rows.length, rows: rows.slice(0, limit) };
}

// ---- formatting --------------------------------------------------------------
const clip = (text, max = 150) => (text && text.length > max ? `${text.slice(0, max - 1).trimEnd()}…` : text ?? "");
const joinList = (value) => (Array.isArray(value) ? value.join(", ") : value ?? "");
const pad = (n) => String(n).padStart(2, "0");

function printHit(type, r, rank) {
  const id = r.slug ?? r.name;
  const label = type === "template" ? r.name : r.title && r.title !== id ? r.title : null;
  const tags = [type === "example" ? "free" : type === "component" ? "free" : `needs ${type === "block" ? "Pro" : "Ultimate"}`];
  if (r.category) tags.push(r.category);
  if (r.group) tags.push(r.group);
  console.log(`${rank}. \`${id}\`${label ? ` - ${label}` : ""}   [${tags.join(" · ")}]`);
  if (type === "component") {
    console.log(`   ${clip(r.summary, 220)}`);
    console.log(`   Examples: ${r.examples} · API: node scripts/reui.mjs api ${r.name}`);
  }
  if (type === "example" || type === "block") {
    if (r.label && r.label !== r.title) console.log(`   Label: ${r.label}`);
    console.log(`   ${clip(r.description, 200)}`);
    if (r.bestFor) console.log(`   Best for: ${clip(r.bestFor, 200)}`);
    if (r.componentsUsed?.length) console.log(`   Built with: ${r.componentsUsed.join(", ")}`);
  }
  if (type === "icon") console.log(`   ${r.label} · styles: outline, solid, duotone, filled`);
  if (type === "template") console.log(`   ${clip(r.description, 220)}\n   Stack: ${(r.keywords ?? []).join(", ")}`);
  if (r.install) console.log(`   Install: ${r.install}`);
  if (r.twin) console.log(`   Guide: ${r.twin}`);
  const link = r.previewUrl ?? r.url ?? (type === "icon" ? `https://reui.io/icons/preview/${r.name}` : null);
  if (link) console.log(`   Preview: ${link}`);
}

function runSearch(query, options) {
  const types = options.type === "all" || !options.type ? TYPES : [options.type];
  if (types.some((t) => !TYPES.includes(t))) fail(`unknown --type; one of ${TYPES.join(", ")} or all`);
  const { limit = 6, json } = options;
  const results = {};
  for (const type of types) {
    const found = searchType(type, query, options);
    results[type] = found.total ? found : null;
  }

  if (json) {
    console.log(JSON.stringify(Object.fromEntries(types.map((t) => [t, { total: results[t]?.total ?? 0, rows: (results[t]?.rows ?? []).map((x) => x.record) }])), null, 1));
    return;
  }
  let any = false;
  for (const type of types) {
    const found = results[type];
    if (!found) continue;
    any = true;
    console.log(`\n## ${LABEL[type]} (${found.total <= limit ? found.total : `${limit} of ${found.total}`})\n`);
    found.rows.forEach((row, i) => printHit(type, row.record, i + 1));
  }
  if (!any) {
    console.log(`No match for "${query}". Try the registry's words (category slugs: node scripts/reui.mjs list --type category), or browse references/catalog.md.`);
    return;
  }
  const firstName = types.map((t) => results[t]?.rows[0]?.record).find(Boolean)?.name;
  console.log(`\nNext: node scripts/reui.mjs show <name>${types.includes("example") ? " --source" : ""}   (e.g. show ${firstName})`);
}

// ---- show / source -----------------------------------------------------------
function findRecord(name) {
  for (const type of TYPES) {
    const hit = corpus(type).find((doc) => doc.record.name === name || doc.record.slug === name);
    if (hit) return { type, record: hit.record };
  }
  // did-you-mean: prefix, then substring
  const lower = name.toLowerCase();
  const candidates = TYPES.flatMap((type) => corpus(type).map((doc) => ({ type, name: doc.record.slug ?? doc.record.name })));
  const byPrefix = candidates.filter((c) => c.name.startsWith(lower));
  const near = byPrefix.length === 1 ? byPrefix : candidates.filter((c) => c.name.includes(lower)).slice(0, 8);
  return { type: null, record: null, suggestions: near };
}

let registryIndexCache;
const registryIndex = () => (registryIndexCache ??= new Map(readJson("data/registry.json").map((r) => [r.name, r])));

function registryItem(name, style) {
  // Variants that are identical in both bases are stored once; the index says which file holds a style.
  const rel = registryIndex().get(name)?.[style]?.file ?? `data/registry/${style}/${name}.json`;
  if (!exists(rel)) return null;
  const item = readJson(rel);
  const files = item.files ?? (item.content ? [{ path: item.path, type: item.type, content: item.content, target: item.target }] : []);
  return { ...item, files };
}

function printFiles(item, only) {
  let shown = 0;
  for (const file of item.files) {
    if (only && file.path !== only && file.target !== only && !file.target?.endsWith(`/${only}`)) continue;
    console.log(`\n// ===== ${file.target || file.path} (${file.content.length} chars) =====\n${file.content.replace(/\n$/, "")}`);
    shown++;
  }
  if (!shown) console.log(`No file matches "${only}". Files: ${item.files.map((f) => f.target || f.path).join(", ")}`);
}

function guidance(record) {
  if (record.bestFor) console.log(`Best for: ${record.bestFor}`);
  for (const note of record.agentNotes ?? []) console.log(`Note: ${note}`);
  for (const entry of record.whenNotToUse ?? []) {
    if (entry.instead) console.log(`Instead of this when "${entry.when}": use ${entry.name} (${entry.type})`);
    else console.log(`Not for: ${entry.when}`);
  }
}

function runShow(name, options) {
  const { type, record, suggestions } = findRecord(name);
  if (!record) {
    console.log(`"${name}" is not in the catalog.${suggestions?.length ? ` Did you mean: ${suggestions.map((s) => `${s.name} (${s.type})`).join(", ")}?` : ""}`);
    process.exitCode = 2;
    return;
  }
  const style = options.style ?? "base-nova";
  const id = record.slug ?? record.name;
  console.log(`# ${id} (${type}${record.category ? ` · ${record.category}` : ""})`);
  if (type === "template" && record.name !== id) console.log(`Title: ${record.name}`);
  if (record.title && record.title !== id) console.log(`Title: ${record.title}`);
  if (record.label) console.log(`Label: ${record.label}`);
  if (type === "component") console.log(`${record.summary}\n`);
  else if (record.description) console.log(`${record.description}\n`);
  if (record.longDescription) console.log(`${record.longDescription}\n`);
  if (type === "block") console.log("Requires a Pro license to install; its source is not part of this skill.\n");
  if (type === "icon") console.log("Requires an Ultimate license to install; only the name is catalogued here.\n");
  if (type === "template") {
    console.log(`Category: ${record.category} · Stack: ${(record.keywords ?? []).join(", ")} · Updated: ${record.updated ?? "?"}\n`);
    console.log("Requires an Ultimate license to download; the source is not part of this skill.\n");
    for (const entry of record.faq ?? []) console.log(`Q: ${entry.q}\nA: ${entry.a}\n`);
  }
  if (type === "component" || type === "example" || type === "block") {
    guidance(record);
    console.log(`\nInstall: ${record.install}`);
    if (record.componentsUsed?.length) console.log(`Built with: ${record.componentsUsed.join(", ")}`);
    if (record.previewUrl) console.log(`Preview: ${record.previewUrl}\nImage: ${record.thumbnail}`);
    console.log(`Page: ${record.url}`);
    if (record.twin) console.log(`Guide (full): ${record.twin}`);
  }
  if (type === "component") {
    const base = options.base ?? "base";
    if (record.api?.[base]) console.log(`\nAPI docs: ${record.api[base]}  (node scripts/reui.mjs api ${record.name} --base ${base})`);
  }
  if (type === "component" || type === "example") {
    // A component can ship under another registry name: file-upload is the use-file-upload hook.
    const sourceName = record.sourceItem ?? record.name;
    const item = registryItem(sourceName, style);
    if (!item) {
      console.log(`\nSource: not bundled for ${style}.`);
    } else {
      console.log(`\nSource files (${style})${sourceName === record.name ? "" : ` of the \`${sourceName}\` registry item`}:`);
      for (const file of item.files) console.log(`  ${file.target || file.path}  (${file.content.length} chars)`);
      const other = STYLES.find((s) => s !== style);
      if (registryItem(sourceName, other)) console.log(`Also bundled: ${other} (--style ${other})`);
      if (options.source) printFiles(item);
      else console.log(`Print them: node scripts/reui.mjs source ${sourceName}${sourceName.startsWith("c-") ? "" : ` --file <path>`}`);
    }
    if (type === "example") console.log(`\nDependencies: node scripts/reui.mjs deps ${record.name}`);
  }
}

// ---- api ---------------------------------------------------------------------
function apiFile(component, base) {
  const record = corpus("component").find((doc) => doc.record.name === component)?.record;
  const rel = record?.api?.[base] ?? (exists(`references/api/${base}/${component}.md`) ? `references/api/${base}/${component}.md` : null);
  if (!rel) fail(`no API docs for "${component}" (${base}); run: node scripts/reui.mjs list --type component`);
  return rel;
}

const headingLevel = (line) => (line.match(/^(#+) /)?.[1].length ?? 0);

function runApi(component, options) {
  const base = options.base ?? "base";
  if (!["base", "radix"].includes(base)) fail("--base is base or radix");
  const rel = apiFile(component, base);
  const lines = readFirst(rel).split("\n");
  const headings = lines.map((text, i) => ({ text, i })).filter((h) => headingLevel(h.text) >= 2);

  if (options.grep) {
    const needle = options.grep.toLowerCase();
    const hits = lines.map((text, i) => ({ text, i })).filter((l) => l.text.toLowerCase().includes(needle)).slice(0, 80);
    console.log(`# ${rel}: ${hits.length} lines containing "${options.grep}"\n`);
    for (const hit of hits) console.log(`${String(hit.i + 1).padStart(5)}  ${hit.text}`);
    return;
  }
  if (options.section) {
    const needle = options.section.toLowerCase();
    const start = headings.find((h) => h.text.toLowerCase().includes(needle));
    if (!start) fail(`no heading contains "${options.section}". Outline:\n${outline(lines).join("\n")}`);
    const level = headingLevel(start.text);
    const end = headings.find((h) => h.i > start.i && headingLevel(h.text) <= level)?.i ?? lines.length;
    console.log(`// ${rel} lines ${start.i + 1}-${end}\n${lines.slice(start.i, end).join("\n").trimEnd()}`);
    return;
  }
  if (options.outline) {
    console.log(`# ${rel} (${lines.length} lines)\n`);
    console.log(outline(lines).join("\n"));
    return;
  }
  // Default: the outline, then the opening sections up to the first API reference heading.
  console.log(`# ${rel} (${lines.length} lines)\n`);
  console.log(outline(lines).join("\n"));
  const firstApi = headings.find((h) => /^#{2,3} (api|props|reference|anatomy)/i.test(h.text))?.i ?? Math.min(lines.length, 140);
  const end = Math.min(firstApi, 220);
  console.log(`\n--- lines 1-${end} ---\n${lines.slice(0, end).join("\n").trimEnd()}`);
  console.log(`\nMore: --section "<heading>" prints one section; --grep "<term>" finds a prop.`);
}

function outline(lines) {
  return lines
    .map((text, i) => ({ text, i }))
    .filter((h) => headingLevel(h.text) >= 2)
    .map((h) => `${String(h.i + 1).padStart(5)}  ${"  ".repeat(Math.max(0, headingLevel(h.text) - 2))}${h.text.replace(/^#+ /, "")}`);
}

// ---- documented props (the offline stand-in for the MCP's validate_usage) ------
// API docs state each prop as a row of a table whose first column is "Prop", under the
// heading of the part it belongs to: | `value` | `Record<string, T[]>` | - | `Required`. ... |
function propTables(lines) {
  const parts = new Map();
  let heading = "(root)";
  let inPropsTable = false;
  lines.forEach((text, i) => {
    const match = text.match(/^#{2,6} (.+)$/);
    if (match) {
      heading = match[1].trim();
      inPropsTable = false;
      return;
    }
    if (!text.startsWith("|")) {
      if (text.trim()) inPropsTable = false;
      return;
    }
    const firstCell = (text.split("|")[1] ?? "").trim();
    if (/^:?-+/.test(firstCell)) return; // the |---|---| row under a header
    if (/^prop\b/i.test(firstCell)) {
      inPropsTable = true; // a table header
      return;
    }
    if (!inPropsTable) return;
    const row = text.match(/^\|\s*`([A-Za-z][\w]*)`(\s*[^|`]*)?\|(.*)\|\s*$/);
    if (!row) return;
    const cells = row[3].split("|").map((cell) => cell.trim());
    const list = parts.get(heading) ?? [];
    list.push({ name: row[1], qualifier: row[2]?.trim() || null, cells, description: cells[cells.length - 1] ?? "", line: i + 1 });
    parts.set(heading, list);
  });
  return parts;
}

const editDistance = (a, b) => {
  const row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let previous = row[0];
    row[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const current = row[j];
      row[j] = Math.min(row[j] + 1, row[j - 1] + 1, previous + (a[i - 1] === b[j - 1] ? 0 : 1));
      previous = current;
    }
  }
  return row[b.length];
};

function runProps(component, options) {
  const base = options.base ?? "base";
  const lines = readFirst(apiFile(component, base)).split("\n");
  const parts = propTables(lines);
  const wanted = options.part ? [...parts].filter(([heading]) => heading.toLowerCase().includes(options.part.toLowerCase())) : [...parts];
  if (!wanted.length) fail(`no prop tables${options.part ? ` for a part matching "${options.part}"` : ""} in ${apiFile(component, base)}`);
  console.log(`# ${component}: documented props (${base})\n`);
  for (const [heading, props] of wanted) {
    const names = props.map((p) => `${p.name}${/\brequired\b/i.test(p.description) ? "*" : ""}`);
    console.log(`${heading}  (line ${props[0].line})\n  ${names.join(", ")}`);
  }
  console.log("\n* = required. Detail: --grep \"<prop>\" in `api`, or api --section \"<heading>\".");
}

function runCheck(component, props, options) {
  if (!props.length) fail("usage: check <component> <prop> [<prop>...]");
  const base = options.base ?? "base";
  const rel = apiFile(component, base);
  const lines = readFirst(rel).split("\n");
  const parts = propTables(lines);
  if (!parts.size) fail(`${rel} states no prop tables`);
  const everyName = [...new Set([...parts.values()].flat().map((p) => p.name))];
  const scope = options.part?.toLowerCase();
  let notDocumented = 0;
  console.log(`# ${component} (${base}): ${props.length} prop${props.length > 1 ? "s" : ""} checked against ${rel}\n`);
  for (const prop of props) {
    const all = [...parts].flatMap(([heading, list]) => list.filter((p) => p.name === prop).map((p) => ({ heading, ...p })));
    const hits = scope ? all.filter((hit) => hit.heading.toLowerCase().includes(scope)) : all;
    if (hits.length) {
      for (const hit of hits.slice(0, 3)) {
        const type = hit.cells.length > 1 ? hit.cells[0] : "";
        console.log(`${"documented".padEnd(14)}${prop}${hit.qualifier ? ` (${hit.qualifier.replace(/^\(|\)$/g, "").trim()})` : ""}  -  ${hit.heading}: ${type}${type ? " " : ""}${clip(hit.description.replace(/\.$/, ""), 170)}`);
      }
      continue;
    }
    if (all.length) {
      console.log(`${"elsewhere".padEnd(14)}${prop}  -  not on a part matching "${options.part}"; documented on ${[...new Set(all.map((hit) => hit.heading))].join(", ")}`);
      continue;
    }
    const mention = lines.findIndex((text) => new RegExp(`\\b${prop}\\b`).test(text));
    if (mention !== -1) {
      console.log(`${"mentioned".padEnd(14)}${prop}  -  appears in the docs but not as a prop of ${component}: line ${mention + 1}: ${clip(lines[mention].trim(), 160)}`);
      continue;
    }
    notDocumented++;
    const near = everyName.filter((name) => editDistance(name.toLowerCase(), prop.toLowerCase()) <= 2 || name.toLowerCase().startsWith(prop.toLowerCase()));
    console.log(`${"notDocumented".padEnd(14)}${prop}  -  nowhere in ${component}'s docs${near.length ? `. Did you mean: ${near.slice(0, 5).join(", ")}?` : ""}`);
  }
  console.log(`\nA prop is "documented" when the API docs list it in a prop table. "mentioned" means the name occurs in the docs but is not a prop of this component; read the section around that line.`);
  if (notDocumented) process.exitCode = 1;
}

// ---- deps --------------------------------------------------------------------
function runDeps(name) {
  const index = registryIndex();
  const { record } = findRecord(name);
  // A component can ship under another registry name: file-upload is the use-file-upload hook.
  const entry = index.get(name) ?? (record?.sourceItem ? index.get(record.sourceItem) : undefined);
  const npm = new Set();
  const shadcn = new Set();
  const seen = new Map();

  if (!entry) {
    // A premium item: its catalog entry still names what it is built from.
    if (!record?.registryDependencies?.length && !record?.dependencies?.length) return console.log(`"${name}" has no dependency information.`);
    for (const dep of record.dependencies ?? []) npm.add(dep);
    for (const dep of record.registryDependencies ?? []) {
      if (dep.startsWith("@reui/")) seen.set(dep.slice(6), "source not bundled");
      else shadcn.add(dep);
    }
    console.log(`# dependencies of ${name} (from its catalog entry)`);
  } else {
    const queue = [entry];
    while (queue.length) {
      const item = queue.shift();
      const data = item["base-nova"] ?? item["radix-nova"];
      for (const dep of data.dependencies ?? []) npm.add(dep);
      for (const dep of data.registryDependencies ?? []) {
        if (!dep.startsWith("@reui/")) {
          shadcn.add(dep);
          continue;
        }
        const depName = dep.slice(6);
        if (seen.has(depName)) continue;
        const next = index.get(depName);
        seen.set(depName, next ? "bundled" : "source not bundled");
        if (next) queue.push(next);
      }
    }
    console.log(`# dependencies of ${name}`);
  }
  console.log(`npm: ${npm.size ? [...npm].join(", ") : "none"}`);
  console.log(`shadcn/ui items (installed by bare name): ${shadcn.size ? [...shadcn].join(", ") : "none"}`);
  console.log(`ReUI items: ${seen.size ? [...seen].map(([n, s]) => (s === "bundled" ? n : `${n} (${s})`)).join(", ") : "none"}`);
}

// ---- list / stats --------------------------------------------------------------
function runList(options) {
  const type = options.type ?? "component";
  if (type === "category") {
    for (const c of readJson("data/categories.json").sort((a, b) => a.category.localeCompare(b.category))) {
      if (options.category && c.category !== options.category) continue;
      console.log(`${String(c.exampleCount).padStart(3)}  ${c.category.padEnd(22)} ${c.title}${c.type ? `  [${c.type}]` : ""}`);
    }
    return;
  }
  if (type === "block-category") {
    for (const c of readJson("data/block-categories.json").sort((a, b) => a.path.localeCompare(b.path))) {
      if (options.category && c.path !== options.category && c.group !== options.category) continue;
      console.log(`${String(c.blockCount).padStart(3)}  ${c.path.padEnd(28)} ${c.title}`);
    }
    return;
  }
  if (!TYPES.includes(type)) fail(`--type is one of ${[...TYPES, "category", "block-category"].join(", ")}`);
  const docs = corpus(type).map((d) => d.record).filter((r) => (!options.category || r.category === options.category || r.group === options.category) && (!options.component || (r.componentsUsed ?? []).includes(options.component)));
  const groups = new Map();
  for (const r of docs) {
    const key = r.category ?? r.group ?? "-";
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(r.title && type !== "icon" ? `${r.name} (${r.title})` : r.name);
  }
  console.log(`${LABEL[type]}: ${docs.length}`);
  for (const [key, names] of [...groups].sort((a, b) => a[0].localeCompare(b[0]))) console.log(`\n${key} (${names.length})\n  ${names.join(", ")}`);
}

function localDate() {
  const now = new Date();
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

function runStats() {
  const build = exists("data/build.json") ? readJson("data/build.json") : {};
  console.log(JSON.stringify({ ...build, today: localDate() }, null, 1));
  console.log("Compare with https://reui.io/llms.txt to see whether ReUI added items since; refresh with scripts/sync/.");
}

function fail(message) {
  console.error(`reui.mjs: ${message}`);
  process.exit(1);
}

// Flags are read before the positional arguments, so a flag's value is never mistaken for one.
switch (command) {
  case "search": {
    const options = { type: flag("--type"), limit: Number(flag("--limit") ?? 6), category: flag("--category"), component: flag("--component"), json: has("--json") };
    const query = positional().join(" ");
    if (!query) fail('usage: search "<what you want>"');
    runSearch(query, options);
    break;
  }
  case "show": {
    const options = { source: has("--source"), style: flag("--style"), base: flag("--base") };
    const [name] = positional();
    if (!name) fail("usage: show <name>");
    runShow(name, options);
    break;
  }
  case "source": {
    const style = flag("--style") ?? "base-nova";
    const file = flag("--file");
    const [name] = positional();
    if (!name) fail("usage: source <name>");
    // A component can ship under another registry name: file-upload is the use-file-upload hook.
    const { record } = findRecord(name);
    const itemName = registryIndex().has(name) ? name : (record?.sourceItem ?? name);
    const item = registryItem(itemName, style);
    if (!item) fail(`no bundled registry item "${name}" for ${style} (premium items are not bundled)`);
    printFiles(item, file);
    break;
  }
  case "api": {
    const options = { base: flag("--base"), outline: has("--outline"), section: flag("--section"), grep: flag("--grep") };
    const [component] = positional();
    if (!component) fail("usage: api <component>");
    runApi(component, options);
    break;
  }
  case "props": {
    const options = { base: flag("--base"), part: flag("--part") };
    const [component] = positional();
    if (!component) fail("usage: props <component>");
    runProps(component, options);
    break;
  }
  case "check": {
    const options = { base: flag("--base"), part: flag("--part") };
    const [component, ...props] = positional();
    if (!component || !props.length) fail("usage: check <component> <prop> [<prop>...]");
    runCheck(component, props, options);
    break;
  }
  case "deps": {
    const [name] = positional();
    if (!name) fail("usage: deps <name>");
    runDeps(name);
    break;
  }
  case "list":
    runList({ type: flag("--type"), category: flag("--category"), component: flag("--component") });
    break;
  case "stats":
    runStats();
    break;
  default:
    fail(`unknown command "${command}". Run without arguments for usage.`);
}
