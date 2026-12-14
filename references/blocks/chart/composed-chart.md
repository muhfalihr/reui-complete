# Shadcn Composed Chart blocks

> Composed charts that mix bars, lines and areas on one axis: liquidity flows, sales against a goal, cashflow, margin and a canary rollback.

- Type: Pro blocks (Charts)
- Page: https://reui.io/blocks/chart/composed-chart
- Blocks: 6
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## When to use

- A measure in bars and a line on one time axis, against its goal or limit, such as sales or latency
- Cash or liquidity flowing in and out by period, over the balance those flows add up to
- Revenue per sales region on a dotted world map, switched by customer segment from the header

## When not to use

- One volume series alone, with no goal or baseline to compare against: use the [Area Chart blocks](https://reui.io/blocks/chart/area-chart.md)
- Two or more series drawn only as strokes across shared time buckets: use the [Line Chart blocks](https://reui.io/blocks/chart/line-chart.md)

## Agent notes

- All but chart-56, an SVG map, plot in a recharts `ComposedChart` in `ChartContainer`; a new series is one more `Bar`, `Area` or `Line` child with a `dataKey`

## Third-party libraries

- Sonner v2: [API reference](https://sonner.emilkowal.ski/toast), [docs](https://sonner.emilkowal.ski/getting-started), used by 6 of 6 blocks
- Recharts v3: [API reference](https://recharts.github.io/en-US/api/), [docs](https://recharts.github.io/en-US/guide/getting-started/), used by 5 of 6 blocks
- Motion v12: [API reference](https://motion.dev/docs/react-motion-component), [docs](https://motion.dev/docs/react), used by 1 of 6 blocks (the docs follow the latest Motion, with no React API break since v12)

## Blocks

- [Liquidity Flows](https://reui.io/blocks/chart/composed-chart/chart-19.md): Lending pool liquidity chart with asset-stacked supply, withdrawals below zero and a TVL lane. Best for daily, weekly or monthly supply stacked by asset over withdrawals below zero, with the TVL those flows add up to drawn in a lane above.
- [Sales vs Goal](https://reui.io/blocks/chart/composed-chart/chart-20.md): Sales vs goal line chart with an attainment and YTD tooltip, quarter close marker and accent picker. Best for closed sales against a monthly goal and last year, with attainment, both deltas and the running year to date in the tooltip.
- [Cashflow Trend](https://reui.io/blocks/chart/composed-chart/chart-21.md): Cashflow composed chart with a balance panel, in and out columns, net flow dots and a waterfall. Best for operating cash in, out and net by month or quarter, as flows or a waterfall bridge, with the balance over a reserve floor.
- [Operating Margin](https://reui.io/blocks/chart/composed-chart/chart-36.md): Live operating margin chart with revenue and opex bars, a margin line, target and forecast. Best for the open month's revenue and expenses posting live against plan, the margin they leave, a target and a reprojected forecast.
- [Canary Rollback](https://reui.io/blocks/chart/composed-chart/chart-37.md): Canary latency chart with stacked baseline and regression columns, breach stats and a rollback track. Best for a post-incident read of one rolled-back release: how much latency it added per sample over the old version, and how far past the limit.
- [Revenue Map](https://reui.io/blocks/chart/composed-chart/chart-56.md): Dotted world map of revenue by sales region with hot spots and revenue per account. Best for revenue per sales region on a dotted world map, switched by customer segment, with the top regions and revenue per account under it.

Every ReUI item has a twin like this one; the index is https://reui.io/llms.txt. Agents with the ReUI MCP (https://reui.io/docs/mcp) get the same guidance from the getters named above.
