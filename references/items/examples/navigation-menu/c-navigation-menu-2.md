# Shadcn Grid Layout

> Navigation menu with grid layout.

- Type: example, free and open source (MIT)
- Component: [Navigation Menu](https://reui.io/components/navigation-menu.md)
- Page: https://reui.io/components/navigation-menu/c-navigation-menu-2
- Docs (Base UI): https://ui.shadcn.com/docs/components/base/navigation-menu.md
- Docs (Radix UI): https://ui.shadcn.com/docs/components/radix/navigation-menu.md
- MCP: `get_example("c-navigation-menu-2")`
- Registry item: https://reui.io/r/styles/base-nova/c-navigation-menu-2.json
- Uses: Navigation Menu

## Best for

A Components trigger whose 4 titled summaries sit in 1 column and split into 2 columns from md up

## Agent notes

- `components` is sample data whose Scroll-area entry carries a separator summary; replace it with your pages, each `href` feeding its link

## When not to use

- Panel cards that each need a leading glyph and a full width call to action below: use [Learn More Button](https://reui.io/components/navigation-menu/c-navigation-menu-4.md) (`get_example("c-navigation-menu-4")`)

## Install

```bash
npx shadcn@latest add @reui/c-navigation-menu-2
```

## About Shadcn Navigation Menu

### When to use

- Site headers whose top level items open panels of links, such as docs, components or industry pages
- Mega menu panels that lay out links with summaries in columns, with glyphs and a call to action button
- Header rows that mix panel triggers with plain top level links styled to match them

### When not to use

- Actions on the current page, such as edit, share or sign out, opened from one button: use [Dropdown Menu](https://reui.io/components/dropdown-menu.md) (`get_component("dropdown-menu")`)
- Sections of a signed in app listed down the screen edge and kept in view: use [Sidebar](https://reui.io/components/sidebar.md) (`get_component("sidebar")`)
- A complete header with logo, link panels and a Get Started button already placed: use the [Navbar blocks](https://reui.io/blocks/application/navbar.md)

### Agent notes

- `NavigationMenuLink` takes its anchor through `render` on the base twin and `asChild` on the radix twin; neither twin reads the other one's prop
- Every `href` is a hash placeholder; point each `NavigationMenuLink` at a real route, through your router link where you have one
- The radix `NavigationMenu` opens panels in a shared `NavigationMenuViewport` unless `viewport` is false; base has no `viewport` prop and uses `align`

Every ReUI item has a twin like this one; the index is https://reui.io/llms.txt. Agents with the ReUI MCP (https://reui.io/docs/mcp) get the same guidance from the getters named above.
