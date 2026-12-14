#!/usr/bin/env node
// Assembles the reui-complete skill: rules/, references/ and data/.
// It never writes SKILL.md or scripts/reui.mjs; those are authored in place.
//
// CLI:    node build.mjs <work-dir> <skill-dir> [--mcp-dir <dir>]
// Import: import { build } from "./build.mjs"
//
// <work-dir> holds what was downloaded:
//   site/**         public pages (.md twins, docs, listing pages)
//   registry/**     free registry items, one folder per style
//   skill-bundle/   the official ReUI agent skill (bundle.json and reui/)
// <mcp-dir> holds saved MCP answers (tools schema, prompts, lists); it defaults
// to <skill-dir>/data/mcp, the snapshot shipped with the skill.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  STYLES, ORIGIN, read, readJson, exists, walk, mcpPayload, parseTwin, bullets, sectionByText,
  parseInstead, splitList, firstCode, parseListLine, parseCatalog, dirs,
} from "./lib.mjs";

const DOC_SLUGS = ["get-started", "registry", "styling", "rtl", "license-setup", "embed", "mcp", "agent-skills", "changelog"];
const AGENT_SLUGS = [
  "antigravity", "bolt", "claude", "codex", "conductor", "cursor", "gemini-cli", "github-copilot", "grok",
  "kilo-code", "lovable", "opencode", "replit", "v0", "vscode", "zed",
];

const tallyBy = (records, key) => {
  const counts = {};
  for (const record of records) counts[record[key]] = (counts[record[key]] ?? 0) + 1;
  return Object.entries(counts).sort((a, b) => b[1] - a[1]);
};

const localDate = () => {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
};

/** A component (kind "example") or block (kind "block") category page; `categoryPath` keeps only its own items. */
function parseCategoryPage(text, kind, categoryPath) {
  const parsed = parseTwin(text);
  const listKey = kind === "example" ? "examples" : "blocks";
  const items = bullets(sectionByText(parsed.sections, listKey))
    .map((line) => parseListLine(line, kind))
    // A category page only owns the items filed under it; its other lists link elsewhere.
    .filter((hit) => hit && hit.path === categoryPath && (kind === "example" ? hit.name.startsWith("c-") : !hit.name.startsWith("c-")));
  return {
    title: parsed.title,
    description: parsed.description,
    type: parsed.meta.Type ?? null,
    page: parsed.meta.Page ?? null,
    docs: { base: parsed.meta["Docs (Base UI)"] ?? null, radix: parsed.meta["Docs (Radix UI)"] ?? null },
    declaredCount: Number(parsed.meta.Examples ?? parsed.meta.Blocks ?? NaN),
    whenToUse: bullets(sectionByText(parsed.sections, "When to")),
    whenNotToUse: bullets(sectionByText(parsed.sections, "When not")).map(parseInstead),
    agentNotes: bullets(sectionByText(parsed.sections, "Agent notes")),
    thirdParty: bullets(sectionByText(parsed.sections, "Third-party")),
    items,
  };
}

