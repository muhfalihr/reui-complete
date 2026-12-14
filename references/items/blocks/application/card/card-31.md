# Audience Reach Stats block

> KPI stat cards in a responsive grid with faded line-grid backgrounds and glossy colored icon tiles

Four-up metric cards showing a big number, label, and a colored icon tile over a masked square-mesh grid pattern. Built on ReUI Frame and FramePanel. For dashboards, analytics overviews, and KPI stat summaries.

- Type: Pro block
- Category: [Card](https://reui.io/blocks/application/card.md)
- Page: https://reui.io/blocks/application/card/card-31
- MCP: `get_block("card-31")`
- Built with: Frame
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

Audience reach cards for followers, stars and downloads: a glossy color icon tile above a large figure and label

## Agent notes

- Each figure sits in `title` and its label in `description`, and `title` is also the React key, so 2 equal figures collide
- `iconBg` sets each tile color and `iconStipple` adds the dot texture meant for the dark tiles; set both per entry in `CARDS`
- Sample icons do not fit their metrics, such as `LinkIcon` for followers and `ShieldIcon` for downloads, so pick your own

## When not to use

- Ticket, resolution and satisfaction figures that each end in a status badge: use [Support Metrics](https://reui.io/blocks/application/stats/stats-12.md) (`get_block("stats-12")`)
- Metric tiles with a status badge and an Edit, Copy link and Delete menu: use [Logistics KPI Tiles](https://reui.io/blocks/application/card/card-30.md) (`get_block("card-30")`)

## Install

```bash
npx shadcn@latest add @reui/card-31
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
