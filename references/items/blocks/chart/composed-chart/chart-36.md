# Operating Margin block

> Live operating margin chart with revenue and opex bars, a margin line, target and forecast

Fiscal year P&L posting live: revenue and opex columns fill as ledger entries land, the operating margin line glides against a dashed target, forecast months reproject and YTD stats roll. Live or Paused, sync, CSV export. ReUI Frame, Recharts.

- Type: Pro block
- Category: [Composed Chart](https://reui.io/blocks/chart/composed-chart.md)
- Page: https://reui.io/blocks/chart/composed-chart/chart-36
- MCP: `get_block("chart-36")`
- Built with: Badge, Button, Button Group, Chart, Dropdown Menu, Empty, Frame, Icon Tile, Kbd, Skeleton, Spinner, Toggle Group, Tooltip
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

The open month's revenue and expenses posting live against plan, the margin they leave, a target and a reprojected forecast

## Agent notes

- Replace `MONTHS` (USD thousands); `OPEN_MONTH`, `AS_OF` and `OPENING_POSTED` place the live month, `PRIOR_YTD` and `PRIOR_LATE` feed vs last year
- `SNAPSHOTS` in ledger-feed.ts is a seeded stand-in for your ledger stream; totals, margins and projections all derive from its entries
- `downloadCsv`, `copyData` and `copySummary` export the plotted periods and a live summary; Live, Sync and the P, R, F and T shortcuts drive only local state

## When not to use

- Cash in and out by month with a running balance, a reserve floor and a waterfall: use [Cashflow Trend](https://reui.io/blocks/chart/composed-chart/chart-21.md) (`get_block("chart-21")`)
- One quarter's revenue split into cost and profit flows: use [Revenue Flow](https://reui.io/blocks/chart/sankey-chart/chart-48.md) (`get_block("chart-48")`)

## Third-party libraries

- Recharts v3: [API reference](https://recharts.github.io/en-US/api/), [docs](https://recharts.github.io/en-US/guide/getting-started/)
- Motion v12: [API reference](https://motion.dev/docs/react-motion-component), [docs](https://motion.dev/docs/react) (the docs follow the latest Motion, with no React API break since v12)
- Sonner v2: [API reference](https://sonner.emilkowal.ski/toast), [docs](https://sonner.emilkowal.ski/getting-started)

## Install

```bash
npx shadcn@latest add @reui/chart-36
```

## About Composed Chart blocks

### When to use

- A measure in bars and a line on one time axis, against its goal or limit, such as sales or latency
- Cash or liquidity flowing in and out by period, over the balance those flows add up to
- Revenue per sales region on a dotted world map, switched by customer segment from the header

### When not to use

- One volume series alone, with no goal or baseline to compare against: use the [Area Chart blocks](https://reui.io/blocks/chart/area-chart.md)
- Two or more series drawn only as strokes across shared time buckets: use the [Line Chart blocks](https://reui.io/blocks/chart/line-chart.md)

### Agent notes

- All but chart-56, an SVG map, plot in a recharts `ComposedChart` in `ChartContainer`; a new series is one more `Bar`, `Area` or `Line` child with a `dataKey`

Every ReUI item has a twin like this one; the index is https://reui.io/llms.txt. Agents with the ReUI MCP (https://reui.io/docs/mcp) get the same guidance from the getters named above.
