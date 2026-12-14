# Stock Mix block

> Retail Stock Mix Sheet With Categories as Columns, Pinned Totals and Range Editing

Transposed stock mix sheet on ReUI DataGrid: categories as columns between pinned parameter and total columns, target over actual shares per season plan, range editing with paste and fill, a category sheet and purchase orders to submit.

- Type: Pro block
- Category: [Advanced](https://reui.io/blocks/data-grid/advanced.md)
- Page: https://reui.io/blocks/data-grid/advanced/data-grid-advanced-6
- Docs (Base UI): https://reui.io/docs/components/base/data-grid.md
- Docs (Radix UI): https://reui.io/docs/components/radix/data-grid.md
- MCP: `get_block("data-grid-advanced-6")`
- Built with: Alert Dialog, Badge, Button, Button Group, Data Grid, Dropdown Menu, Empty, Field, Frame, Icon Tile, Item, Select, Separator, Sheet, Spinner, Table, Tabs, Tooltip
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

A transposed sheet with one column per entity, parameter rows, targets over actuals and pinned totals

## Agent notes

- Replace `STARTING_SLEEVES` and `MODELS` in data.ts; `ROW_DEFS` and `EDITABLE_ROWS` in matrix-rows.ts set the rows and which ones edit
- `readingOf` and `summaryOf` in book-math.ts derive shares, gaps and suggested orders; swap in your own replenishment rules
- `submit` and `revert` in book-store.ts and `useSessionLog` in session-log.ts are local; wire them to purchasing and audit

## Third-party libraries

- TanStack Table v9: [API reference](https://tanstack.com/table/v9/docs/framework/react/reference/index), [docs](https://tanstack.com/table/v9/docs/framework/react/quick-start)
- Sonner v2: [API reference](https://sonner.emilkowal.ski/toast), [docs](https://sonner.emilkowal.ski/getting-started)

## Install

```bash
npx shadcn@latest add @reui/data-grid-advanced-6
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