export function build({ workDir, skillDir, mcpDir, date = localDate() }) {
  const { site, registry, bundle } = dirs(workDir);
  skillDir = path.resolve(skillDir);
  mcpDir = path.resolve(mcpDir || path.join(skillDir, "data", "mcp"));
  const rel = (file) => path.relative(skillDir, file).split(path.sep).join("/");
  // Files in references/ link to each other: stored paths start with "references/", links must not.
  const linked = (file) => file.replace(/^references\//, "");
  const write = (file, content) => {
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, content);
  };
  const writeJson = (file, data) => write(file, JSON.stringify(data, null, 1));
  /** One record per line: greppable, and readable by line offset. */
  const writeRecords = (file, records) => write(file, records.length ? `[\n${records.map((r) => ` ${JSON.stringify(r)}`).join(",\n")}\n]\n` : "[]\n");
  const copy = (from, to) => {
    fs.mkdirSync(path.dirname(to), { recursive: true });
    fs.copyFileSync(from, to);
  };

  // ---- 1. official skill: rules verbatim --------------------------------------
  const bundleVersion = exists(path.join(bundle, "bundle.json")) ? readJson(path.join(bundle, "bundle.json")).version : null;
  const bundleDir = path.join(bundle, "reui");
  const ruleFiles = walk(bundleDir);
  for (const file of ruleFiles) {
    const from = path.join(bundleDir, file);
    // tools.md is the one file filed under rules/ here, so its link from the old root has to follow.
    if (file === "SKILL.md") write(path.join(skillDir, "references", "official-skill.md"), read(from).replace(/\]\(\.\/rules\//g, "](../rules/").replace(/\]\(\.\/tools\.md/g, "](../rules/tools.md"));
    else if (file === "tools.md") copy(from, path.join(skillDir, "rules", "tools.md"));
    else copy(from, path.join(skillDir, file));
  }

  // ---- 2. docs ----------------------------------------------------------------
  const docsPresent = [];
  for (const slug of DOC_SLUGS) {
    if (exists(site("docs", `${slug}.md`))) { copy(site("docs", `${slug}.md`), path.join(skillDir, "references", "docs", `${slug}.md`)); docsPresent.push(slug); }
  }
  const agentsPresent = [];
  for (const slug of AGENT_SLUGS) {
    if (exists(site("docs", `${slug}.md`))) { copy(site("docs", `${slug}.md`), path.join(skillDir, "references", "agents", `${slug}.md`)); agentsPresent.push(slug); }
  }
  for (const name of ["llms.txt", "llms-full.txt"]) if (exists(site(name))) copy(site(name), path.join(skillDir, "references", name));

  // ---- 3. component API docs --------------------------------------------------
  const apiIndex = [];
  for (const base of ["base", "radix"]) {
    for (const file of walk(site("docs", "components", base), (f) => f.endsWith(".md"))) copy(site("docs", "components", base, file), path.join(skillDir, "references", "api", base, file));
  }
  for (const file of walk(site("docs", "components", "base"), (f) => f.endsWith(".md"))) {
    const name = path.basename(file, ".md");
    const text = read(site("docs", "components", "base", file));
    const radixFile = site("docs", "components", "radix", file);
    apiIndex.push({
      name,
      base: `references/api/base/${file}`,
      radix: exists(radixFile) ? `references/api/radix/${file}` : null,
      chars: text.length,
      radixDiffers: exists(radixFile) ? read(radixFile) !== text : null,
      headings: [...text.matchAll(/^(#{2,3}) (.+)$/gm)].map((m) => `${m[1]} ${m[2]}`),
    });
  }
  apiIndex.sort((a, b) => a.name.localeCompare(b.name));

  // ---- 4. registry items (free only) ------------------------------------------
  const registryEntries = new Map();
  for (const style of STYLES) {
    for (const file of walk(registry(style), (f) => f.endsWith(".json"))) {
      let item;
      try {
        item = readJson(path.join(registry(style), file));
      } catch {
        continue;
      }
      const files = item.files ?? (item.content ? [{ path: item.path, type: item.type, content: item.content, target: item.target }] : []);
      const entry = registryEntries.get(item.name) ?? { name: item.name, styles: {} };
      entry.styles[style] = {
        type: item.type,
        title: item.title ?? null,
        description: item.description ?? null,
        dependencies: item.dependencies ?? [],
        registryDependencies: item.registryDependencies ?? [],
        meta: item.meta ?? undefined,
        files: files.map((f) => ({ path: f.path, type: f.type, target: f.target ?? null, chars: (f.content || "").length })),
        file: `data/registry/${style}/${file}`,
        _content: files.map((f) => f.content || ""),
      };
      registryEntries.set(item.name, entry);
    }
  }
  const registryRecords = [...registryEntries.values()]
    .map((entry) => {
      const record = { name: entry.name, kind: entry.name.startsWith("c-") ? "example" : "component" };
      for (const [style, data] of Object.entries(entry.styles)) {
        const { _content, ...rest } = data;
        record[style] = { ...rest, sameAs: null };
      }
      const base = entry.styles["base-nova"];
      const radix = entry.styles["radix-nova"];
      // Most items are byte-identical in both bases: store those once and point the twin at the file.
      if (base && radix && JSON.stringify(base._content) === JSON.stringify(radix._content)) {
        record["base-nova"].sameAs = "radix-nova";
        record["radix-nova"].sameAs = "base-nova";
        record["radix-nova"].file = record["base-nova"].file;
      }
      return record;
    })
    .sort((a, b) => a.name.localeCompare(b.name));

  // ---- 5. component categories + examples -------------------------------------
  const categoryRecords = [];
  const exampleRecords = [];
  for (const file of walk(site("components", "_categories"), (f) => f.endsWith(".md"))) {
    const category = path.basename(file, ".md");
    const parsed = parseCategoryPage(read(site("components", "_categories", file)), "example", category);
    copy(site("components", "_categories", file), path.join(skillDir, "references", "categories", file));
    categoryRecords.push({
      category,
      title: parsed.title,
      description: parsed.description,
      type: parsed.type,
      page: parsed.page,
      docs: parsed.docs,
      exampleCount: parsed.items.length,
      whenToUse: parsed.whenToUse,
      whenNotToUse: parsed.whenNotToUse,
      agentNotes: parsed.agentNotes,
      thirdParty: parsed.thirdParty,
      twin: `references/categories/${file}`,
      examples: parsed.items.map((item) => item.name),
    });
    for (const item of parsed.items) {
      const twinFile = site("components", item.path, `${item.name}.md`);
      const twin = exists(twinFile) ? parseTwin(read(twinFile)) : null;
      const base = registryEntries.get(item.name)?.styles["base-nova"];
      const radix = registryEntries.get(item.name)?.styles["radix-nova"];
      exampleRecords.push({
        name: item.name,
        category: item.path,
        title: item.title,
        label: base?.meta?.label ?? null,
        description: twin?.description ?? item.description,
        bestFor: (twin && sectionByText(twin.sections, "Best for")) || item.bestFor,
        agentNotes: twin ? bullets(sectionByText(twin.sections, "Agent notes")) : [],
        whenNotToUse: twin ? bullets(sectionByText(twin.sections, "When not")).map(parseInstead) : [],
        componentsUsed: [
          ...new Set([
            ...(base?.registryDependencies ?? []).filter((dep) => dep.startsWith("@reui/")).map((dep) => dep.slice(6)),
            ...(twin?.meta.Uses ? splitList(twin.meta.Uses).map((s) => s.toLowerCase().replace(/\s+/g, "-")) : []),
          ]),
        ].sort(),
        registryDependencies: base?.registryDependencies ?? [],
        dependencies: base?.dependencies ?? [],
        install: twin ? firstCode(sectionByText(twin.sections, "Install")) : `npx shadcn@latest add @reui/${item.name}`,
        url: `${ORIGIN}/components/${item.path}/${item.name}`,
        previewUrl: `${ORIGIN}/preview/base/components/${item.name}`,
        thumbnail: `${ORIGIN}/thumbnails/components/${item.name}-light.webp`,
        thirdParty: twin ? bullets(sectionByText(twin.sections, "Third-party")) : [],
        twin: twin ? `references/items/examples/${item.path}/${item.name}.md` : null,
        source: { "base-nova": !!base, "radix-nova": !!radix },
      });
      if (twin) copy(twinFile, path.join(skillDir, "references", "items", "examples", item.path, `${item.name}.md`));
    }
  }

  // ---- 6. block categories + blocks (public metadata only) --------------------
  const blockCategoryRecords = [];
  const blockRecords = [];
  for (const file of walk(site("blocks", "_categories"), (f) => f.endsWith(".md"))) {
    const categoryPath = file.replace(/\.md$/, "");
    const group = categoryPath.includes("/") ? categoryPath.split("/")[0] : null;
    const parsed = parseCategoryPage(read(site("blocks", "_categories", file)), "block", categoryPath);
    copy(site("blocks", "_categories", file), path.join(skillDir, "references", "blocks", file));
    blockCategoryRecords.push({
      group: group ?? categoryPath,
      category: categoryPath.split("/").pop(),
      path: categoryPath,
      title: parsed.title,
      description: parsed.description,
      type: parsed.type,
      blockCount: parsed.items.length,
      whenToUse: parsed.whenToUse,
      whenNotToUse: parsed.whenNotToUse,
      agentNotes: parsed.agentNotes,
      thirdParty: parsed.thirdParty,
      url: `${ORIGIN}/blocks/${categoryPath}`,
      twin: `references/blocks/${file}`,
      blocks: parsed.items.map((item) => item.name),
    });
    for (const item of parsed.items) {
      const twinFile = site("blocks", categoryPath, `${item.name}.md`);
      const twin = exists(twinFile) ? parseTwin(read(twinFile)) : null;
      blockRecords.push({
        name: item.name,
        group,
        category: categoryPath.split("/").pop(),
        title: item.title,
        description: twin?.description ?? item.description,
        longDescription: twin?.longDescription ?? null,
        bestFor: (twin && sectionByText(twin.sections, "Best for")) || item.bestFor,
        agentNotes: twin ? bullets(sectionByText(twin.sections, "Agent notes")) : [],
        whenNotToUse: twin ? bullets(sectionByText(twin.sections, "When not")).map(parseInstead) : [],
        builtWith: splitList(twin?.meta["Built with"]),
        requiredPlan: "pro",
        install: twin ? firstCode(sectionByText(twin.sections, "Install")) : `npx shadcn@latest add @reui/${item.name}`,
        url: `${ORIGIN}/blocks/${categoryPath}/${item.name}`,
        previewUrl: `${ORIGIN}/preview/base/${item.name}`,
        thumbnail: `${ORIGIN}/thumbnails/blocks/${item.name}-light.webp`,
        thirdParty: twin ? bullets(sectionByText(twin.sections, "Third-party")) : [],
        twin: twin ? `references/items/blocks/${categoryPath}/${item.name}.md` : null,
      });
      if (twin) copy(twinFile, path.join(skillDir, "references", "items", "blocks", categoryPath, `${item.name}.md`));
    }
  }

  // ---- 7. components ----------------------------------------------------------
  const snapshot = (name) => (exists(path.join(mcpDir, `${name}.json`)) ? mcpPayload(path.join(mcpDir, `${name}.json`)) : null);
  const componentRecords = new Map();
  for (const c of snapshot("list_components")?.components ?? []) {
    const entry = registryEntries.get(c.name);
    componentRecords.set(c.name, {
      name: c.name,
      title: c.title,
      summary: c.summary,
      install: c.install,
      examples: c.examples,
      url: c.previewUrl?.replace(/\?ref=mcp$/, "") ?? `${ORIGIN}/components/${c.name}`,
      docsUrl: c.docsUrl?.replace(/\?ref=mcp$/, "") ?? `${ORIGIN}/docs/components/base/${c.name}`,
      api: {
        base: exists(site("docs", "components", "base", `${c.name}.md`)) ? `references/api/base/${c.name}.md` : null,
        radix: exists(site("docs", "components", "radix", `${c.name}.md`)) ? `references/api/radix/${c.name}.md` : null,
      },
      source: { "base-nova": !!entry?.styles["base-nova"], "radix-nova": !!entry?.styles["radix-nova"] },
      files: (entry?.styles["base-nova"]?.files ?? []).map((f) => f.target ?? f.path),
      dependencies: entry?.styles["base-nova"]?.dependencies ?? [],
      registryDependencies: entry?.styles["base-nova"]?.registryDependencies ?? [],
      categoryTwin: exists(site("components", `${c.name}.md`)) ? `references/categories/${c.name}.md` : null,
    });
  }
  // A ReUI component the MCP snapshot predates is still a category page with API docs.
  for (const category of categoryRecords) {
    if (!/^reui component/i.test(category.type ?? "") || componentRecords.has(category.category)) continue;
    componentRecords.set(category.category, {
      name: category.category,
      title: category.title.replace(/^ReUI /, ""),
      summary: category.description,
      install: `npx shadcn@latest add @reui/${category.category}`,
      examples: category.exampleCount,
      url: category.page ?? `${ORIGIN}/components/${category.category}`,
      docsUrl: category.docs.base?.replace(/\.md$/, "") ?? null,
      api: {
        base: exists(site("docs", "components", "base", `${category.category}.md`)) ? `references/api/base/${category.category}.md` : null,
        radix: exists(site("docs", "components", "radix", `${category.category}.md`)) ? `references/api/radix/${category.category}.md` : null,
      },
      source: { "base-nova": registryEntries.has(category.category), "radix-nova": !!registryEntries.get(category.category)?.styles["radix-nova"] },
      files: (registryEntries.get(category.category)?.styles["base-nova"]?.files ?? []).map((f) => f.target ?? f.path),
      dependencies: registryEntries.get(category.category)?.styles["base-nova"]?.dependencies ?? [],
      registryDependencies: registryEntries.get(category.category)?.styles["base-nova"]?.registryDependencies ?? [],
      categoryTwin: category.twin,
    });
  }
  // A component the categories do not list on their own: file-upload is a documented pattern
  // shipped as a hook.
  if (!componentRecords.has("file-upload")) {
    const category = categoryRecords.find((c) => c.category === "file-upload");
    componentRecords.set("file-upload", {
      name: "file-upload",
      title: category?.title.replace(/^ReUI /, "") ?? "File Upload",
      summary: category?.description ?? "Documented pattern shipped as the use-file-upload hook.",
      install: "npx shadcn@latest add @reui/use-file-upload",
      examples: category?.exampleCount ?? 0,
      url: `${ORIGIN}/components/file-upload`,
      docsUrl: `${ORIGIN}/docs/components/base/file-upload`,
      api: {
        base: exists(site("docs", "components", "base", "file-upload.md")) ? "references/api/base/file-upload.md" : null,
        radix: exists(site("docs", "components", "radix", "file-upload.md")) ? "references/api/radix/file-upload.md" : null,
      },
      categoryTwin: category?.twin ?? null,
    });
  }
  // The install command of a component is the one its API docs give, and its source is the registry
  // item that command names. That is the component's own name everywhere but in one case:
  // file-upload ships as the use-file-upload hook, and the registry has no item of its own name.
  for (const record of componentRecords.values()) {
    const doc = site("docs", "components", "base", `${record.name}.md`);
    const command = exists(doc) ? firstCode(sectionByText(parseTwin(read(doc)).sections, "Installation")) : "";
    const itemName = command.match(/@reui\/([a-z0-9-]+)/)?.[1] ?? record.name;
    const entry = registryEntries.get(itemName);
    if (command) record.install = command;
    if (itemName !== record.name) record.sourceItem = itemName;
    record.source = { "base-nova": !!entry?.styles["base-nova"], "radix-nova": !!entry?.styles["radix-nova"] };
    record.files = (entry?.styles["base-nova"]?.files ?? []).map((f) => f.target ?? f.path);
    record.dependencies = entry?.styles["base-nova"]?.dependencies ?? [];
    record.registryDependencies = entry?.styles["base-nova"]?.registryDependencies ?? [];
  }
  const components = [...componentRecords.values()].sort((a, b) => a.name.localeCompare(b.name));
  // "examples" counts the examples filed under the component's own category; the MCP's
  // wider count (every example that uses it, anywhere) is kept apart as "usedIn".
  const categoryCount = new Map(categoryRecords.map((c) => [c.category, c.exampleCount]));
  for (const component of components) {
    component.usedIn = component.examples;
    component.examples = categoryCount.get(component.name) ?? 0;
  }

  // ---- 8. component map: one entry per component, from its category page and API docs ----
  /** A reui.io URL of an item or category page -> the file that holds the same text here. */
  const localFor = (url) => {
    if (!url) return null;
    const target = url.replace(/^https:\/\/reui\.io\//, "").split("?")[0].replace(/\.md$/, "");
    if (target.startsWith("components/")) {
      const [, category, name] = target.split("/");
      return name ? `items/examples/${category}/${name}.md` : `categories/${category}.md`;
    }
    return target.startsWith("blocks/") ? `blocks/${target.slice("blocks/".length)}.md` : null;
  };
  const instead = (entry) => {
    const file = localFor(entry.url);
    if (entry.instead && file) return `${entry.when} -> [${entry.instead}](${file}) (${entry.type})`;
    if (entry.instead) return `${entry.when} -> \`${entry.name}\` (${entry.type})`;
    return entry.when;
  };
  const mapSections = [];
  for (const component of components) {
    const category = categoryRecords.find((c) => c.category === component.name);
    if (!category) continue;
    const own = exampleRecords.filter((e) => e.category === component.name);
    const api = apiIndex.find((a) => a.name === component.name);
    // Only the ### headings under "API Reference" are parts; other ### headings name examples.
    const parts = [];
    let inReference = false;
    for (const heading of api?.headings ?? []) {
      if (heading.startsWith("## ")) inReference = /^## api reference/i.test(heading);
      else if (inReference && heading.startsWith("### ")) parts.push(heading.slice(4));
    }
    const line = (items) => (items.length ? items.map((x) => `- ${x}`).join("\n") : "- (none listed)");
    mapSections.push(
      `## ${component.name}

${component.summary}

Use it for:
${line(category.whenToUse)}

Reach for something else when:
${line(category.whenNotToUse.map(instead))}

Read before coding:
${line(category.agentNotes)}

Examples (${own.length}), each with its source under \`data/registry/\`:
${line(own.map((e) => `[${e.title}](${linked(e.twin)}) (\`${e.name}\`)${e.bestFor ? ` - ${e.bestFor}` : ""}`))}

API parts in \`${component.api.base ?? "references/api/"}\`: ${parts.join(", ") || "(no sub-headings)"}
Commands: \`node scripts/reui.mjs api ${component.name}\`, \`props ${component.name}\`, \`check ${component.name} <prop>\`
`
    );
  }
  write(
    path.join(skillDir, "references", "component-map.md"),
    `# Component map: which ReUI component owns which job

One entry per ReUI component, generated from its category page and its API docs: what it is for, when another component fits better, the notes to read before coding, every worked example, and the parts its API is documented under. Read the entry, then go to the API for the part you need (\`node scripts/reui.mjs api <component> --section "<part>"\`).

${mapSections.join("\n")}
`
  );
  const componentNameByTitle = new Map(components.map((c) => [c.title.toLowerCase(), c.name]));
  for (const record of blockRecords) {
    record.componentsUsed = [...new Set(record.builtWith.map((title) => componentNameByTitle.get(title.toLowerCase()) ?? title.toLowerCase().replace(/\s+/g, "-")))];
  }

  // ---- 8. icons, templates ----------------------------------------------------
  const { templates, iconCatalog } = parseCatalog(site());

  // ---- 9. data files ----------------------------------------------------------
  writeRecords(path.join(skillDir, "data", "components.json"), components);
  writeRecords(path.join(skillDir, "data", "examples.json"), exampleRecords);
  writeRecords(path.join(skillDir, "data", "blocks.json"), blockRecords);
  writeRecords(path.join(skillDir, "data", "categories.json"), categoryRecords);
  writeRecords(path.join(skillDir, "data", "block-categories.json"), blockCategoryRecords);
  writeRecords(path.join(skillDir, "data", "registry.json"), registryRecords);
  writeJson(path.join(skillDir, "data", "icons.json"), iconCatalog);
  writeJson(path.join(skillDir, "data", "templates.json"), templates);
  const stored = new Set(registryRecords.flatMap((r) => STYLES.map((style) => r[style]?.file)).filter(Boolean));
  for (const style of STYLES) {
    for (const file of walk(registry(style), (f) => f.endsWith(".json"))) {
      if (stored.has(`data/registry/${style}/${file}`)) copy(path.join(registry(style), file), path.join(skillDir, "data", "registry", style, file));
    }
  }
  if (path.resolve(mcpDir) !== path.resolve(skillDir, "data", "mcp")) {
    for (const file of walk(mcpDir)) copy(path.join(mcpDir, file), path.join(skillDir, "data", "mcp", file));
  }

  // ---- 10. MCP reference ------------------------------------------------------
  const tools = exists(path.join(mcpDir, "mcp-tools.json")) ? readJson(path.join(mcpDir, "mcp-tools.json")).tools : [];
  const toolBlock = tools
    .map((t) => {
      const required = new Set(t.inputSchema?.required ?? []);
      const args = Object.entries(t.inputSchema?.properties ?? {})
        .map(([key, schema]) => {
          const limits = [
            schema.enum ? `one of ${schema.enum.join(" | ")}` : "",
            schema.minimum !== undefined ? `min ${schema.minimum}` : "",
            schema.maximum !== undefined ? `max ${schema.maximum}` : "",
            schema.default !== undefined ? `default ${JSON.stringify(schema.default)}` : "",
          ].filter(Boolean).join(", ");
          const notes = [limits ? `_${limits}_` : "", schema.description ?? ""].filter(Boolean).join(" ");
          return `  - \`${key}\`${required.has(key) ? " (required)" : ""}${notes ? `: ${notes}` : ""}`;
        })
        .join("\n");
      return `### \`${t.name}\`\n\n${t.description}\n\n${args || "_No arguments._"}\n`;
    })
    .join("\n");

  const prompts = ["build", "add", "fix", "improve"]
    .filter((name) => exists(path.join(mcpDir, `prompt-${name}.json`)))
    .map((name) => {
      const saved = readJson(path.join(mcpDir, `prompt-${name}.json`));
      const text = (saved.messages ?? [])
        .map((m) =>
          typeof m.content === "string"
            ? m.content
            : Array.isArray(m.content)
              ? m.content.map((c) => c.text ?? "").join("\n")
              : (m.content?.text ?? "")
        )
        .join("\n\n");
      return `### /${name}\n\n\`\`\`text\n${text.trim()}\n\`\`\`\n`;
    })
    .join("\n");

  const checklist = snapshot("get_audit_checklist")?.checklist ?? null;
  const samples = ["sample-compose_page", "sample-get_block-locked", "sample-validate_usage"]
    .filter((name) => exists(path.join(mcpDir, `${name}.json`)))
    .map((name) => {
      const saved = readJson(path.join(mcpDir, `${name}.json`));
      const body = saved.structuredContent ?? saved.json ?? saved.text;
      copy(path.join(mcpDir, `${name}.json`), path.join(skillDir, "references", "mcp-samples", `${name}.json`));
      return `- \`${name.replace("sample-", "")}\` -> \`references/mcp-samples/${name}.json\``;
    });
  const listComponents = snapshot("list_components");

  write(
    path.join(skillDir, "references", "mcp.md"),
    `# ReUI MCP server: reference

Endpoint \`https://mcp.reui.io\` over Streamable HTTP. Every request carries a credential: OAuth after a browser sign-in, or a personal token (\`reui_pat_...\`) / license key as \`Authorization: Bearer\`. What the tools return follows the plan of that credential. The tool list below is a snapshot of the server taken on ${date}.

- The official guide to using the tools well: [../rules/tools.md](../rules/tools.md) (result shapes, token rules, error playbook, fallbacks).
- Setup for one agent: [agents/](agents/) (${agentsPresent.length} guides).
- Server docs verbatim: [docs/mcp.md](docs/mcp.md); the agent-skill overview: [docs/agent-skills.md](docs/agent-skills.md).

## Server options (set once, on the server URL or as a header)

- \`?style=<components.json style>\` or header \`X-Reui-Style: base-nova\` - resolve docs and preview links to your base (\`base-*\` -> Base UI, \`radix-*\` -> Radix UI). The default is \`base\`.
- \`?free=1\` (or \`?tier=free\`) or header \`X-Reui-Free-Only: true\` - never surface a paid block or icon; \`compose_page\` then composes from free examples only. Per call, pass \`free: true\` to \`search\`.

## The ${tools.length} tools

${toolBlock}
## Commands (MCP prompts)

In Claude Code these run as \`/mcp__reui__<name>\`; other agents expose MCP prompts under their own names or not at all. Each is the server's own prompt text${prompts ? ", captured verbatim" : ""}; with this skill installed the same loop is in [../SKILL.md](../SKILL.md), so the prompts matter when you drive the MCP for a user.

${prompts || "_Not captured in this build._"}
## Audit checklist (\`get_audit_checklist\`)

${checklist || "_Not captured in this build; call the tool, or use the self-checks in ../rules/quality.md._"}

## Captured result samples

Real answers from a free account, saved verbatim so you know the shape before you call:

${samples.join("\n")}

- \`compose_page\` on a free plan answers \`mode: "free"\`: every section is filled with a free \`c-*\` example plus alternates, and \`premiumAlternative\` previews the blocks a Pro license would use.
- \`get_block\` for a premium block returns full metadata (no source) with \`requiredPlan\` and an \`unlock\` object.
- \`validate_usage\` marks a prop \`documented: false\` and adds a \`reason\` when the docs say outright that it is not a prop of that component.
`
  );

  // ---- 11. catalog overview, provenance, API index ----------------------------
  const groupRows = tallyBy(blockCategoryRecords, "group");
  const half = (rows, render) => {
    const split = Math.ceil(rows.length / 2);
    return rows.slice(0, split).map((row, i) => render(row, rows[i + split])).join("\n");
  };
  const categoriesSorted = [...categoryRecords].sort((a, b) => a.category.localeCompare(b.category));
  const blockCategoriesSorted = [...blockCategoryRecords].sort((a, b) => a.path.localeCompare(b.path));
  const cell = (text) => String(text ?? "").replace(/\|/g, "\\|").replace(/\r?\n/g, " ");

  write(
    path.join(skillDir, "references", "catalog.md"),
    `# ReUI catalog: what exists and where it lives here

Counts are what reui.io published when this skill was built (${date}). \`node scripts/reui.mjs stats\` (commands in this file run from the skill's folder) prints the same numbers; https://reui.io/llms.txt shows what ReUI lists today.

## Totals

| Type | Count | Free? | In this skill |
| ---- | ----- | ----- | ------------- |
| ReUI components | ${components.length} | yes | API docs in both bases, source, category guide |
| Examples (\`c-*\`) | ${exampleRecords.length} | yes (MIT) | guide, source in both bases, search index |
| Blocks | ${blockRecords.length} | Pro | name, description, guidance, install command - no source |
| Icons | ${iconCatalog.total} | Ultimate | name and category only - no artwork |
| Templates | ${templates.length} | Ultimate | name, description, FAQ - no source |

## Components (${components.length})

"Examples" counts the \`c-*\` examples filed under the component's own category; "Used in" counts every example built on it.

| Component | Examples | Used in | API docs | Source | What it is |
| --------- | -------- | ------- | -------- | ------ | ---------- |
${components.map((c) => `| \`${c.name}\` | ${c.examples} | ${c.usedIn} | ${c.api.base ? (c.api.radix ? "base + radix" : "base") : "-"} | ${c.source["base-nova"] ? "yes" : "no"} | ${cell(c.summary)} |`).join("\n")}

The first-try contract of each one (required props, shape, the one gotcha) is in [../rules/components.md](../rules/components.md); the full reference is the file under \`references/api/\`, best read through \`node scripts/reui.mjs api <component>\`.

## Example categories (${categoryRecords.length})

| Category | Examples | Category | Examples |
| -------- | -------- | -------- | -------- |
${half(categoriesSorted, (c, other) => `| [${c.category}](${linked(c.twin)}) | ${c.exampleCount} | ${other ? `[${other.category}](${linked(other.twin)})` : ""} | ${other?.exampleCount ?? ""} |`)}

## Block groups (${blockRecords.length} blocks in ${blockCategoryRecords.length} categories)

| Group | Categories | Blocks |
| ------ | ---------- | ------ |
${groupRows.map(([group, count]) => `| ${group} | ${count} | ${blockRecords.filter((b) => b.group === group).length} |`).join("\n")}

| Category | Blocks | Category | Blocks |
| -------- | ------ | -------- | ------ |
${half(blockCategoriesSorted, (c, other) => `| [${c.path}](${linked(c.twin)}) | ${c.blockCount} | ${other ? `[${other.path}](${linked(other.twin)})` : ""} | ${other?.blockCount ?? ""} |`)}

## Icon categories (${iconCatalog.categories.length} categories, ${iconCatalog.total} icons)

${iconCatalog.categories.map((c) => `- **${c.category}** (${c.count})`).join("\n")}

Icons come in 4 styles (outline, solid, duotone, filled); some also have a hover-animated variant. \`node scripts/reui.mjs search "<concept>" --type icon\` finds names.

## Templates (${templates.length})

| Template | Category | Stack | What it is |
| -------- | -------- | ----- | ---------- |
${templates.map((t) => `| [${t.name}](${t.url}) | ${t.category ?? "-"} | ${cell(t.keywords.join(", "))} | ${cell(t.description)} |`).join("\n")}
`
  );

  write(
    path.join(skillDir, "references", "provenance.md"),
    `# Provenance, licensing and refresh

Built ${date} from reui.io. Everything in this folder is in one of two groups.

## Bundled in full: what ReUI publishes for free

| What | Source | Terms | Count |
| ---- | ------ | ----- | ----- |
| Design rules (\`rules/\`) | the official ReUI agent skill, \`https://mcp.reui.io/api/skills/download\`, version \`${bundleVersion}\` | ReUI publishes it as free for every agent | ${ruleFiles.length} files |
| Component API docs | \`https://reui.io/docs/components/{base,radix}/<name>.md\` | public documentation | ${apiIndex.length} components |
| Examples: guide + source | \`https://reui.io/components/<category>/<name>.md\` and \`https://reui.io/r/styles/<style>/<name>.json\` | each page states "free and open source (MIT)" | ${exampleRecords.length} examples |
| Component source | the same registry: \`@reui/<component>\` and the shared files examples depend on | public: the registry docs say these stay publicly accessible so free installs keep working | ${registryRecords.filter((r) => r.kind === "component").length} items |
| Docs and agent guides | \`https://reui.io/docs/<page>.md\` | public documentation | ${docsPresent.length + agentsPresent.length} pages |
| MCP tools, prompts, checklist, samples | \`https://mcp.reui.io\`, read with a free ReUI account | free with an account | ${tools.length} tools |

ReUI is the work of the ReUI team (https://reui.io); their license terms are at https://reui.io/legal/license. Keep that attribution when you pass this folder on.

## Catalogued by name only: what ReUI sells

Blocks (${blockRecords.length}), Motion Icons (${iconCatalog.total}) and templates (${templates.length}) are paid products. This skill keeps what their public pages say about them - name, description, "best for", agent notes, install command - because that is enough to choose one and to tell a user what a license would unlock. It keeps no source, no SVG and no template code. Installing them needs \`REUI_LICENSE_KEY\`: Pro for blocks, Ultimate for icons and templates (https://reui.io/pricing).

## Refresh

\`\`\`bash
node scripts/sync/sync.mjs            # read the site again, download what is missing, rebuild data/ and references/
node scripts/reui.mjs stats           # what is bundled now
node scripts/sync/validate.mjs .      # check a built folder: counts, no premium files, links, every command
\`\`\`

The sync needs no token. It reads the site's index pages for the list of categories, so items ReUI adds later are picked up. The registry route answers \`429\` when it is hit too fast, so the sync fetches registry items one at a time with a pause; leave that pacing in place. That makes a first full download slow (the better part of an hour). To keep the downloads for later runs, point \`REUI_SYNC_WORK\` at a folder of your own: pages are read again on every run, and registry items already in that folder are reused unless you pass \`--force\`.

The MCP snapshot in \`data/mcp/\` (tool schemas, prompts, checklists and three sample answers) is the one part the sync leaves alone. Reading it again needs a ReUI account: with \`MCP_TOKEN_REUI\` set, run \`node --env-file=.env scripts/mcp.mjs snapshot --force\`, then the sync again to rebuild \`references/mcp.md\` from it. Each such run costs a handful of requests against the account's daily allowance.
`
  );

  write(
    path.join(skillDir, "references", "api", "README.md"),
    `# Component API docs

Verbatim ReUI API documentation: one file per component per base. They run large (the biggest past 200 KB), so read them through \`node scripts/reui.mjs api <component>\`, which prints the outline first and one section at a time on request.

| Component | Base UI | Radix UI | Size | Radix differs | Headings |
| --------- | ------- | -------- | ---- | ------------- | -------- |
${apiIndex.map((a) => `| \`${a.name}\` | [base](base/${path.basename(a.base)}) | ${a.radix ? `[radix](radix/${path.basename(a.radix)})` : "-"} | ${(a.chars / 1024).toFixed(0)} KB | ${a.radixDiffers ? "yes" : a.radixDiffers === false ? "no" : "n/a"} | ${a.headings.length} |`).join("\n")}
`
  );

  const size = (dir) => walk(path.join(skillDir, dir)).reduce((sum, file) => sum + fs.statSync(path.join(skillDir, dir, file)).size, 0);
  const summary = {
    built: date,
    officialSkillVersion: bundleVersion,
    counts: {
      components: components.length,
      examples: exampleRecords.length,
      exampleCategories: categoryRecords.length,
      blocks: blockRecords.length,
      blockCategories: blockCategoryRecords.length,
      icons: iconCatalog.total,
      iconCategories: iconCatalog.categories.length,
      templates: templates.length,
      registryItems: registryRecords.length,
      apiDocs: apiIndex.length,
      mcpTools: tools.length,
    },
    missing: {
      exampleGuides: exampleRecords.filter((e) => !e.twin).length,
      exampleSource: exampleRecords.filter((e) => !e.source["base-nova"] || !e.source["radix-nova"]).length,
      blockGuides: blockRecords.filter((b) => !b.twin).length,
    },
  };
  writeJson(path.join(skillDir, "data", "build.json"), summary);
  return {
    ...summary,
    registryPerStyle: Object.fromEntries(STYLES.map((style) => [style, registryRecords.filter((r) => r[style]).length])),
    identicalInBothBases: registryRecords.filter((r) => r["base-nova"]?.sameAs).length,
    sizeMb: { references: size("references") / 1048576, data: size("data") / 1048576 },
    skillDir,
  };
}

// ---- CLI ---------------------------------------------------------------------
const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const [workDir, skillDir, ...argv] = process.argv.slice(2);
  if (!workDir || !skillDir) {
    console.error("usage: node build.mjs <work-dir> <skill-dir> [--mcp-dir <dir>]");
    process.exit(1);
  }
  const i = argv.indexOf("--mcp-dir");
  const result = build({ workDir, skillDir, mcpDir: i === -1 ? undefined : argv[i + 1] });
  console.log(`built ${result.skillDir} on ${result.built} (official skill ${result.officialSkillVersion})`);
  console.log(`  ${Object.entries(result.counts).map(([k, v]) => `${k} ${v}`).join(" | ")}`);
  console.log(`  registry per style: ${Object.entries(result.registryPerStyle).map(([k, v]) => `${k} ${v}`).join(", ")} | identical in both bases: ${result.identicalInBothBases}`);
  console.log(`  missing: ${Object.entries(result.missing).map(([k, v]) => `${k} ${v}`).join(", ") || "none"}`);
  console.log(`  size: references ${result.sizeMb.references.toFixed(1)} MB, data ${result.sizeMb.data.toFixed(1)} MB`);
}
