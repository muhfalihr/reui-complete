---
name: reui-complete
description: "Complete, offline ReUI knowledge base: the design rules, the full API of every ReUI component (Base UI and Radix UI builds), every free c-* example with its source, and a searchable catalog of Pro blocks, Motion Icons and templates. Use for any UI work in a project with @reui in components.json or a components/reui folder, and in any shadcn project that needs data grids, kanban boards, filters, calendars, gantt, steppers, timelines, trees, file uploads or whole pages: building, restyling or fixing pages, forms and tables; color, theme tokens and dark mode; spacing, layout, motion; installing ReUI items. Also use whenever the user mentions ReUI, reui.io, its registry or its MCP server, even without saying 'component'."
---

# ReUI

ReUI is an existing design system on shadcn/ui. Keep its look. Generic frontend advice (vary fonts or themes, gradients, page-load or staggered reveals, "2-3 intentional motions", Framer Motion) does not apply here.
It ships free components, free `c-*` examples, Pro blocks and Ultimate Motion Icons through the shadcn CLI; the ReUI MCP finds them and serves their APIs.

This skill is unofficial. It bundles the official ReUI agent skill (its design rules, kept word for word in `rules/`) and a local copy of everything ReUI publishes for free. The loop below therefore works with no MCP connection and no web access, and falls back to the MCP only for what is live.

| You need | Run or open | Covers |
| -------- | ----------- | ------ |
| The right item for a request | `node scripts/reui.mjs search "<intent>"` | every component, example, block, icon and template ReUI lists (counts in `references/catalog.md`) |
| One item's guidance and source | `node scripts/reui.mjs show <name> [--source]` | best for, agent notes, when not to use, install command, and the full source of free items |
| A component's real API | `node scripts/reui.mjs api <component> [--base radix] [--section "<heading>"]` | `references/api/`: the complete docs, in both bases |
| Its props at a glance, or "is this prop real?" | `node scripts/reui.mjs props <component>`, `node scripts/reui.mjs check <component> <prop>...` | every documented prop per part; `documented`, `mentioned` or `notDocumented` for each name you ask about |
| What an install pulls in | `node scripts/reui.mjs deps <name>` | npm packages, shadcn/ui items, ReUI items |
| Everything in one category | `references/categories/<slug>.md`, `references/blocks/<group>/<slug>.md` | when to use, when not to, agent notes, every item with its "best for" |
| Which component owns a job, and what to use instead | `references/component-map.md` | per component: use it for, reach for something else when, examples, API parts |
| The whole catalog at a glance | `references/catalog.md`, `node scripts/reui.mjs list --type category` | counts per category, every component and template |
| The MCP server | `references/mcp.md`, `references/agents/<agent>.md` | each tool with its arguments, the prompts, the audit checklist, setup per agent |
| Setup, registry, license, theming | `references/docs/` | get started, registry, license setup, styling tokens, RTL, changelog |

What is bundled, and when it was built, is in `references/catalog.md` and in the output of `node scripts/reui.mjs stats`.

Every command in this skill runs from the skill's own folder (the one holding this file), so `scripts/` and `references/` resolve. Working from elsewhere, give the path in full: `node <skill folder>/scripts/reui.mjs search "<intent>"`.

Blocks, icons and templates are paid. The catalog holds their names, descriptions and guidance because that helps pick and recommend them, but it holds no code: installing them needs `REUI_LICENSE_KEY` (Pro for blocks, Ultimate for icons and templates). Recommend one, show its preview, say which plan unlocks it, and then keep building with what the user's plan covers. Do not promise premium code you cannot install, and do not go looking for ways around the license.

## Order of authority

1. The installed style (`components.json` `style`, baked into `components/ui` and `components/reui`): it owns radius, height, padding, shadow and overlay motion.
2. The installed component's variants and props (`size`, `variant`, `spacing`).
3. These rules and the topic files.
4. Other design skills, then your taste: where they disagree with 1 to 3, ReUI wins. Never redefine `--ease-out` or any Tailwind built-in.

## Before you write UI code, write this plan in your reply

1. Surface: operational, marketing or flow.
2. Archetype: 1 from [rules/compose.md](rules/compose.md).
3. Container family: Frame-led, Card-led, or Cards for the KPIs and a Frame for the table.
4. Density: dense (`size="sm"` on controls that take it) or default.
5. Regions: top to bottom, each with the item that fills it.
6. States: empty, loading and error for each data region.
7. Motion: none, or the 1 entrance.

Then build exactly that plan; if you deviate, say where.

## The loop

