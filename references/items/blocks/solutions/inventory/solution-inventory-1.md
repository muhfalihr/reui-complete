# Inventory Dashboard block

> SKU Inventory Operations Dashboard with Stock-Health Bar and Tabbed SKU Grid

Full-page inventory ops dashboard: KPI stat tiles, stock-health status bar, velocity chart, low-stock alerts, and a tabbed, filterable SKU table. ReUI Frame, Badge, DataGrid; shadcn Button, Tabs, Chart. For warehouse, stock, and ecommerce ops.

- Type: Pro block
- Category: [Inventory](https://reui.io/blocks/solutions/inventory.md)
- Page: https://reui.io/blocks/solutions/inventory/solution-inventory-1
- MCP: `get_block("solution-inventory-1")`
- Built with: Badge, Breadcrumb, Button, Chart, Data Grid, Dropdown Menu, Frame, Select, Separator, Tabs
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

Line tabs counting SKUs from In stock to Backordered with a days of cover column, below an available versus reserved area chart

## Agent notes

- `skus`, `stats`, `stockHealth`, `velocityData` and `lowStockItems` in data.tsx are sample data to replace with your inventory feed
- `handleNewPo`, `handleExport`, `handleCycleCount`, `handleViewAll` and `handleRowAction` only show sonner toasts; wire each to your API
- `range` only sets the Select value in `InventoryToolbar`; no KPI, chart or table reads it, so filter your data by it yourself

## When not to use

- Stock rows that need location and bin detail, row selection and bulk actions: use [Stock Ledger](https://reui.io/blocks/solutions/inventory/solution-inventory-2.md) (`get_block("solution-inventory-2")`)
- Quantities typed straight into cells with validation and saved together in one batch: use [Product Inventory](https://reui.io/blocks/data-grid/editing/data-grid-editing-2.md) (`get_block("data-grid-editing-2")`)

## Third-party libraries

- Recharts v3: [API reference](https://recharts.github.io/en-US/api/), [docs](https://recharts.github.io/en-US/guide/getting-started/)
- TanStack Table v9: [API reference](https://tanstack.com/table/v9/docs/framework/react/reference/index), [docs](https://tanstack.com/table/v9/docs/framework/react/quick-start)
- Sonner v2: [API reference](https://sonner.emilkowal.ski/toast), [docs](https://sonner.emilkowal.ski/getting-started)

## Install

```bash
npx shadcn@latest add @reui/solution-inventory-1
```

## About Inventory blocks

### When to use

- Stock overview and ledger pages: KPI tiles, a stock health bar and a filterable SKU table
- A low stock reorder queue, or a purchase order received line by line from its supplier
- Product and order overlays: stock rules, variants and photos, order review, tracking or a shipping label

### When not to use

- A team overview of KPI tiles and charts where nothing tracks stock or SKUs: use the [Dashboard blocks](https://reui.io/blocks/application/dashboard.md)
- A side panel for a record other than a product, order or shipment: use the [Sheet blocks](https://reui.io/blocks/application/sheet.md)
- An activity or event history on its own, with no stock or shipment around it: use the [Timeline blocks](https://reui.io/blocks/application/timeline.md)

### Agent notes

- Every block sets a `min-h-svh` wrapper with its own padding in page.tsx or its root component; drop it when the block mounts inside your app layout
- No block fetches or saves anything: actions set local state, fire a sonner `toast`, link to a page anchor or have no handler, so wire each to your API

Every ReUI item has a twin like this one; the index is https://reui.io/llms.txt. Agents with the ReUI MCP (https://reui.io/docs/mcp) get the same guidance from the getters named above.
