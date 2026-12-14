# Wealth Overview block

> Finance KPI metric grid with delta badges, brand logo stacks and mini area sparklines

Finance overview KPI grid: net worth, portfolio, investments and cashflow cards with delta badges, brand logo stacks, and mini area-chart sparklines. Uses ReUI Frame and Badge plus shadcn Chart. For wealth, fintech, crypto dashboards.

- Type: Pro block
- Category: [Sparkline](https://reui.io/blocks/chart/sparkline.md)
- Page: https://reui.io/blocks/chart/sparkline/chart-5
- MCP: `get_block("chart-5")`
- Built with: Badge, Chart, Frame
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

A narrow 2 by 2 grid of finance cards with brand logo stacks on 2 of them and an edge to edge area sparkline in each

## Agent notes

- Replace `financeMetrics` in data.tsx; the tooltip prints raw `chartData` points, unitless numbers unrelated to `value` and `delta`
- Logos in `brands` import from @/components/ui/svgs, so swap them for your holdings; a card with no `brands` shows its `period` label instead

## When not to use

- A wide row of 3 tiles with colored icons and a 28 day period, without delta badges: use [KPI Trend Cards](https://reui.io/blocks/chart/sparkline/chart-15.md) (`get_block("chart-15")`)
- A whole retail revenue page with sparkline tiles above sales plots and an order queue: use [Retail Revenue](https://reui.io/blocks/application/dashboard/dashboard-7.md) (`get_block("dashboard-7")`)

## Third-party libraries

- Recharts v3: [API reference](https://recharts.github.io/en-US/api/), [docs](https://recharts.github.io/en-US/guide/getting-started/)

## Install

```bash
npx shadcn@latest add @reui/chart-5
```

## About Sparkline blocks

### When to use

- Rows of metric tiles, each pairing its value with a sparkline, a meter or a delta
- Health strips for cron jobs, SLOs or data syncs that open with KPI tiles and mini trends
- Metric lists where every row ends in a small trend and a change badge

### When not to use

- Plain KPI numbers that need only a delta badge, an actions menu or a progress bar: use the [Stats blocks](https://reui.io/blocks/application/stats.md)
- One metric that deserves a full width plot with axes and a tooltip: use the [Area Chart blocks](https://reui.io/blocks/chart/area-chart.md)
- A whole overview page that sets a header, summary tiles and a work list around its plots: use the [Dashboard blocks](https://reui.io/blocks/application/dashboard.md)

### Agent notes

- `Chart` takes no props and fetches nothing: every tile value and series comes from constants in the block's own folder

Every ReUI item has a twin like this one; the index is https://reui.io/llms.txt. Agents with the ReUI MCP (https://reui.io/docs/mcp) get the same guidance from the getters named above.
