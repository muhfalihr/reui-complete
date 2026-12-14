# Retail P&L Outlook block

> Monthly P&L outlook grid with a column aligned bar chart, budget variance flags and forecast editing

12 month P&L on ReUI DataGrid: a chart band whose bars sit over their month columns, two-line section and margin rows with variance against budget or prior year, isometric section marks, confidence sparklines, editable forecast. ReUI Filters, Frame.

- Type: Pro block
- Category: [Advanced](https://reui.io/blocks/data-grid/advanced.md)
- Page: https://reui.io/blocks/data-grid/advanced/data-grid-advanced-15
- Docs (Base UI): https://reui.io/docs/components/base/data-grid.md
- Docs (Radix UI): https://reui.io/docs/components/radix/data-grid.md
- MCP: `get_block("data-grid-advanced-15")`
- Built with: Alert Dialog, Avatar, Badge, Button, Button Group, Data Grid, Dropdown Menu, Empty, Field, Filters, Frame, Icon Tile, Input, Input Group, Item, Kbd, Popover, Progress, Select, Separator, Sheet, Skeleton, Slider, Switch, Tabs, Textarea, Toggle Group, Tooltip
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

Period across P&L statements with a chart band locked to the month columns, budget or prior year variance flags and editable forecast months

## Agent notes

- `LINES` seeds each P&L line's monthly `budget`, `actual`, `forecast` and `prior` in $ thousands; `SECTIONS` and `MARGIN_ROWS` set the statement's order
- `computeStatement` derives every section, margin and full year figure and flags months by `CompareBase` and tolerance
- Edits stay in `useStatementWrites`; send `writeForecast`, `setConfidence`, `addLine` with `renameLine`, `updateLine`, `removeLine` and `addNote` to your API

## Third-party libraries

- TanStack Table v9: [API reference](https://tanstack.com/table/v9/docs/framework/react/reference/index), [docs](https://tanstack.com/table/v9/docs/framework/react/quick-start)
- Sonner v2: [API reference](https://sonner.emilkowal.ski/toast), [docs](https://sonner.emilkowal.ski/getting-started)

## Install

```bash
npx shadcn@latest add @reui/data-grid-advanced-15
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
