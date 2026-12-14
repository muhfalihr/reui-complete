# Fourplex Pro Forma block

> Rental Property Pro Forma Grid With Section Subtotals, Pinned Returns and Line Editing

Rental property pro forma on ReUI DataGrid: collapsible sections carry subtotals, a pinned footer totals the return, click to edit and pasted ranges write the monthly inputs, and row actions add, edit, duplicate, reset and remove lines.

- Type: Pro block
- Category: [Advanced](https://reui.io/blocks/data-grid/advanced.md)
- Page: https://reui.io/blocks/data-grid/advanced/data-grid-advanced-7
- Docs (Base UI): https://reui.io/docs/components/base/data-grid.md
- Docs (Radix UI): https://reui.io/docs/components/radix/data-grid.md
- MCP: `get_block("data-grid-advanced-7")`
- Built with: Alert Dialog, Button, Data Grid, Dropdown Menu, Field, Frame, Input, Input Group, Select, Separator, Sheet
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

A rental pro forma that rolls line sections up to NOI, cash flow and return by year, with click to edit inputs and lines added in place

## Agent notes

- `DEFAULT_INPUTS` is the demo fourplex deal (rent, vacancy, income and expense lines, loan terms); replace it with your property figures
- `computeProForma` holds all the math: yearly growth, flat cash and return lines, and amortized principal as equity, so match it to your underwriting rules
- Edits live only in `ProFormaView` state and nothing persists; `onCopyRow` writes tab separated values to the clipboard

## Third-party libraries

- TanStack Table v9: [API reference](https://tanstack.com/table/v9/docs/framework/react/reference/index), [docs](https://tanstack.com/table/v9/docs/framework/react/quick-start)
- Sonner v2: [API reference](https://sonner.emilkowal.ski/toast), [docs](https://sonner.emilkowal.ski/getting-started)

## Install

```bash
npx shadcn@latest add @reui/data-grid-advanced-7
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
