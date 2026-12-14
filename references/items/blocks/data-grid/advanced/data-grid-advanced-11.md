# Factory Scorecard block

> Factory scorecard grid with spend rank movement, a shared OTIF lane with a goal and next buy calls

Supplier scorecard for 26 factories: spend rank and movement vs any prior quarter, OTIF on one shared lane with peer bands, floors and a 95% goal, and a next buy call its rules explain. ReUI DataGrid, Filters; shadcn Sheet. Sourcing, vendor, carrier.

- Type: Pro block
- Category: [Advanced](https://reui.io/blocks/data-grid/advanced.md)
- Page: https://reui.io/blocks/data-grid/advanced/data-grid-advanced-11
- Docs (Base UI): https://reui.io/docs/components/base/data-grid.md
- Docs (Radix UI): https://reui.io/docs/components/radix/data-grid.md
- MCP: `get_block("data-grid-advanced-11")`
- Built with: Alert Dialog, Avatar, Badge, Button, Calendar, Cascader, Chart, Data Grid, Dropdown Menu, Empty, Field, Filters, Frame, Icon Tile, Input, Input Group, Kbd, Number Field, Popover, Progress, Select, Separator, Sheet, Skeleton, Switch, Table, Tabs, Timeline, Toggle Group, Tooltip
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

Suppliers, vendors or carriers ranked by spend with movement, OTIF on a peer band with floor and goal, and an explained next buy call

## Agent notes

- `FACTORY_SEEDS` holds 26 sample factories with 3 anchor quarters that `quartersOf` fills to 8 in `QUARTERS` order; keep `null` before `firstQuarter`
- `suggestionOf` reads the nine call rules in `ruleChecksOf`, which the sheet lists; retune `CATEGORY_FLOOR`, `DEFECT_CEILING` and `OTIF_GOAL` for your vendors
- `useFactoryStore` changes only React state; send its `create`, `update`, `setNextBuy`, `addNote` and `remove` to your API

## When not to use

- Records judged against their own per row targets with miss and beat bars: use [Campaign Target Review](https://reui.io/blocks/data-grid/advanced/data-grid-advanced-3.md) (`get_block("data-grid-advanced-3")`)
- Stores rolled up a geography tree with P&L subtotals: use [Regional Store P&L](https://reui.io/blocks/data-grid/advanced/data-grid-advanced-2.md) (`get_block("data-grid-advanced-2")`)

## Third-party libraries

- Recharts v3: [API reference](https://recharts.github.io/en-US/api/), [docs](https://recharts.github.io/en-US/guide/getting-started/)
- TanStack Table v9: [API reference](https://tanstack.com/table/v9/docs/framework/react/reference/index), [docs](https://tanstack.com/table/v9/docs/framework/react/quick-start)
- Sonner v2: [API reference](https://sonner.emilkowal.ski/toast), [docs](https://sonner.emilkowal.ski/getting-started)
- React DayPicker v9: [API reference](https://daypicker.dev/v9/api), [docs](https://daypicker.dev/v9/start), through shadcn Calendar

## Install

```bash
npx shadcn@latest add @reui/data-grid-advanced-11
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
