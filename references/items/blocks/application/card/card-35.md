# Deal Invoice Tiles block

> KPI stat card grid with metric label, large value, and halftone dot-pattern backdrop

Responsive grid of compact metric cards, each pairing a muted label with a bold value over a masked halftone dot pattern. Built on the ReUI Frame and FramePanel. For dashboard KPI tiles, stats overview, and analytics summary cards.

- Type: Pro block
- Category: [Card](https://reui.io/blocks/application/card.md)
- Page: https://reui.io/blocks/application/card/card-35
- MCP: `get_block("card-35")`
- Built with: Frame
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

Deal and invoice tiles with only a muted label above a bold figure, on a halftone dot pattern

## Agent notes

- Replace `CARDS` in data.tsx; each `total` is a display string, and the sample $14,9M has a comma where its decimal point belongs
- `CardGrid` steps from 1 to 2 to 4 columns on the width of its own `Frame`, so the tiles reflow inside a sidebar or a narrow panel

## When not to use

- A whole fulfillment overview with a capacity meter and an exception queue under the tiles: use [Fulfillment Exceptions](https://reui.io/blocks/application/dashboard/dashboard-1.md) (`get_block("dashboard-1")`)
- Solid color tiles that compare each figure with last month: use [KPI Scorecard](https://reui.io/blocks/application/stats/stats-2.md) (`get_block("stats-2")`)

## Install

```bash
npx shadcn@latest add @reui/card-35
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
