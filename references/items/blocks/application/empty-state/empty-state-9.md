# Invite Members Prompt block

> Workspace member invite empty state with layered 3D icon-stack illustration and dual invite actions

Centered empty state prompting the first workspace invite, with a stacked-card icon illustration, title, supporting text, and primary Invite members plus outline Copy invite link buttons. Uses ReUI IconStack, shadcn Empty, Button.

- Type: Pro block
- Category: [Empty State](https://reui.io/blocks/application/empty-state.md)
- Page: https://reui.io/blocks/application/empty-state/empty-state-9
- Docs (Base UI): https://ui.shadcn.com/docs/components/base/empty.md
- Docs (Radix UI): https://ui.shadcn.com/docs/components/radix/empty.md
- MCP: `get_block("empty-state-9")`
- Built with: Button, Empty, Icon Stack
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

A workspace invite prompt with a layered IconStack glyph and a large title over Invite members and Copy invite link

## Agent notes

- The Invite members and Copy invite link `Button` elements have no handler; wire your invite dialog and a clipboard copy of the share link
- The root div of `EmptyState` holds an 820px min height, `max-w-3xl` and padding of its own; trim them inside a members page

## When not to use

- The same invite copy and buttons around a plain glyph in a bordered circle: use [Invite First Member](https://reui.io/blocks/application/empty-state/empty-state-7.md) (`get_block("empty-state-7")`)
- A titled list section whose one add button sits in its header over a muted panel: use [Section Add Prompt](https://reui.io/blocks/application/empty-state/empty-state-11.md) (`get_block("empty-state-11")`)

## Install

```bash
npx shadcn@latest add @reui/empty-state-9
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
