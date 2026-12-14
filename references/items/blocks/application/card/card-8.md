# Service Status Tiles block

> Service status card grid with icon box, linked title, color-coded status dot and timestamp

Three-column grid of status cards, each pairing an icon box, a linked title, a color-coded status dot and label (Online, Synced, Idle) and a timestamp on a dot-pattern panel. ReUI Frame, shadcn Item. For infrastructure and uptime monitoring.

- Type: Pro block
- Category: [Card](https://reui.io/blocks/application/card.md)
- Page: https://reui.io/blocks/application/card/card-8
- MCP: `get_block("card-8")`
- Built with: Frame, Item
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

Service health tiles with an icon box, a colored status dot and label, and a last backup or run time

## Agent notes

- Replace `CARDS` in data.tsx; each `status` needs its own `statusBg` and `statusText` classes or the dot and label lose color
- `timestamp` is a fixed string such as Last backup 10 mins ago; derive it from each service's last backup or run
- Each service title is an anchor whose `href` is #, so point it at that service's detail page

## When not to use

- Scheduled jobs or deploys with a run history and a detail sheet per item: use the [Dev Ops blocks](https://reui.io/blocks/solutions/dev-ops.md)
- Support figures such as open tickets, each a count and a status badge: use [Support Metrics](https://reui.io/blocks/application/stats/stats-12.md) (`get_block("stats-12")`)

## Install

```bash
npx shadcn@latest add @reui/card-8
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
