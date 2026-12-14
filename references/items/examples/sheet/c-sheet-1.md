# Shadcn Profile Editor

> Sheet containing a form for editing profile information

- Type: example, free and open source (MIT)
- Component: [Sheet](https://reui.io/components/sheet.md)
- Page: https://reui.io/components/sheet/c-sheet-1
- Docs (Base UI): https://ui.shadcn.com/docs/components/base/sheet.md
- Docs (Radix UI): https://ui.shadcn.com/docs/components/radix/sheet.md
- MCP: `get_example("c-sheet-1")`
- Registry item: https://reui.io/r/styles/base-nova/c-sheet-1.json
- Uses: Button, Field, Input, Sheet

## Best for

A right side profile editor with 2 fields, Save changes, Cancel and the corner X

## Agent notes

- The inputs use `defaultValue` and no form element wraps them, so Save changes submits nothing yet

## Install

```bash
npx shadcn@latest add @reui/c-sheet-1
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
