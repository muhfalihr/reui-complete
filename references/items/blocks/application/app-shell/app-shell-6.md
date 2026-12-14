# Team Calendar Panel block

> Dual Sidebar App Shell with Dark Nav Rail and Slide-In Calendar Context Panel

Three-column workspace shell: dark collapsible nav rail with command search, team list and usage meter, breadcrumb header, and a slide-in right Calendar panel with agenda and account toggles. ReUI Frame, Badge, Rating plus shadcn Sidebar, Calendar.

- Type: Pro block
- Category: [App Shell](https://reui.io/blocks/application/app-shell.md)
- Page: https://reui.io/blocks/application/app-shell/app-shell-6
- Docs (Base UI): https://ui.shadcn.com/docs/components/base/sidebar.md
- Docs (Radix UI): https://ui.shadcn.com/docs/components/radix/sidebar.md
- MCP: `get_block("app-shell-6")`
- Built with: Avatar, Badge, Breadcrumb, Button, Button Group, Calendar, Checkbox, Collapsible, Dialog, Dropdown Menu, Frame, Input, Item, Kbd, Popover, Progress, Rating, Scroll Area, Separator, Sheet, Sidebar, Tooltip
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

A dark zinc sidebar with a team presence list, beside a right context panel of mini calendar, calendar toggles and upcoming events

## Agent notes

- Replace `NAV_MAIN`, `TEAM_MEMBERS`, `NOTIFICATIONS`, `CALENDAR_ACCOUNTS` and `UPCOMING_EVENTS`; `DEMO_REFERENCE_DATE` fixes today at Feb 24, 2026
- Recolor the zinc sidebar in `SIDEBAR_STYLE`; on mobile `useMobileBodyTheme` also writes it and `SIDEBAR_THEME_CLASSES` onto `document.body`
- `TEAM_MEMBER_ACTIONS`, the header More options items and every notification action `Button` have no click handler

## When not to use

- A working week, month, day and agenda grid beside a list of the next 4 meetings: use [Mini Month Calendar](https://reui.io/blocks/application/event-calendar/event-calendar-2.md) (`get_block("event-calendar-2")`)
- The same dark team sidebar with an AI credits meter and no right side panel: use [Team Presence Workspace](https://reui.io/blocks/application/app-shell/app-shell-9.md) (`get_block("app-shell-9")`)

## Third-party libraries

- React DayPicker v9: [API reference](https://daypicker.dev/v9/api), [docs](https://daypicker.dev/v9/start)
- next-themes: [API reference](https://github.com/pacocoursey/next-themes#api), [docs](https://github.com/pacocoursey/next-themes)

## Install

```bash
npx shadcn@latest add @reui/app-shell-6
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
