# Reports Workspace block

> Two-column reports empty state with icon, dual actions, and preview screenshot slot

Split empty state for an empty reports or analytics workspace: icon, title, helper copy, and Add report plus View sample buttons beside a blank screenshot preview panel. Uses shadcn Card and Empty with shadcn Button.

- Type: Pro block
- Category: [Empty State](https://reui.io/blocks/application/empty-state.md)
- Page: https://reui.io/blocks/application/empty-state/empty-state-4
- Docs (Base UI): https://ui.shadcn.com/docs/components/base/empty.md
- Docs (Radix UI): https://ui.shadcn.com/docs/components/radix/empty.md
- MCP: `get_block("empty-state-4")`
- Built with: Button, Card, Empty
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

A Card split in 2 columns for an empty reports area, Add report and View sample beside a blank screenshot slot

## Agent notes

- Add report and View sample are `Button`s with no handler; route them to your report builder and a sample report
- The right column is a blank bordered div at least 450px wide that bleeds off the `Card` edge; drop your report screenshot in it

## When not to use

- A members page with nobody invited yet and a share link to copy: use [Invite First Member](https://reui.io/blocks/application/empty-state/empty-state-7.md) (`get_block("empty-state-7")`)
- The same split layout set in a Frame, written for a review brief: use [Empty Report Brief](https://reui.io/blocks/application/empty-state/empty-state-5.md) (`get_block("empty-state-5")`)

## Install

```bash
npx shadcn@latest add @reui/empty-state-4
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