1. **Find.** For a full page, split it into regions with the archetypes in [rules/compose.md](rules/compose.md), then find the item for each region: `node scripts/reui.mjs search "<what the region does>" --type example` (add `--category`, `--component` or `--limit`). `--type block` shows the premium block built for that job, worth recommending even on a free plan. With the ReUI MCP connected, `compose_page(intent)` does the split for you (on a free plan it fills each section from `c-*` examples).
2. **Install.** `npx shadcn@latest add @reui/<name> --yes`, with `<name>` exactly as the search printed it (shadcn/ui parts install by bare name: `npx shadcn@latest add button --yes`). The project needs the `@reui` registry in `components.json` first: `{ "registries": { "@reui": "https://reui.io/r/{style}/{name}.json" } }` ([rules/cli.md](rules/cli.md)).
3. **Read the API on your base.** `components.json` style `base-nova` is Base UI, `radix-nova` is Radix. Run `node scripts/reui.mjs api <component>` for each component the item uses; it prints the outline, then the section you name. Then read a worked composition: `node scripts/reui.mjs show <c-* example> --source`. Over the MCP that is one `get_component([...])` call plus `get_examples`.
4. **Adapt.** Change data, copy and props; keep the structure and classes ([rules/adapting.md](rules/adapting.md)). `node scripts/reui.mjs deps <name>` lists the npm packages and shadcn/ui items the item assumes.
5. **Check**, after every UI edit, follow-ups included: every name you did not read in an API doc or an installed file, the self-checks C1 to C4 in [rules/quality.md](rules/quality.md), [rules/anti-patterns.md](rules/anti-patterns.md), the audit checklist in [references/mcp.md](references/mcp.md), typecheck, lint. Hand back in the 5 lines quality.md gives.

Show every item's preview URL whenever you list, recommend or install it.

No network for the install step? Free items are bundled: `node scripts/reui.mjs source <name> [--style radix-nova]` prints each file above its target path, so you can write them out by hand. You then also install the npm packages that `deps` lists and keep the `@/` aliases as the project defines them.

## The rules name MCP tools: the local equivalents

`rules/` is the official skill and it speaks in MCP tool names. When the `reui` MCP is not connected, read those names through this table.

| The rules say                           | Without the MCP                                                                                             |
| --------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| `search(query, ...)`                    | `node scripts/reui.mjs search "<query>"`                                                                    |
| `compose_page(intent)`                  | split the page with the archetypes in [rules/compose.md](rules/compose.md), then `search` per region        |
| `get_component(name)`, its inline `api` | `node scripts/reui.mjs api <name>` (`--outline`, `--section`, `--grep`); `props <name>` for props only      |
| `get_examples(component)`               | `node scripts/reui.mjs list --type example --category <component>`                                          |
| `get_example`, `get_block`, `get_icon`  | `node scripts/reui.mjs show <name>`                                                                         |
| `validate_usage`                        | `node scripts/reui.mjs check <component> <prop>...`                                                         |
| `get_install_command`                   | the `Install:` line that `search` and `show` print                                                          |
| `get_audit_checklist`                   | the checklist at the end of [references/mcp.md](references/mcp.md) and [rules/quality.md](rules/quality.md) |
| `get_agent_skill`                       | the files in `rules/`                                                                                       |

`check` reads the bundled API docs, the docs `validate_usage` is indexed against, and gives one verdict per name: `documented` (a row of a prop table, with the part it belongs to), `mentioned` (the word occurs in the docs but is not a prop of this component) or `notDocumented` (with the closest prop names; the exit code is then 1). It cannot know which part of a compound component you meant, so scope it with `--part` when that matters; a prop that belongs to another part is then reported as `elsewhere`, for example `check kanban value --part KanbanItem`.

## Rules that always apply

