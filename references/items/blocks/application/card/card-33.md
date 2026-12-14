# Inventory Counters block

> Inventory stat card grid with gradient icon badge, dotted backdrop, and per-card actions menu

Responsive four-up grid of inventory stat cards, each with a gradient icon badge, dotted backdrop, linked title, value, and an ellipsis menu (Edit, Copy link, Delete). Uses ReUI Frame, shadcn DropdownMenu, Item, Button. Dashboard KPIs and stats.

- Type: Pro block
- Category: [Card](https://reui.io/blocks/application/card.md)
- Page: https://reui.io/blocks/application/card/card-33
- MCP: `get_block("card-33")`
- Built with: Button, Dropdown Menu, Frame, Item
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

Inventory counters with a black glossy icon tile, a linked title over a per unit count and a 3 item actions menu

## Agent notes

- Replace `CARDS` in data.tsx; each count is the `description` string such as 143/pkg, so join your figure and unit there
- Edit, Copy link and Delete are `DropdownMenuItem` entries with no handler; wire them and confirm Delete before it removes anything
- Each title in `CardItem` is an anchor whose `href` is #, so point it at the stock view behind that counter

## When not to use

- Tiles that also need a status or trend badge under each figure: use [Logistics KPI Tiles](https://reui.io/blocks/application/card/card-30.md) (`get_block("card-30")`)
- Reference notes that each cite a shortened source address under a summary: use [Source Link Cards](https://reui.io/blocks/application/card/card-18.md) (`get_block("card-18")`)

## Install

```bash
npx shadcn@latest add @reui/card-33
```

## About Card blocks

### When to use

- Rows and grids of KPI tiles, each a value and a label with an optional trend badge or icon
- Grids of small linked cards for features, setup steps, guides, integrations or partner logos
- One record or offer per card: a profile, applicant, delivery, meeting, job, asset price or promo

### When not to use

- A metric panel with a progress bar, a segmented gauge or supporting rows under the total: use the [Stats blocks](https://reui.io/blocks/application/stats.md)
- A KPI whose trend over time is plotted, with a period switcher or tooltips: use the [Area Chart blocks](https://reui.io/blocks/chart/area-chart.md)
- A whole overview page: a header, a row of KPI tiles, then a work list or trend panel: use the [Dashboard blocks](https://reui.io/blocks/application/dashboard.md)

### Agent notes

- Every block centers itself in a padded `min-h-svh` wrapper in page.tsx or its root component; remove it when the card goes inside your own page

Every ReUI item has a twin like this one; the index is https://reui.io/llms.txt. Agents with the ReUI MCP (https://reui.io/docs/mcp) get the same guidance from the getters named above.
