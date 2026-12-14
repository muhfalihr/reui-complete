# AI Agents Console block

> AI Agents App Shell with Collapsible Sidebar, Active-Project Rings, and Rich Notifications

Inset sidebar shell for an AI agents console: command-K search, collapsible agent nav, projects with progress rings, usage-limit card, org and theme switcher, notifications popover. ReUI Frame, Badge, Rating; shadcn Sidebar, Popover, DropdownMenu.

- Type: Pro block
- Category: [App Shell](https://reui.io/blocks/application/app-shell.md)
- Page: https://reui.io/blocks/application/app-shell/app-shell-10
- Docs (Base UI): https://ui.shadcn.com/docs/components/base/sidebar.md
- Docs (Radix UI): https://ui.shadcn.com/docs/components/radix/sidebar.md
- MCP: `get_block("app-shell-10")`
- Built with: Avatar, Badge, Breadcrumb, Button, Button Group, Dialog, Dropdown Menu, Frame, Input, Item, Kbd, Label, Popover, Progress, Rating, Scroll Area, Separator, Sidebar, Switch, Tooltip
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

An AI agents console with Agents, Tools, Knowledge and Runs subnavs and a header holding an Auto Refresh switch and a New order button

## Agent notes

- Replace `NAV_MAIN`, `ACTIVE_PROJECTS`, `WORKSPACES` and `NOTIFICATIONS` in data.tsx, and `AI_USAGE` in spending-limit.tsx
- The Auto Refresh `Switch` only flips local `autoRefresh` state, and New order and the Refresh, Export and Settings menu items have no handler
- The `ITEM_ACTIONS` rows, the notification Approve and Join buttons and Mark all as read render with no click handler

## When not to use

- A project tracker nav of issues, tasks and team pages under a breadcrumb only header: use [Project Tracker Sidebar](https://reui.io/blocks/application/app-shell/app-shell-3.md) (`get_block("app-shell-3")`)
- Run monitoring pages for the body: a run queue, an approval inbox, failed run triage: use the [Agents blocks](https://reui.io/blocks/solutions/agents.md)

## Third-party libraries

- next-themes: [API reference](https://github.com/pacocoursey/next-themes#api), [docs](https://github.com/pacocoursey/next-themes)

## Install

```bash
npx shadcn@latest add @reui/app-shell-10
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
