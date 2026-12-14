# ReUI MCP server: reference

Endpoint `https://mcp.reui.io` over Streamable HTTP. Every request carries a credential: OAuth after a browser sign-in, or a personal token (`reui_pat_...`) / license key as `Authorization: Bearer`. What the tools return follows the plan of that credential. The tool list below is a snapshot of the server taken on 2026-12-12.

- The official guide to using the tools well: [../rules/tools.md](../rules/tools.md) (result shapes, token rules, error playbook, fallbacks).
- Setup for one agent: [agents/](agents/) (16 guides).
- Server docs verbatim: [docs/mcp.md](docs/mcp.md); the agent-skill overview: [docs/agent-skills.md](docs/agent-skills.md).

## Server options (set once, on the server URL or as a header)

- `?style=<components.json style>` or header `X-Reui-Style: base-nova` - resolve docs and preview links to your base (`base-*` -> Base UI, `radix-*` -> Radix UI). The default is `base`.
- `?free=1` (or `?tier=free`) or header `X-Reui-Free-Only: true` - never surface a paid block or icon; `compose_page` then composes from free examples only. Per call, pass `free: true` to `search`.

## The 19 tools

### `search`

Start here for any ReUI or shadcn UI request. ReUI workflow: search -> get_component to read the real API before writing props -> get_install_command and install with the shadcn CLI -> adapt by REUSE (wire real data and theme; never hand-roll or restyle what ReUI already provides) -> validate_usage. Find the best ReUI items for a natural-language query across four types: components (the 27 ReUI building blocks with real APIs, e.g. data-grid, kanban), examples (free c-* single-pattern use-cases), blocks (premium full-page sections), and icons (premium, 4 styles each; only some have a hover-animated variant, flagged `animated`). Returns a ranked list; each result carries its install command, a docsUrl pointing at that item's own page, a LIVE previewUrl (a hosted preview page), a thumbnail image URL for blocks, examples and icons, componentsUsed, dependencies, free flag (premium items say requiredPlan), a relative score (0-100 vs the top hit), and termCoverage (0-1 share of the query matched). SHOW the user the thumbnail as a markdown image linked to previewUrl so they SEE the item before installing - this is especially valuable for free components and c-* examples, which they can preview and use immediately. A top-level componentDigests map carries a compact API contract per referenced component. Pass structured hints (type/component/category/free) when you can infer them; a hint the server could not use comes back under ignoredHints instead of being silently dropped.

  - `query` (required): What the user wants, e.g. 'data-grid for audit logs'
  - `type`: _one of block | component | example | icon_
  - `component`: A ReUI component to bias toward, e.g. 'data-grid'
  - `category`: Restrict to a category slug
  - `features`
  - `free`
  - `surface`: _one of frame | card_ Lock results to ONE design-system surface so blocks stay visually consistent. 'frame' = ReUI Frame blocks, 'card' = shadcn Card blocks; surface-neutral blocks (heroes, shells, auth) are kept in both, and internally-mixed blocks are excluded. Pick one surface per project and pass it on every search.
  - `limit`: _min 1, max 25_

### `get_block`

Fetch full metadata for one block by name: title, description, category, componentsUsed, dependencies, install command, docsUrl (that item's own page), previewUrl, and a `thumbnail` image URL (plus `thumbnailDark` when the item renders differently in dark mode). When the block carries guidance it also returns bestFor (what sets it apart from its siblings), agentNotes (what to change before shipping it, with real identifiers in backticks) and whenNotToUse, each entry naming the item to use instead with the type to fetch it by, plus categoryGuidance (its block category's key agentNotes line). Read whenNotToUse before installing.

  - `name` (required): The block name, e.g. 'data-grid-base-1', 'settings-2'

### `get_example`

