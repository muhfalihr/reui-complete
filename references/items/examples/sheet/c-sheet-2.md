# Shadcn No Close Button

> Sheet without a corner close button

- Type: example, free and open source (MIT)
- Component: [Sheet](https://reui.io/components/sheet.md)
- Page: https://reui.io/components/sheet/c-sheet-2
- Docs (Base UI): https://ui.shadcn.com/docs/components/base/sheet.md
- Docs (Radix UI): https://ui.shadcn.com/docs/components/radix/sheet.md
- MCP: `get_example("c-sheet-2")`
- Registry item: https://reui.io/r/styles/base-nova/c-sheet-2.json
- Uses: Button, Field, Input, Sheet

## Best for

The profile editor without the corner X, leaving footer Cancel as the visible way out

## Agent notes

- Save changes is a submit `Button` outside any form, so add the form element and your handler

## Install

```bash
npx shadcn@latest add @reui/c-sheet-2
```

## About Shadcn Sheet

### When to use

- Edit forms and long scrolling content that slide in from a screen edge over the page
- Panels pinned to the top, right, bottom or left edge, with their own footer actions

### When not to use

- A touch panel the user drags or swipes closed: use [Drawer](https://reui.io/components/drawer.md) (`get_component("drawer")`)
- A ready made record detail, notification or settings panel: use the [Sheet blocks](https://reui.io/blocks/application/sheet.md)
- A short decision or form that belongs in the middle of the screen: use [Dialog](https://reui.io/components/dialog.md) (`get_component("dialog")`)

### Agent notes

- `SheetContent` draws its own corner close button; set `showCloseButton` to false when the footer closes it
- Top and bottom sheets grow with their content and have no height cap, so bound them as `c-sheet-3` does
- `SheetTrigger` and `SheetClose` take a `render` element on the base twin and `asChild` on the radix twin

Every ReUI item has a twin like this one; the index is https://reui.io/llms.txt. Agents with the ReUI MCP (https://reui.io/docs/mcp) get the same guidance from the getters named above.
