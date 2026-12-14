# Settings Setup Tabs block

> Project settings empty state with line tabs and per-section setup prompts

Settings header over line-style Tabs (project states, labels); each tab shows a left-aligned Empty with icon, title and Enable button. ReUI IconStack with shadcn Tabs, ScrollArea, Empty, Button. For settings onboarding and zero-states.

- Type: Pro block
- Category: [Empty State](https://reui.io/blocks/application/empty-state.md)
- Page: https://reui.io/blocks/application/empty-state/empty-state-8
- Docs (Base UI): https://ui.shadcn.com/docs/components/base/empty.md
- Docs (Radix UI): https://ui.shadcn.com/docs/components/radix/empty.md
- MCP: `get_block("empty-state-8")`
- Built with: Button, Empty, Icon Stack, Scroll Area, Tabs
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

A settings page whose 2 line tabs each hold a left aligned setup prompt with an Enable button

## Agent notes

- Replace `PROJECTS_SETTINGS_TABS` in data.ts; each entry sets the tab label, the prompt copy, `actionLabel` and `iconMode`
- `ProjectSettingsIcon` draws a tag for `labels` and a target for anything else; a new `iconMode` needs its own branch
- Each Enable `Button` has no handler, and `Tabs` is uncontrolled through `defaultValue`; pass `value` to drive it from your route

## When not to use

- Project page line tabs set below a breadcrumb, with collaborator avatars beside them: use [Project Workspace](https://reui.io/blocks/application/navbar/navbar-1.md) (`get_block("navbar-1")`)
- An account options page whose rows already hold switches, selects and inputs: use the [Settings blocks](https://reui.io/blocks/application/settings.md)

## Install

```bash
npx shadcn@latest add @reui/empty-state-8
```

## About Empty State blocks

### When to use

- A first run screen for records, projects, reports or a library that holds nothing yet
- A search with zero matches or an export page that has nothing to download yet
- A setup prompt to invite the team, enable a feature or connect file storage

### When not to use

- A compact no data message placed inside a table, list or panel you already have: use [Empty](https://reui.io/components/empty.md) (`get_component("empty")`)
- Only the layered isometric illustration, with no title, copy or actions: use [Icon Stack](https://reui.io/components/icon-stack.md) (`get_component("icon-stack")`)
- A populated tile that shows stats, a profile, links or an integration: use the [Card blocks](https://reui.io/blocks/application/card.md)

### Agent notes

- `EmptyState` takes no props in every block, so its copy, media and actions are fixed in the block files; add props to reuse it
- Every page.tsx centers `EmptyState` in a `min-h-svh` wrapper with padding; drop that wrapper inside your own layout
- No action is wired: buttons have no `onClick` or only fire a sonner `toast`, and every `href` is a hash anchor

Every ReUI item has a twin like this one; the index is https://reui.io/llms.txt. Agents with the ReUI MCP (https://reui.io/docs/mcp) get the same guidance from the getters named above.