Fetch full metadata for one example by name: title, description, category, componentsUsed, dependencies, install command, docsUrl (that item's own page), previewUrl, and a `thumbnail` image URL (plus `thumbnailDark` when the item renders differently in dark mode). When the example carries guidance it also returns bestFor (what sets it apart from its siblings), agentNotes (what to change before shipping it, with real identifiers in backticks) and whenNotToUse, each entry naming the item to use instead with the type to fetch it by; its component's own guidance comes from get_component(category). Read whenNotToUse before installing.

  - `name` (required): The example name, e.g. 'c-data-grid-1', 'c-kanban-1'

### `get_icon`

Fetch full metadata for one icon by name: title, description, category, componentsUsed, dependencies, install command, docsUrl (that item's own page), previewUrl, and a `thumbnail` image URL (plus `thumbnailDark` when the item renders differently in dark mode). An icon's thumbnail shows its 4 styles side by side; it also returns categoryLabel, keywords (what else it is called), useCases and formerly (old names). It also returns label (the accessible name for an icon-only button), whenToUse, and whenNotToUse, where each entry names the icon to use instead; call get_icon on it. installAnimated appears only when the icon has a real hover animation. An old icon name still answers, with the current icon and renamedFrom.

  - `name` (required): The icon name, e.g. 'arrow-right', 'check'

### `list_block_groups`

List the top-level block groups (application, ecommerce, marketing, ...) with block counts.

_No arguments._

### `list_block_categories`

List the block categories with item counts. Narrow a search to one with search (type "block", category "<slug>").

_No arguments._

### `list_example_categories`

List the example categories with item counts. Narrow a search to one with search (type "example", category "<slug>").

_No arguments._

### `list_icon_categories`

List the icon categories with item counts. Narrow a search to one with search (type "icon", category "<slug>").

_No arguments._

### `list_components`

List the 27 ReUI components (data-grid, kanban, filters, cascader, date-selector, ...) - the free building blocks that examples and blocks compose from. Each carries a previewUrl (its live component page) - SHARE it so the user can SEE the component. Call get_component(name) for one component's inline API, and get_examples(name) for its worked examples.

_No arguments._

### `get_component`

Fetch one or MORE ReUI components by name with their INLINE API (props + usage, as markdown) so you can wire them WITHOUT a web fetch, plus a 1-line digest of the required props, install command, dependencies, previewUrl (its live component page), and docsUrl (the component's API documentation page - SHARE it with the user when working with the component's API, so they have the full reference). Pass a single name (e.g. 'data-grid') or an ARRAY of names to read several APIs in ONE call - prefer the array to avoid round-trips. A very large API is trimmed on heading boundaries to fit your context and everything dropped is listed in sectionsOmitted; ask for exactly what you need with `sections` (e.g. sections: ['DataGridPagination']) or raise `maxChars`. After reading the API, call get_examples(name) to copy a worked example's exact composition. A shadcn/ui component ReUI has examples for (e.g. 'select', 'hover-card') answers kind 'shadcn' with api null, never an invented one: its shadcn install command, where its API really lives (externalDocsUrl) and ReUI's examples built on it. file-upload answers kind 'reui-hook' with the documented API of the hook it ships as.

  - `name` (required): A component name, or an array of names.
  - `sections`: Heading names from the API to return instead of the whole capsule, case-insensitive (e.g. ['DataGridPagination']). A parent heading brings its sub-sections with it. Returned whole unless you also set maxChars.
  - `maxChars`: _min 4000, max 200000_ Per-component character cap for the API markdown. Default 30000; trimming happens on heading boundaries, never mid table.

### `get_examples`

List the free example use-cases (c-*) for a ReUI component (e.g. 'kanban') or a shadcn component category (e.g. 'select'), so you can install one and copy its exact composition. Examples of the component come first, then examples that use it. Returns each example's install command, registryDependencies, preview page and `thumbnail` image, and `bestFor` (what sets it apart from its siblings) when it carries guidance: pick by bestFor, then get_example for its agentNotes. The fastest correct path to real-world usage - examples are free.

  - `component` (required): A ReUI component (e.g. 'kanban') or a shadcn component category (e.g. 'select'). list_example_categories lists every category.
  - `limit`: _min 1, max 25_
  - `offset`: _min 0, max 1000_ Where the page starts, for a list longer than one page: pass the offset the previous page's `next` names.

### `search_icons`

Resolve MANY icon needs in ONE call: pass an array of concepts ('save', 'user settings', 'shopping cart') and get the best-matching ReUI Motion Icons per concept, each with its install command, a `thumbnail` image of its 4 styles AND a previewUrl (the icon's own page) - SHOW the thumbnail or SHARE the previewUrl so the user can SEE the icon before installing. Only some icons have a real hover animation: set animated:true to return only those (a concept with none comes back empty, and `animatedNote` says so). Pass `style` (outline | solid | duotone | filled) to pin every install command to the project's ONE icon style - icons should all share one style for a consistent UI. An old icon name as a concept ('save-2') answers with the icon it became (renamedFrom); an old name that is also an ordinary word icons are named for ('watch') keeps the normal ranking, and `oldNameNotes` says which icon the old name installs. Motion Icons need Ultimate for discovery as well as install: below Ultimate this call returns locked: true and no icons, so check the plan before promising icons. A hit carries notFor (whenNotToUse entries: a situation, and the icon to use instead) only when an icon it routes a situation to is in the same list.

  - `concepts` (required): Icon needs, e.g. ['save', 'delete', 'user profile']
  - `style`: _one of outline | solid | duotone | filled_ Pin all install commands to one icon style for project-wide consistency.
  - `animated`
  - `limitPerConcept`: _min 1, max 5_

### `compose_page`

Given a page intent (e.g. 'SaaS analytics dashboard', 'checkout flow'), return an ordered plan of page sections, each filled with the best-matching premium ReUI blocks (top pick + alternates). Use this BEFORE building any full page. Pass `surface` ('frame' or 'card') to lock the WHOLE page to one design-system surface so the blocks are visually consistent (prefer 1 container family per screen). Sections without real inventory are listed honestly in unavailableSections - never invent a block.

  - `intent` (required): The page to build, e.g. 'project management dashboard'
  - `surface`: _one of frame | card_ Lock every section to one surface: 'frame' (ReUI Frame) or 'card' (shadcn Card). Strongly recommended for a consistent page.
  - `sections`: _min 1, max 10_

### `validate_usage`

Deterministically check your PLANNED code against the indexed ReUI docs BEFORE writing it: pass component names + the props you intend to use, and/or registry item names you intend to install. Returns which names exist (with did-you-mean suggestions) and which props are documented in each component's API. A prop reported notDocumented is a strong signal you are about to invent an API - read get_component first, and a prop that carries a `reason` is one the docs say outright does not exist. Names beyond the ReUI components resolve the same way get_component resolves them: file-upload is checked against the hook's documented API, and a shadcn/ui component exists with kind 'shadcn' and apiDocumented false, its props left unchecked because ReUI documents no API for it.

  - `components`
  - `items`

### `get_install_command`

Return the exact shadcn CLI command to install a ReUI item for the project's package manager - AFTER validating the item exists. If the name is wrong, returns did-you-mean suggestions instead of a fabricated command. A shadcn/ui component ReUI has examples for (e.g. 'button') returns its shadcn registry install with kind 'shadcn'. Free items install with no license; premium items need REUI_LICENSE_KEY in .env.local (blocks: Pro or Ultimate; icons: Ultimate).

  - `item` (required): The item name, e.g. 'data-grid', 'c-kanban-1', 'settings-2'
  - `packageManager`: _one of npm | pnpm | yarn | bun_

### `get_project_context`

Returns the components.json registry config and the license-key setup so `shadcn add @reui/...` works. Free items (the 27 components and all c-* examples) need NO license. Premium installs read REUI_LICENSE_KEY from .env.local: blocks need Pro or Ultimate, icons need Ultimate. Templates are not registry items: they download from their reui.io page.

_No arguments._

### `get_agent_skill`

Read the free ReUI Agent Skill. With no topic: the core workflow, the topic index, the latest skill version and the one-command installer. With topic (color, motion, layout, components, tools, ...): that one reference in full. Agents without a local ReUI skill: read color, motion and layout before styling UI and components before writing props. Public copies: https://mcp.reui.io/skill/reui/<file>. No license needed.

  - `topic`: One reference to read in full: compose, workflow, adapting, components, color, theming, motion, layout, icons, quality, anti-patterns, registry, cli, tools. Omit for the core workflow and the topic index.

### `get_audit_checklist`

Return the ReUI-specific checks to run after installing and adapting an item, so the result is production-quality and reuse-first (no AI slop). Optionally focus on one component.

  - `component`: Focus on one component, e.g. 'data-grid'

### `get_thumbnail`

Fetch the hosted preview IMAGE of a block, example or icon as image content, so YOU can see it before installing. Call this only when the choice is genuinely VISUAL and the ranking has not already made it: 2 or more candidates within about 15 score points, or compose_page alternates you are weighing. When the top hit leads by a wide margin, or its `missedTerms` already rule the others out, skip this and save the tokens - an image costs roughly 10 times a result row. Pass up to 4 names in ONE call to compare side by side and pick by looking instead of by score. Each image is followed by a text block naming the item and its previewUrl and docsUrl. To let the USER see an item, share the `thumbnail` and `previewUrl` already on that item's result instead; this tool is for your own eyes. An icon's image shows its 4 styles side by side (640x200), so you can check the drawing matches what you need before installing it; an old icon name answers with the icon it became. Components have no preview image and come back as text. Free, no license needed.

  - `name` (required): A block, example or icon name, or an array of up to 4 to compare.
  - `theme`: _one of light | dark_ Which capture to fetch. Default light; an item that renders identically in both themes always serves light.

## Commands (MCP prompts)

In Claude Code these run as `/mcp__reui__<name>`; other agents expose MCP prompts under their own names or not at all. Each is the server's own prompt text, captured verbatim; with this skill installed the same loop is in [../SKILL.md](../SKILL.md), so the prompts matter when you drive the MCP for a user.

### /build

```text
Build with ReUI: (ask the user what to build).
1. Prefer 1 container family per screen. With a KPI row and a table, use FramePanels for both, or Cards for the KPIs and a Frame for the table; never a Card inside a Frame or a Frame inside a Card. For blocks, pick ReUI `frame` or shadcn `card` once (call `get_project_context` for the rule) and pass `surface` to `compose_page` and EVERY `search`. Likewise pick ONE icon style and pass `style` to `search_icons`.
2. Plan: for a full page/section call `compose_page("<intent>", surface)` FIRST (it returns ordered sections + the best block each, and `unavailableSections` to compose from components); otherwise `search` with hints (type/component/surface). If several results score closely, show the top options rather than guessing.
3. Detect the project's base UI library from `components.json` -> `style`: the part before the first `-` is the base (`base-nova` -> Base UI, `radix-nova` -> Radix UI). Write and adapt APIs for THAT base (Base UI `render` vs Radix `asChild`, Select `items`, etc.). The installed files and `c-*` examples are already base-correct - read them and reuse their wiring instead of guessing props.
4. Install picks non-interactively: `npx shadcn@latest add @reui/<name> --yes` (premium needs `REUI_LICENSE_KEY`). ReUI items install as `@reui/<name>`, with `<name>` exactly as a ReUI tool returned it. The shadcn/ui components ReUI builds on (`button`, `dialog`, `select`, ...) are not ReUI items: install them by bare name (`npx shadcn@latest add button --yes`); a bare name in an item's `registryDependencies` is a shadcn/ui item. `badge` and `alert` exist in both registries (`@reui/badge` is ReUI's, bare `badge` is shadcn's). Templates are downloads from their page on reui.io, not `shadcn add` items.
5. Read the real API: `get_component([...componentsUsed])` in one batched call, then `get_examples(name)` - install the closest `c-*` example and copy its exact wiring.
6. Reuse-first: keep the shipped structure and styling, change only data/copy/props, map typed data instead of duplicating JSX, swap demo icons to the project's icon library, and align to semantic tokens (semantic tokens for meaning; raw palette only for categorical identity, paired for dark). Never write a prop, variant, or `@reui/...` name you didn't read in an inline `api`, an installed example, or a `search` result - run `validate_usage` to check first.
7. Write the 7-line UI plan from the ReUI skill (get_agent_skill topic compose) before any code, then follow it. Cover empty, loading (Skeleton in the real layout) and error states. Make it exceptional, not generic: pick an emotional register (calm/operational/premium/editorial/dense), give one clear focal point per card or panel, use deliberate spacing rhythm and density, be mobile-first responsive (`min-w-0` + `truncate`, reflow not just shrink), leave installed component motion alone and keep your own to transform and opacity with a reduced-motion fallback, and use believable typed data with every control activated. Avoid AI tells (equal-weight card walls, empty gradients, ornamental icons, stats with no job).
8. Before calling it done, run `get_audit_checklist` and pass every gate: security (no `dangerouslySetInnerHTML`, `rel=noopener` on external links), accessibility (labelled icon-only controls, keyboard + visible focus, `role=status` for async messages), and scroll mechanics (`min-h-0` parent chain). Then typecheck + lint.
```

### /add

```text
Add a ReUI item: (ask the user what to add).
1. Find it: `search("<item>")` with a `type` hint, or `get_install_command(name)` if you already know the exact name. Confirm the pick with `get_component`/`get_example`.
2. Show the user the pick's `previewUrl` (a live preview) so they can confirm it is what they want before installing - free components and examples especially.
3. Detect the project's base UI library from `components.json` -> `style`: the part before the first `-` is the base (`base-nova` -> Base UI, `radix-nova` -> Radix UI). Write and adapt APIs for THAT base (Base UI `render` vs Radix `asChild`, Select `items`, etc.). The installed files and `c-*` examples are already base-correct - read them and reuse their wiring instead of guessing props.
4. Install: run the result's `install` command, `npx shadcn@latest add @reui/<name> --yes` (premium needs `REUI_LICENSE_KEY`). ReUI items install as `@reui/<name>`, with `<name>` exactly as a ReUI tool returned it. The shadcn/ui components ReUI builds on (`button`, `dialog`, `select`, ...) are not ReUI items: install them by bare name (`npx shadcn@latest add button --yes`); a bare name in an item's `registryDependencies` is a shadcn/ui item. `badge` and `alert` exist in both registries (`@reui/badge` is ReUI's, bare `badge` is shadcn's). Templates are downloads from their page on reui.io, not `shadcn add` items.
5. Wire it in with real typed data and the project's icons/tokens. Reuse-first: keep the shipped structure and styling, change only data/copy/props, map typed data instead of duplicating JSX, swap demo icons to the project's icon library, and align to semantic tokens (semantic tokens for meaning; raw palette only for categorical identity, paired for dark). Never write a prop, variant, or `@reui/...` name you didn't read in an inline `api`, an installed example, or a `search` result - run `validate_usage` to check first.
6. Before calling it done, run `get_audit_checklist` and pass every gate: security (no `dangerouslySetInnerHTML`, `rel=noopener` on external links), accessibility (labelled icon-only controls, keyboard + visible focus, `role=status` for async messages), and scroll mechanics (`min-h-0` parent chain). Then typecheck + lint.
```

### /fix

```text
Fix ReUI usage.
1. Detect the project's base UI library from `components.json` -> `style`: the part before the first `-` is the base (`base-nova` -> Base UI, `radix-nova` -> Radix UI). Write and adapt APIs for THAT base (Base UI `render` vs Radix `asChild`, Select `items`, etc.). The installed files and `c-*` examples are already base-correct - read them and reuse their wiring instead of guessing props. A very common bug is using the wrong base's API (e.g. `asChild` in a Base UI project).
2. Read the real API with `get_component(name)` and run `validate_usage` on the components + props in the code - it returns documented / notDocumented verdicts and did-you-mean suggestions. Replace anything notDocumented; don't push on invented props.
3. Check icon imports match the project's icon library, semantic tokens are used (no raw palette for states), and scroll containers use a real `min-h-0` parent chain.
4. Cover the states the UI is missing (empty / loading / error) and any responsive breakage.
5. Before calling it done, run `get_audit_checklist` and pass every gate: security (no `dangerouslySetInnerHTML`, `rel=noopener` on external links), accessibility (labelled icon-only controls, keyboard + visible focus, `role=status` for async messages), and scroll mechanics (`min-h-0` parent chain). Then typecheck + lint.
```

### /improve

```text
Improve & polish ReUI UI.
1. Detect the project's base UI library from `components.json` -> `style`: the part before the first `-` is the base (`base-nova` -> Base UI, `radix-nova` -> Radix UI). Write and adapt APIs for THAT base (Base UI `render` vs Radix `asChild`, Select `items`, etc.). The installed files and `c-*` examples are already base-correct - read them and reuse their wiring instead of guessing props.
2. Refine (don't redesign): sharpen the hierarchy to one clear focal point, fix spacing rhythm and density, replace raw palette used for states with semantic tokens, and remove motion that overrides installed components (on Ultimate, a Motion Icon on the primary action is the one hover cue). If it reads generic, that's an adaptation problem - reuse the shipped design harder, don't restyle it into something new.
3. Extend: cover empty / loading (skeleton) / error states, make it mobile-first responsive, and pull richer patterns from `get_examples` (or `search` a block whose design already fits) instead of hand-rolling.
4. Write the 7-line UI plan from the ReUI skill (get_agent_skill topic compose) before any code, then follow it. Cover empty, loading (Skeleton in the real layout) and error states. Make it exceptional, not generic: pick an emotional register (calm/operational/premium/editorial/dense), give one clear focal point per card or panel, use deliberate spacing rhythm and density, be mobile-first responsive (`min-w-0` + `truncate`, reflow not just shrink), leave installed component motion alone and keep your own to transform and opacity with a reduced-motion fallback, and use believable typed data with every control activated. Avoid AI tells (equal-weight card walls, empty gradients, ornamental icons, stats with no job).
5. Before calling it done, run `get_audit_checklist` and pass every gate: security (no `dangerouslySetInnerHTML`, `rel=noopener` on external links), accessibility (labelled icon-only controls, keyboard + visible focus, `role=status` for async messages), and scroll mechanics (`min-h-0` parent chain). Then typecheck + lint.
```

## Audit checklist (`get_audit_checklist`)

# ReUI post-install checklist

Reuse-first: adapt the installed ReUI code; never redesign or hand-roll what ReUI already provides.

- [ ] Read the added files; keep the composition intact (do not edit installed component files, hooks, or shared theme).
- [ ] Preserved the design: changed data/copy/props, NOT the block's structure or styling. Reused the block's own elements and c-* examples. Over-customizing turns a premium block generic.
- [ ] No invented APIs or names: every prop, variant, import, and @reui name came from get_component's inline api, an installed example, or a search result. Run validate_usage when unsure.
- [ ] Replace ALL demo data with the user's real data via typed structures; map over arrays, do not duplicate JSX.
- [ ] data-grid: build a TanStack v9 `useTable({ features: dataGridFeatures, ... })` instance and pass `<DataGrid table={table} recordCount={...}>`; never `<DataGrid data=... columns=... />`.
- [ ] Fix icon imports to the project's icon library; do not hand-compose icon mappings.
- [ ] Color: semantic tokens for state, surface and text; raw palette only for categorical identity, always with its dark: pair; no text-success or text-warning as body text in light mode.
- [ ] Motion: nothing added to installed components' duration, animate or transition classes; your own motion is transform and opacity with a motion-reduce fallback.
- [ ] Believable content: realistic labels, counts, timestamps, statuses. No decorative buttons, fake tabs, equal-weight card walls, or generic SaaS filler.
- [ ] Accessibility: real anchors, `aria-label` on icon/numeric buttons, `aria-hidden` on decorative icons, `type="button"` on non-submit buttons.
- [ ] Security: no `dangerouslySetInnerHTML`; external links use `rel="noopener noreferrer"`; no real PII or secrets.
- [ ] Scroll regions: parent-owned height via `min-h-0` + a flex chain; never guess `max-h`.
- [ ] Typecheck + lint; adapt naming, layout, and responsiveness to the app.

## Captured result samples

Real answers from a free account, saved verbatim so you know the shape before you call:

- `compose_page` -> `references/mcp-samples/sample-compose_page.json`
- `get_block-locked` -> `references/mcp-samples/sample-get_block-locked.json`
- `validate_usage` -> `references/mcp-samples/sample-validate_usage.json`

- `compose_page` on a free plan answers `mode: "free"`: every section is filled with a free `c-*` example plus alternates, and `premiumAlternative` previews the blocks a Pro license would use.
- `get_block` for a premium block returns full metadata (no source) with `requiredPlan` and an `unlock` object.
- `validate_usage` marks a prop `documented: false` and adds a `reason` when the docs say outright that it is not a prop of that component.
