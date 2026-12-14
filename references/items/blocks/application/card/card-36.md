# Sales Outreach Counters block

> KPI stat card grid with big metric over label and a masked dot-grid backdrop

Responsive container-query grid of compact KPI stat cards, each pairing a large metric value with a muted label over a masked dot-grid pattern. Built on ReUI Frame and FramePanel for dashboards, analytics, and metrics overviews.

- Type: Pro block
- Category: [Card](https://reui.io/blocks/application/card.md)
- Page: https://reui.io/blocks/application/card/card-36
- MCP: `get_block("card-36")`
- Built with: Frame
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

Sales outreach counters with the bold figure first and the muted label under it, on a dot grid

## Agent notes

- Replace `CARDS` in data.tsx with your own `title` and `total` pairs; each `total` renders as typed, with no number formatting
- `CardGrid` keys each `CardItem` by its array index, so key by a stable id once the tiles come from live data

## When not to use

- The label read before its figure, with the dot texture in the top right corner: use [Deal Invoice Tiles](https://reui.io/blocks/application/card/card-35.md) (`get_block("card-35")`)
- Counts that each need an up or down delta against last month: use [Stats Overview](https://reui.io/blocks/application/stats/stats-1.md) (`get_block("stats-1")`)

## Install

```bash
npx shadcn@latest add @reui/card-36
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
