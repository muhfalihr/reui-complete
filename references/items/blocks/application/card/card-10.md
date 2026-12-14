# Report Updates block

> Color-tinted stacked Frame cards with date header, actions menu, and category badges

Responsive card grid of pastel stacked Frames, each with an uppercase date, ReUI Frame and Badge plus shadcn DropdownMenu, Button, and Separator. For reports, updates, announcements, and activity feeds.

- Type: Pro block
- Category: [Card](https://reui.io/blocks/application/card.md)
- Page: https://reui.io/blocks/application/card/card-10
- MCP: `get_block("card-10")`
- Built with: Badge, Button, Dropdown Menu, Frame, Separator
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

Pastel tinted report cards with an uppercase date header, an Edit and Duplicate menu and 3 topic badges

## Agent notes

- Replace `CARDS` in data.tsx; every `titleHref` is a placeholder link, and `frameBg` and `headerTextColor` hold each card's tint classes
- The Edit and Duplicate `DropdownMenuItem` entries in `CardItem` have no handler; wire them to your own report actions

## When not to use

- Shop items with a photo, color swatches and a wishlist toggle: use [Stacked Panel Grid](https://reui.io/blocks/ecommerce/product-grid/product-grid-2.md) (`get_block("product-grid-2")`)
- Short info tiles under an icon label header that each end in a source link: use [Source Link Cards](https://reui.io/blocks/application/card/card-18.md) (`get_block("card-18")`)

## Install

```bash
npx shadcn@latest add @reui/card-10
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
