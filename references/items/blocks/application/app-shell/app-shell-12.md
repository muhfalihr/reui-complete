# Apps Grid Header block

> Icon-rail sidebar app shell with command-K search, notifications feed, apps grid, and theme menu

Dashboard shell: collapsible icon-rail sidebar with nested nav, Soon badges, and project progress rings, plus a header command-K search, rich notifications feed, apps grid, and theme account menu. ReUI Badge, Rating; shadcn Sidebar, Popover, Dialog.

- Type: Pro block
- Category: [App Shell](https://reui.io/blocks/application/app-shell.md)
- Page: https://reui.io/blocks/application/app-shell/app-shell-12
- Docs (Base UI): https://ui.shadcn.com/docs/components/base/sidebar.md
- Docs (Radix UI): https://ui.shadcn.com/docs/components/radix/sidebar.md
- MCP: `get_block("app-shell-12")`
- Built with: Avatar, Badge, Breadcrumb, Button, Button Group, Dialog, Dropdown Menu, Input, Item, Popover, Progress, Rating, Scroll Area, Separator, Sidebar, Tooltip
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

A header of Cmd+K search, notifications, a 6 app grid and a user menu with a theme picker, over a page toolbar and a links footer

## Agent notes

- Replace `NAV_GROUPS`, `ACTIVE_PROJECTS`, `APPS`, `NOTIFICATIONS` and `FOOTER_LINKS` in data.tsx; a nav child with `disabled` shows a Soon badge
- Export and New Report in `PageToolbar`, the `ITEM_ACTIONS` rows and the notification Approve and Accept buttons have no click handler
- Render your page in the `main` region between `PageToolbar` and `SiteFooter`, in place of the dashed tiles

## When not to use

- Organization, application and environment switchers in a header above the sidebar: use [Environment Switcher](https://reui.io/blocks/application/app-shell/app-shell-7.md) (`get_block("app-shell-7")`)
- A collapsible nested nav on its own, with no header menus or footer: use [Sidebar](https://reui.io/components/sidebar.md) (`get_component("sidebar")`)

## Third-party libraries

- next-themes: [API reference](https://github.com/pacocoursey/next-themes#api), [docs](https://github.com/pacocoursey/next-themes)

## Install

```bash
npx shadcn@latest add @reui/app-shell-12
```

## About App Shell blocks

### When to use

- The outer layout of a multi page product: the navigation around its content area
- Dashboards and admin consoles that switch between workspaces or projects

### When not to use

- One overview page of stats, charts and tables inside your own layout: use the [Dashboard blocks](https://reui.io/blocks/application/dashboard.md)
- A top bar on its own, above a page layout you already have: use the [Navbar blocks](https://reui.io/blocks/application/navbar.md)

### Agent notes

- Shells that switch themes call `useTheme` from next-themes, so the app must mount the next-themes ThemeProvider

Every ReUI item has a twin like this one; the index is https://reui.io/llms.txt. Agents with the ReUI MCP (https://reui.io/docs/mcp) get the same guidance from the getters named above.
