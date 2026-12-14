# Section Add Prompt block

> Section-header empty state with action button above a muted card and stacked icon illustration

Empty state for a list or feed section: heading, subtext, and Add button over a muted Card holding a layered stacked-icon illustration, title, and hint. ReUI IconStack with shadcn Empty, Card, Button. For zero-data panels and intake views.

- Type: Pro block
- Category: [Empty State](https://reui.io/blocks/application/empty-state.md)
- Page: https://reui.io/blocks/application/empty-state/empty-state-11
- Docs (Base UI): https://ui.shadcn.com/docs/components/base/empty.md
- Docs (Radix UI): https://ui.shadcn.com/docs/components/radix/empty.md
- MCP: `get_block("empty-state-11")`
- Built with: Button, Card, Empty, Icon Stack
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

A section header that carries the one Add signal button, above a muted Card whose IconStack prompt holds no buttons

## Agent notes

- Add signal is a `Button` in the section header with no handler; open your create signal form from it
- The muted `Card` and its `CardContent` each hold a 330px min height; lower both when the panel sits beside other content

## When not to use

- A standalone 820px tall workspace invite prompt with invite and copy link buttons: use [Invite Members Prompt](https://reui.io/blocks/application/empty-state/empty-state-9.md) (`get_block("empty-state-9")`)
- A library section whose create and import buttons sit inside the card beside the art: use [Blueprint Library](https://reui.io/blocks/application/empty-state/empty-state-10.md) (`get_block("empty-state-10")`)

## Install

```bash
npx shadcn@latest add @reui/empty-state-11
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
