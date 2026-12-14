# Enable Organizations block

> Organizations setup empty state with framed enable card, building icon, and tooltip help link

Organizations settings empty state to enable multi-org with team members and role-based access. Framed card with stacked building icon, enable CTA, and a tooltip help link. ReUI Frame, IconStack, shadcn Empty, Button, Tooltip, Separator.

- Type: Pro block
- Category: [Empty State](https://reui.io/blocks/application/empty-state.md)
- Page: https://reui.io/blocks/application/empty-state/empty-state-14
- Docs (Base UI): https://ui.shadcn.com/docs/components/base/empty.md
- Docs (Radix UI): https://ui.shadcn.com/docs/components/radix/empty.md
- MCP: `get_block("empty-state-14")`
- Built with: Button, Empty, Frame, Icon Stack, Separator, Tooltip
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

A one feature opt in inside a Frame, with a single Enable organizations button and a footer help link that shows a tooltip

## Agent notes

- Enable organizations is a `Button` with no handler; flip your organizations feature flag or open org setup from it
- The footer help link is a hash `href` inside a `Tooltip`, wrapped in its own `TooltipProvider`; drop the provider where your app mounts one

## When not to use

- Line tabs of project settings, each holding its own setup prompt and Enable button: use [Settings Setup Tabs](https://reui.io/blocks/application/empty-state/empty-state-8.md) (`get_block("empty-state-8")`)
- Inviting the first team members by email or with a share link: use [Invite Members Prompt](https://reui.io/blocks/application/empty-state/empty-state-9.md) (`get_block("empty-state-9")`)

## Install

```bash
npx shadcn@latest add @reui/empty-state-14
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
