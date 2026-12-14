# Shadcn Formatting & Media

> Menubar for formatting and media.

- Type: example, free and open source (MIT)
- Component: [Menubar](https://reui.io/components/menubar.md)
- Page: https://reui.io/components/menubar/c-menubar-5
- Docs (Base UI): https://ui.shadcn.com/docs/components/base/menubar.md
- Docs (Radix UI): https://ui.shadcn.com/docs/components/radix/menubar.md
- MCP: `get_example("c-menubar-5")`
- Registry item: https://reui.io/r/styles/base-nova/c-menubar-5.json
- Uses: Menubar

## Best for

Bold and Italic rows, Strikethrough and Code toggles and an Insert list with a Media flyout and Link

## Agent notes

- Strikethrough is pinned on by a bare `checked` and Code is untracked; drive both from the editor's active marks

## When not to use

- Bold, italic and underline buttons always on show above the text, one press each: use [Toggle Group](https://reui.io/components/toggle-group.md) (`get_component("toggle-group")`)

## Install

```bash
npx shadcn@latest add @reui/c-menubar-5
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
