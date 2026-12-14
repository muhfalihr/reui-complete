# Partner Showcase block

> Two-column card grid with link title, description, and a row of bordered logo chips

Showcase sponsors, affiliates, or integration partners: each card pairs a hover link heading and muted description with a wrap of bordered brand logo badges. Built with ReUI Frame and shadcn Item.

- Type: Pro block
- Category: [Card](https://reui.io/blocks/application/card.md)
- Page: https://reui.io/blocks/application/card/card-13
- MCP: `get_block("card-13")`
- Built with: Frame, Item
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

Partner groups such as sponsors and affiliates, each a title, a blurb and a row of 4 bordered logo chips

## Agent notes

- Replace `CARDS` in data.tsx; each group's `logos` are brand SVG components such as `Supabase` and `Redis` from components/ui/svgs
- The group title link in `CardItem` hardcodes an empty `href`, and `ICard` has no link field; add one per group
- Each logo chip is `aria-hidden` with no name or link; add a label or anchor when partners must be named or clickable

## When not to use

- A logo wall where every brand gets its own tile above a linked name: use [Brand Logo Grid](https://reui.io/blocks/application/card/card-1.md) (`get_block("card-1")`)
- An integrations picker where every row has its own add button: use [Capability Modules](https://reui.io/blocks/application/list/list-9.md) (`get_block("list-9")`)

## Install

```bash
npx shadcn@latest add @reui/card-13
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
