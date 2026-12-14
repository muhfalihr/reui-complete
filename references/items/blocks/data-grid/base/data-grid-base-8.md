# Cloud Rate Card block

> Cloud SKU rate card data grid with stacked discounts, commit usage bars, and price breakdowns

Price book table for usage billing: list-to-net rates with region uplift, header menus with live stats, AND/OR Filters, totals row, add/edit dialog with a live estimate. ReUI DataGrid, Filters, Frame; shadcn HoverCard. Price list, FinOps.

- Type: Pro block
- Category: [Base](https://reui.io/blocks/data-grid/base.md)
- Page: https://reui.io/blocks/data-grid/base/data-grid-base-8
- Docs (Base UI): https://reui.io/docs/components/base/data-grid.md
- Docs (Radix UI): https://reui.io/docs/components/radix/data-grid.md
- MCP: `get_block("data-grid-base-8")`
- Built with: Alert Dialog, Avatar, Badge, Button, Data Grid, Dialog, Dropdown Menu, Field, Filters, Frame, Hover Card, Icon Tile, Input, Input Group, Item, Popover, Progress, Select, Separator, Switch, Tooltip
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

Rows you can add, edit, duplicate and delete, with Undo on edits and deletes, a monthly totals footer and a density and stripes popover

## Agent notes

- Replace `RATE_LINES`; net rates, totals and breakdowns all derive from `rateSteps` with `REGION_UPLIFT`, so edit the formula there
- `handleSave` and `handleConfirmDelete` change only `lines` state, and Undo restores it locally, so persist them to your API
- `AS_OF` pins the renewal clock to 24 Sep 2026; swap it for the current date so `daysUntil` and `RENEWS_SOON_DAYS` stay current

## When not to use

- A workflow library browsed through status tabs and a filter popover: use [Automation Library](https://reui.io/blocks/data-grid/filtering/data-grid-filtering-2.md) (`get_block("data-grid-filtering-2")`)

## Third-party libraries

- TanStack Table v9: [API reference](https://tanstack.com/table/v9/docs/framework/react/reference/index), [docs](https://tanstack.com/table/v9/docs/framework/react/quick-start)
- Sonner v2: [API reference](https://sonner.emilkowal.ski/toast), [docs](https://sonner.emilkowal.ski/getting-started)

## Install

```bash
npx shadcn@latest add @reui/data-grid-base-8
```

## About Base blocks

### When to use

- A whole table section: a title, a create button, filter controls, the rows and pagination
- Customer, contact and deal tables for a sales team, with a row menu, pinned rows or a rule filter bar
- Operations tables for support tickets, timesheets, team members, project modules, SKU prices or API logs

### When not to use

- A bare table for your own columns and rows, without a title bar, toolbar or demo rows: use [Data Grid](https://reui.io/components/data-grid.md) (`get_component("data-grid")`)
- Thousands of rows in one scrolling list that loads more as the reader nears the end: use the [Virtualization blocks](https://reui.io/blocks/data-grid/virtualization.md)
- A payments ledger, a renewals queue or an automation library led by a rule filter bar: use the [Filtering blocks](https://reui.io/blocks/data-grid/filtering.md)

### Agent notes

- Each page.tsx wraps the table in a centered `min-h-svh` main under an sr-only `h1`; drop that wrapper and keep a single `h1` once it sits in your page
- Each block filters and pages its sample rows in the browser with `pagination` in local state; move both to your API before the row count grows large

Every ReUI item has a twin like this one; the index is https://reui.io/llms.txt. Agents with the ReUI MCP (https://reui.io/docs/mcp) get the same guidance from the getters named above.
