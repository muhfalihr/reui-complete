# Technician Capacity block

> Auto repair technician capacity by day with bookings, overtime and time off

Daily capacity for a 12 technician auto repair shop: each day tinted booked, available, overtime, off or holiday, with a figure only where it is not simply booked. Day popovers list cars to edit or move. ReUI DataGrid, Frame; Combobox, Sheet.

- Type: Pro block
- Category: [Advanced](https://reui.io/blocks/data-grid/advanced.md)
- Page: https://reui.io/blocks/data-grid/advanced/data-grid-advanced-10
- Docs (Base UI): https://reui.io/docs/components/base/data-grid.md
- Docs (Radix UI): https://reui.io/docs/components/radix/data-grid.md
- MCP: `get_block("data-grid-advanced-10")`
- Built with: Alert, Alert Dialog, Avatar, Badge, Button, Button Group, Combobox, Data Grid, Dropdown Menu, Empty, Field, Frame, Input, Input Group, Item, Number Field, Popover, Progress, Select, Separator, Sheet, Switch, Table, Tabs, Toggle Group, Tooltip
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

Service advisors booking cars into technicians' days, seeing who has room today and who runs into overtime

## Agent notes

- Swap `PEOPLE`, `ROLES`, `TEAMS`, `SHIFTS` and `HOLIDAYS` in data.ts; `BOOKED_HOURS` only seeds the demo `BOOKINGS`, so load your own list
- `FIRST_MONDAY`, `TODAY_DAY` and `CURRENT_WEEK` pin the demo day; `DAYS_PER_WEEK` is 6 for a Monday to Saturday shop
- `useCapacityStore` changes only React state; send `writeBookings`, `writeTimeOff`, `createPerson`, `updatePerson` and `removePeople` to your API

## When not to use

- Hours each technician logged per day against a weekly target: use [Weekly Timesheet](https://reui.io/blocks/data-grid/base/data-grid-base-4.md) (`get_block("data-grid-base-4")`)
- Shift rosters per technician by week, with headcount on each shift: use [Shift Roster](https://reui.io/blocks/application/event-calendar/event-calendar-4.md) (`get_block("event-calendar-4")`)

## Third-party libraries

- TanStack Table v9: [API reference](https://tanstack.com/table/v9/docs/framework/react/reference/index), [docs](https://tanstack.com/table/v9/docs/framework/react/quick-start)
- Sonner v2: [API reference](https://sonner.emilkowal.ski/toast), [docs](https://sonner.emilkowal.ski/getting-started)

## Install

```bash
npx shadcn@latest add @reui/data-grid-advanced-10
```

## About Advanced blocks

### When to use

- Reporting tables whose rows carry in-cell bars, sparklines or heat cells beside the figures
- Performance reviews that weigh each record against a target, a plan or a prior period
- Review queues and record lists with create, edit, delete and undo, each row opening a tabbed sheet

### When not to use

- A rule builder on its own, to narrow a list or table you already have: use [Filters](https://reui.io/components/filters.md) (`get_component("filters")`)
- A plain sortable table of text cells, assembled from parts in your own layout: use [Data Grid](https://reui.io/components/data-grid.md) (`get_component("data-grid")`)
- Values typed into the cells themselves, with validation and a save or discard bar: use the [Editing blocks](https://reui.io/blocks/data-grid/editing.md)

### Agent notes

- Rows live in browser state, a store hook or a `useState`, so every create, edit and delete is lost on reload; back each write with your API
- Search, filters and sort run in the browser over every row before `useTable` sees them; move that query to your API at scale
- Each page.tsx wraps the block in a `min-h-svh` main with padding, a `max-w-7xl` width and an sr-only `h1`; drop that wrapper inside an app shell

Every ReUI item has a twin like this one; the index is https://reui.io/llms.txt. Agents with the ReUI MCP (https://reui.io/docs/mcp) get the same guidance from the getters named above.