- **Owners**: tables `data-grid`, filtering `filters`, boards `kanban`, modals `Dialog` (destructive confirms `AlertDialog`), toasts `sonner`; never hand-roll.
- **Color**: semantic tokens for meaning; state colors through Badge or Alert variants (`@reui/badge` and `@reui/alert`, not shadcn's); raw palette only for categorical identity, always with its `dark:` pair.
- **Contrast**: never `text-success` or `text-warning` as body text in light mode, and never `text-<state>-foreground` on a solid `bg-<state>` fill.
- **Shape**: no `rounded-*` except `rounded-full`, and no `shadow-*`, `h-*` or `px-*` on Button, Input, SelectTrigger, Card or Frame; pick `size` and `variant`. A panel is a Card or Frame, never a div with `rounded-lg border`.
- **Spacing**: `gap-*` on the parent, not `space-y-*`; `gap-1` to `gap-2` in a row, `gap-3` to `gap-4` between groups, `gap-6` to `gap-8` between sections; title to description `gap-0.5`.
- **Type**: `text-sm` body, `text-xs` meta (controls keep their style's size), `font-medium` or `font-semibold`, headings `tracking-tight`, numbers `tabular-nums`; nothing below `text-xs` except illustrative mini-UI.
- **Motion**: installed components own their motion. Your own code uses `transition-colors` for hover and press, `duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]` to reveal, `duration-300` with the same curve at most (media hover zoom: 500), and `SPRING` (`{ type: "spring", visualDuration: 0.25, bounce: 0 }`) for drag and reorder. At most 1 entrance animation per view (a stagger counts as 1). Animate only `transform` and `opacity`, CSS before motion/react, never set state per frame; `<MotionConfig reducedMotion="user">` once at the root plus `motion-reduce:` on CSS, where reduced motion means a calm fade, not nothing.
- **Surfaces**: prefer 1 container family per screen. With a KPI row and a table, use FramePanels for both, or Cards for the KPIs and a Frame for the table; never a Card inside a Frame or a Frame inside a Card. Icons come from 1 library, the `iconLibrary` in `components.json` (on Ultimate, 1 Motion Icon on the primary action is the exception).
- **States**: each data region has empty (1 action), loading (a `Skeleton` in the real layout) and error (Retry) states; light and dark work.
- **Never invent**: never write a prop, variant or `@reui/` name you did not read in `references/api/`, an installed file or a tool result.

## Topics

Always read `compose` before building a screen, and `quality` plus `anti-patterns` at the Check step. Besides those, read only the topic files the task touches, at most 4 (for example `color`, `motion`, `layout` and `components`).

| Topic           | File                         | Read when                                     |
| --------------- | ---------------------------- | --------------------------------------------- |
| `compose`       | [rules/compose.md](rules/compose.md)           | before building any screen or section         |
| `workflow`      | [rules/workflow.md](rules/workflow.md)         | `compose_page`, search hints, installing      |
| `adapting`      | [rules/adapting.md](rules/adapting.md)         | changing an installed block or example        |
| `components`    | [rules/components.md](rules/components.md)     | `data-grid`, `filters`, `kanban` and the rest: the first-try contract of every component |
| `color`         | [rules/color.md](rules/color.md)               | any color, status, chart or dark mode choice  |
| `theming`       | [rules/theming.md](rules/theming.md)           | the styles, radius, density and sizes         |
| `motion`        | [rules/motion.md](rules/motion.md)             | any transition, animation or motion/react     |
| `layout`        | [rules/layout.md](rules/layout.md)             | house defaults, hierarchy, surfaces, states   |
| `icons`         | [rules/icons.md](rules/icons.md)               | icon imports, Motion Icons                    |
| `quality`       | [rules/quality.md](rules/quality.md)           | the done gate: self-checks, a11y, hand-back   |
| `anti-patterns` | [rules/anti-patterns.md](rules/anti-patterns.md) | the Check step: drift pairs, stale habits    |
| `registry`      | [rules/registry.md](rules/registry.md)         | free vs Pro vs Ultimate, base vs radix        |
| `cli`           | [rules/cli.md](rules/cli.md)                   | `components.json`, license key, install flags |
| `tools`         | [rules/tools.md](rules/tools.md)               | MCP result shapes, errors, quota, commands    |

Read a component's contract in `rules/components.md` first (required props, shape, the one gotcha) and the full reference in `references/api/` when you need more than that: `rules/components.md` is orientation, the API docs are the truth a prop name has to appear in.

## Using the ReUI MCP instead

When the `reui` MCP server is connected it is the live source: `search` ranks what the registry holds today, `validate_usage` checks props against the full indexed API, and `get_agent_skill` reports whether the official skill has a newer `version` than the one bundled here. Read [references/mcp.md](references/mcp.md) before the first call: it has every tool's arguments and limits, the free-plan behaviour (`locked`, `mode: "free"`, the daily allowance) and the error playbook. To connect an agent, use its file in [references/agents/](references/agents/).

The agent has no MCP connection but a ReUI token is at hand: `scripts/mcp.mjs` drives the same server from the shell, for example `node --env-file=.env scripts/mcp.mjs call search '{"query":"kanban board","type":"example"}'`. A free account has a daily request allowance, so reach for the bundled catalog first and the server for what must be live.

## Plans

Free covers components, `c-*` examples, this skill and the MCP (a ReUI account and a daily allowance). Pro adds blocks. Ultimate adds Motion Icons and templates. A plan miss is a normal answer with `locked: true`; keep building with what the plan covers. The same holds for this skill's catalog: it can name a premium item and explain it, and the install is where the license is checked.

## Keeping this skill current

`node scripts/reui.mjs stats` prints what was bundled and when; https://reui.io/llms.txt shows what ReUI lists today. [references/provenance.md](references/provenance.md) records every source, the license of each part, the version of the bundled official skill, and how to refresh with `scripts/sync/`.
