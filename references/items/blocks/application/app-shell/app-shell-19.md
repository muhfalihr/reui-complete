# Scheduling Planner block

> Calendar app shell with inset sidebar date picker, up-next agenda, and Day/Week/Month view switcher

Calendar app layout: inset Sidebar with a Calendar date picker, up-next agenda, calendars menu, account menu, and a header Day/Week/Month switcher. ReUI Badge, shadcn Sidebar, Calendar, DropdownMenu, Avatar. For scheduling apps and planners.

- Type: Pro block
- Category: [App Shell](https://reui.io/blocks/application/app-shell.md)
- Page: https://reui.io/blocks/application/app-shell/app-shell-19
- Docs (Base UI): https://ui.shadcn.com/docs/components/base/sidebar.md
- Docs (Radix UI): https://ui.shadcn.com/docs/components/radix/sidebar.md
- MCP: `get_block("app-shell-19")`
- Built with: Avatar, Badge, Button, Calendar, Card, Dropdown Menu, Item, Sidebar
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

A month picker in an inset sidebar that slides fully away, with the next 2 events and Events, Meetings, Tasks and Reminders counts

## Agent notes

- Replace `SCHEDULE_EVENTS`, `CALENDAR_MENU_ITEMS`, `CALENDAR_ACCOUNTS` and `USER` in data.tsx with your own events, calendars and account
- The header month title formats `DEMO_REFERENCE_DATE`, not `selectedDate`, so picking a day in the sidebar never changes it
- `activeView` only relabels the view menu, and Today, New Event and the period arrows have no handler; render your view in place of the `Card` grid

## When not to use

- A working week grid with drag, resize and full CRUD beside the mini month picker: use [Mini Month Calendar](https://reui.io/blocks/application/event-calendar/event-calendar-2.md) (`get_block("event-calendar-2")`)
- A month picker beside a day agenda that filters by status, in one card: use [Appointment Planner](https://reui.io/blocks/application/schedule/schedule-1.md) (`get_block("schedule-1")`)

## Third-party libraries

- next-themes: [API reference](https://github.com/pacocoursey/next-themes#api), [docs](https://github.com/pacocoursey/next-themes)
- React DayPicker v9: [API reference](https://daypicker.dev/v9/api), [docs](https://daypicker.dev/v9/start), through shadcn Calendar

## Install

```bash
npx shadcn@latest add @reui/app-shell-19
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
