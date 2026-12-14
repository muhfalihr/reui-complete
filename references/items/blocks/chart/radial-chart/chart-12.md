# Inflows Gauge block

> Cash inflows radial day clock with source spokes and a source-stacked target ring

Every day of the period as a spoke stacked by source, last period as ghost spokes, and a target ring of settled arcs per source plus cash in transit, with a pace bead, forecast figures and a source list. ReUI Frame, IconTile, Badge.

- Type: Pro block
- Category: [Radial Chart](https://reui.io/blocks/chart/radial-chart.md)
- Page: https://reui.io/blocks/chart/radial-chart/chart-12
- MCP: `get_block("chart-12")`
- Built with: Badge, Button, Button Group, Dialog, Dropdown Menu, Empty, Field, Frame, Icon Tile, Input Group, Select, Skeleton, Spinner, Tooltip
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

One period's inflows as a radial day clock of source spokes, inside a target ring stacked by source with a pace bead

## Agent notes

- Replace `dayInflow` in inflow-view.ts with your ledger; `bucketsOf` and `figuresOf` turn it into spokes, the ring, pace and forecast
- Each source's `lag` decides when its cash settles; a new source needs a `SOURCES` entry, a `PROFILES` row and its `SOURCE_TONE` classes
- `onRefresh` and `onTargetChange` on `Chart` are the seams: refetch the bank feed and persist a saved target there

## When not to use

- Several service meters side by side, each with its own delta: use [API Health](https://reui.io/blocks/chart/radial-chart/chart-8.md) (`get_block("chart-8")`)
- Error budgets for several objectives as concentric rings: use [Error Budgets](https://reui.io/blocks/chart/radial-chart/chart-7.md) (`get_block("chart-7")`)

## Third-party libraries

- Sonner v2: [API reference](https://sonner.emilkowal.ski/toast), [docs](https://sonner.emilkowal.ski/getting-started)

## Install

```bash
npx shadcn@latest add @reui/chart-12
```

## About Radial Chart blocks

### When to use

- Error budget left per SLO objective as concentric rings beside burn rate and status
- A row of round meters, one per API or service metric, each with a trend delta
- Cash settled over a period on a radial day clock against a target ring

### When not to use

- Several sources sharing one total, read as slices of a ring: use the [Pie Chart blocks](https://reui.io/blocks/chart/pie-chart.md)
- A capacity or allocation meter laid out as straight segments in a row: use the [Stats blocks](https://reui.io/blocks/application/stats.md)

### Agent notes

- chart-7 draws concentric rings with recharts `RadialBarChart`, chart-8 builds each gauge from SVG `line` ticks, and chart-12 draws its day clock as plain SVG

Every ReUI item has a twin like this one; the index is https://reui.io/llms.txt. Agents with the ReUI MCP (https://reui.io/docs/mcp) get the same guidance from the getters named above.
