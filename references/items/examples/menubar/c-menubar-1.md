# Shadcn Basic

> Basic menubar.

- Type: example, free and open source (MIT)
- Component: [Menubar](https://reui.io/components/menubar.md)
- Page: https://reui.io/components/menubar/c-menubar-1
- Docs (Base UI): https://ui.shadcn.com/docs/components/base/menubar.md
- Docs (Radix UI): https://ui.shadcn.com/docs/components/radix/menubar.md
- MCP: `get_example("c-menubar-1")`
- Registry item: https://reui.io/r/styles/base-nova/c-menubar-1.json
- Uses: Menubar

## Best for

File and Edit lists of plain text rows with key hints, dividers and a disabled New Incognito Window

## When not to use

- Links to the pages of a website along its header, opening panels of page summaries: use [Navigation Menu](https://reui.io/components/navigation-menu.md) (`get_component("navigation-menu")`)
- Commands that open a second level list to the side, such as Share or Find: use [Submenus](https://reui.io/components/menubar/c-menubar-2.md) (`get_example("c-menubar-2")`)

## Install

```bash
npx shadcn@latest add @reui/c-menubar-1
```

## About Shadcn Menubar

### When to use

- Desktop style command bars of File, Edit and Account lists, with key hints and side flyouts
- Formatting and insert lists for a document editor, such as Bold, Italic, Media and Link
- View toggles and a single choice setting kept in the top bar, such as bookmarks or the theme

### When not to use

- A single list of actions or account options opened from one button: use [Dropdown Menu](https://reui.io/components/dropdown-menu.md) (`get_component("dropdown-menu")`)
- Commands opened by right clicking a file, row or canvas, with no visible trigger: use [Context Menu](https://reui.io/components/context-menu.md) (`get_component("context-menu")`)
- A signed in product header holding the logo, search, alerts and the user avatar: use the [Navbar blocks](https://reui.io/blocks/application/navbar.md)

### Agent notes

- Give each `MenubarItem` its command through onClick, which both twins fire; Base UI never fires the Radix onSelect event
- `MenubarShortcut` is a plain span that prints the chord only; register the keys in your own keydown listener
- `MenubarLabel` throws on the base twin unless it sits inside a `MenubarGroup` or `MenubarRadioGroup`

Every ReUI item has a twin like this one; the index is https://reui.io/llms.txt. Agents with the ReUI MCP (https://reui.io/docs/mcp) get the same guidance from the getters named above.
