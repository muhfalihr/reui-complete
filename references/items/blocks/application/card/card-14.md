# Delivery Tracking block

> Delivery tracking card with icon-labeled detail rows, status badge, header menu, and notes section

Single order delivery card showing address, ETA, and tracking number as icon rows with a Home badge, a notes block, and a header actions menu. Built with ReUI Frame and Badge plus shadcn Item, DropdownMenu, Button. Order tracking, shipment status.

- Type: Pro block
- Category: [Card](https://reui.io/blocks/application/card.md)
- Page: https://reui.io/blocks/application/card/card-14
- MCP: `get_block("card-14")`
- Built with: Badge, Button, Dropdown Menu, Frame, Item
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

One shipment's delivery address with a Home badge, a timing row, a tracking number and a driver proof of delivery note

## Agent notes

- Replace `DELIVERY_DETAILS` in data.tsx; each `content` row picks an icon by `rowIcons` key and may add `secondary` text or a `badge`
- The Delivery Notes copy is hardcoded in `CardItem`, not read from `DELIVERY_DETAILS`; move it into your data
- The Edit and Copy link `DropdownMenuItem` entries in the Delivery Details header have no handler

## When not to use

- Order totals listed as rows, each value with an up or down trend badge: use [Order KPI List](https://reui.io/blocks/application/list/list-1.md) (`get_block("list-1")`)
- A dated history of status events with one marker per step: use the [Timeline blocks](https://reui.io/blocks/application/timeline.md)

## Install

```bash
npx shadcn@latest add @reui/card-14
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
