# Job Schedule block

> Remodeling job schedule with daily crew hour chips and a workday slide for lost days

Crew calendar for a remodeling contractor: four weeks of workdays, hour chips per crew day, delivery and inspection marks, a daily crew load row, lost days made up by a slide, and double bookings flagged. ReUI DataGrid, Frame, Sheet.

- Type: Pro block
- Category: [Advanced](https://reui.io/blocks/data-grid/advanced.md)
- Page: https://reui.io/blocks/data-grid/advanced/data-grid-advanced-22
- Docs (Base UI): https://reui.io/docs/components/base/data-grid.md
- Docs (Radix UI): https://reui.io/docs/components/radix/data-grid.md
- MCP: `get_block("data-grid-advanced-22")`
- Built with: Alert, Alert Dialog, Avatar, Badge, Button, Button Group, Calendar, Data Grid, Dialog, Dropdown Menu, Empty, Field, Frame, Input, Input Group, Item, Number Field, Popover, Progress, Select, Separator, Sheet, Skeleton, Switch, Tabs, Textarea, Tooltip
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

Contractors who plan crews by job, slide a job's remaining days after rain or late materials, and track each job's materials and inspections

## Agent notes

- Swap `CREW`, `JOB_TYPES` (each with a day by day `template`) and `JOB_SEEDS` in data.ts; `planJobDays` places a template, one job a day per crew member
- `TODAY` and `CURRENT_WINDOW` pin the demo day; workdays.ts numbers Monday to Friday from `ANCHOR`
- `useScheduleStore` changes only React state; send `writeJobs`, `createJob`, `updateJob` and `removeJobs` to your API

## When not to use

- Tasks with durations and dependencies on a project timeline: use [Project Timeline](https://reui.io/blocks/application/gantt/gantt-1.md) (`get_block("gantt-1")`)
- Timed jobs placed on technicians' hours within one day: use [Technician Dispatch](https://reui.io/blocks/application/gantt/gantt-2.md) (`get_block("gantt-2")`)

## Third-party libraries

- TanStack Table v9: [API reference](https://tanstack.com/table/v9/docs/framework/react/reference/index), [docs](https://tanstack.com/table/v9/docs/framework/react/quick-start)
- Sonner v2: [API reference](https://sonner.emilkowal.ski/toast), [docs](https://sonner.emilkowal.ski/getting-started)
- React DayPicker v9: [API reference](https://daypicker.dev/v9/api), [docs](https://daypicker.dev/v9/start), through shadcn Calendar

## Install

```bash
npx shadcn@latest add @reui/data-grid-advanced-22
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
