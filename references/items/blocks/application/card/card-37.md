# Company Snapshot block

> Compact KPI stat tile grid with muted labels and green metric icons

Responsive 3-column grid of compact KPI tiles, each a muted label over a green icon plus bold metric value (MRR, revenue, growth). Built on ReUI Frame and FramePanel for stats summaries, metric cards, company snapshots.

- Type: Pro block
- Category: [Card](https://reui.io/blocks/application/card.md)
- Page: https://reui.io/blocks/application/card/card-37
- MCP: `get_block("card-37")`
- Built with: Frame
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

A 6 tile company snapshot of MRR, revenue, customers, growth, order value and founding date with green icons

## Agent notes

- Replace `CARDS` in data.tsx; `total` is free text, from $210.5k to a range such as 150-500 or a date such as Nov 2018
- Each `FramePanel` is fixed at 180px wide while the grid goes 3 across at the viewport md breakpoint, so the tiles overlap in a narrow container
- `CardItem` paints every icon `text-green-600` over the `text-muted-foreground` set in `CARDS`, so a falling metric still reads green

## When not to use

- Metrics stacked in rows, each with a trend badge and a details button: use [Order KPI List](https://reui.io/blocks/application/list/list-1.md) (`get_block("list-1")`)
- Figures that each carry a trend badge and a reporting date range: use [Analytics Overview](https://reui.io/blocks/application/stats/stats-8.md) (`get_block("stats-8")`)

## Install

```bash
npx shadcn@latest add @reui/card-37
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
