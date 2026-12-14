# Product Stock Planner block

> Stock Planner

Stock planner sheet: a wide right-anchored sheet built on the sheet-6 shell. Header carries title, product name + Live badge, SKU/created/updated meta, and the Customer View / Remove / Edit Product action cluster. Scrollable two-column body pairs left-side Inventory KPIs, an Analytics card with two sparkline area charts, and a Variants table (size/color/price/availability/on-hand) with a right-side product gallery + thumbnails + spec list (category, fit, color swatches, sizes, star rating + reviews).

- Type: Pro block
- Category: [Inventory](https://reui.io/blocks/solutions/inventory.md)
- Page: https://reui.io/blocks/solutions/inventory/solution-inventory-7
- MCP: `get_block("solution-inventory-7")`
- Built with: Badge, Button, Chart, Frame, Rating, Scroll Area, Separator, Sheet, Table
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

One product's gallery with thumbnails, color swatches, EU, US and UK sizes and star rating beside a variants table and sales sparklines

## Agent notes

- `PRODUCT`, `INVENTORY_STATS`, `ANALYTICS` and `VARIANTS` in data.ts are sample data, and `salesPriceTrend` and `salesTrend` feed the sparklines
- Remove and Edit Product in `HeaderActions` have no handler, and Customer View and Manage Variants only link to page anchors
- `StockPlannerSheet` starts with `open` true and brings its own Open Stock Planner trigger; lift the state to open it from a row

## When not to use

- A shopper facing page with an image gallery, size picker and reviews: use [Size Picker Detail](https://reui.io/blocks/ecommerce/product-detail/product-detail-1.md) (`get_block("product-detail-1")`)
- Creating a catalog entry with image upload, pricing and collections: use [New Product Form](https://reui.io/blocks/application/form/form-12.md) (`get_block("form-12")`)

## Third-party libraries

- Recharts v3: [API reference](https://recharts.github.io/en-US/api/), [docs](https://recharts.github.io/en-US/guide/getting-started/)

## Install

```bash
npx shadcn@latest add @reui/solution-inventory-7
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
