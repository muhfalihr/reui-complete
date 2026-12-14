# Shadcn Opening Sides

> Popovers opening from different sides.

- Type: example, free and open source (MIT)
- Component: [Popover](https://reui.io/components/popover.md)
- Page: https://reui.io/components/popover/c-popover-2
- Docs (Base UI): https://ui.shadcn.com/docs/components/base/popover.md
- Docs (Radix UI): https://ui.shadcn.com/docs/components/radix/popover.md
- MCP: `get_example("c-popover-2")`
- Registry item: https://reui.io/r/styles/base-nova/c-popover-2.json
- Uses: Button, Popover

## Best for

One trigger per side in a button grid, each opening a narrow panel on that side to compare placements

## Agent notes

- The base `sides` list adds `inline-start` and `inline-end`, logical sides that follow text direction, which the radix `PopoverContent` does not accept

## When not to use

- Sliding the panel along one edge of the trigger rather than changing the edge: use [Alignment](https://reui.io/components/popover/c-popover-4.md) (`get_example("c-popover-4")`)

## Install

```bash
npx shadcn@latest add @reui/c-popover-2
```

## About Shadcn Popover

### When to use

- Quick edits and settings opened from a button, such as layer dimensions, switches or a volume slider
- Previews opened by a click, such as a person's bio card, a template image with actions or an AI feature pitch
- Inline details and short guides, such as exact times behind a relative date or a stepped feature tour

### When not to use

- A full account page that edits a person's name, avatar, email, team and billing: use the [Profile blocks](https://reui.io/blocks/application/profile.md)
- A full page of record fields, such as an invoice or a product, ending in a submit row: use the [Form blocks](https://reui.io/blocks/application/form.md)
- A task that must block the page and hold focus until the user answers: use [Dialog](https://reui.io/components/dialog.md) (`get_component("dialog")`)

### Agent notes

- Compose `PopoverTrigger` through `render` on the base twin and `asChild` on the radix twin, as every example does; the other twin's prop does not compose
- `PopoverContent` is w-72 in both twins whatever it holds; size it with a width class such as `w-auto` or `w-64`
- The base `PopoverTitle` names the popup for screen readers; the radix one is a plain div, so give radix `PopoverContent` an `aria-label`

Every ReUI item has a twin like this one; the index is https://reui.io/llms.txt. Agents with the ReUI MCP (https://reui.io/docs/mcp) get the same guidance from the getters named above.
