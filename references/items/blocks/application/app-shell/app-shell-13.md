# Community Feed App block

> Community feed app shell with full-width header above a collapsible icon-rail sidebar

Full-width header over a collapsible icon-rail sidebar for community feed apps. Search, Create button, avatar menu, theme toggle, grouped nav with badges, nested Manage Feeds dropdown. ReUI Badge, shadcn Sidebar, Button, Card, DropdownMenu, Avatar.

- Type: Pro block
- Category: [App Shell](https://reui.io/blocks/application/app-shell.md)
- Page: https://reui.io/blocks/application/app-shell/app-shell-13
- Docs (Base UI): https://ui.shadcn.com/docs/components/base/sidebar.md
- Docs (Radix UI): https://ui.shadcn.com/docs/components/radix/sidebar.md
- MCP: `get_block("app-shell-13")`
- Built with: Avatar, Badge, Button, Card, Dropdown Menu, Input, Item, Sidebar
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

A community feed layout under a full width search header, with Custom Feed and Communities groups and a Manage Feeds filter menu

## Agent notes

- Replace `SIDEBAR_SECTIONS` and `USER` in data.tsx; the Custom Feed group holds New order received and New customer registered sample rows
- `HeaderSearch` has no submit handler, and the `HeaderToolbar` buttons and every Manage Feeds item in `Toolbar` have no click handler
- Render your feed inside `CommunityDashboard`, which holds only dashed placeholder cards under its toolbar

## When not to use

- A black icon rail beside a second nav column, under a page title header: use [Dual Sidebar Dashboard](https://reui.io/blocks/application/app-shell/app-shell-16.md) (`get_block("app-shell-16")`)
- Account settings forms switched from a grouped sidebar, such as billing and API keys: use [Account Settings Hub](https://reui.io/blocks/application/profile/profile-9.md) (`get_block("profile-9")`)

## Third-party libraries

- next-themes: [API reference](https://github.com/pacocoursey/next-themes#api), [docs](https://github.com/pacocoursey/next-themes)

## Install

```bash
npx shadcn@latest add @reui/app-shell-13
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
