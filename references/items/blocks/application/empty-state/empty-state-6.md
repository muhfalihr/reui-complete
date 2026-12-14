# Team Launch Steps block

> Team workspace onboarding empty state with two action buttons and three colored setup-step tiles

Centered team workspace onboarding empty state pairing two outline action Buttons with three colored clickable setup tiles. Uses shadcn Empty and Item primitives. For workspace setup, first-run onboarding, getting-started checklist.

- Type: Pro block
- Category: [Empty State](https://reui.io/blocks/application/empty-state.md)
- Page: https://reui.io/blocks/application/empty-state/empty-state-6
- Docs (Base UI): https://ui.shadcn.com/docs/components/base/empty.md
- Docs (Radix UI): https://ui.shadcn.com/docs/components/radix/empty.md
- MCP: `get_block("empty-state-6")`
- Built with: Button, Empty, Item
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

A team workspace launch with no header art, 2 full width outline buttons and 3 tinted next step links

## Agent notes

- Add Core Team and Sync Directory are outline `Button`s with no handler; connect Sync Directory to your directory import
- `ChannelLaunchSteps` tints its 3 links with fixed fuchsia, sky and emerald palette classes, not theme tokens

## When not to use

- A step by step workspace setup with a progress bar and a ready screen: use [Centered Setup Flow](https://reui.io/blocks/application/onboarding/onboarding-4.md) (`get_block("onboarding-4")`)
- A single invite prompt with a link to copy for the first members: use [Invite First Member](https://reui.io/blocks/application/empty-state/empty-state-7.md) (`get_block("empty-state-7")`)

## Install

```bash
npx shadcn@latest add @reui/empty-state-6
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
