# Brand Logo Grid block

> Brand logo grid card with centered icon tile and linked name per company

Responsive grid of compact brand cards, each centering a company logo in a bordered tile over a linked name. ReUI Frame plus shadcn Item, ItemMedia. For integrations, partners, tech stack, or logo wall.

- Type: Pro block
- Category: [Card](https://reui.io/blocks/application/card.md)
- Page: https://reui.io/blocks/application/card/card-1
- MCP: `get_block("card-1")`
- Built with: Frame, Icon Tile
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

A logo only wall that runs 5 across, each brand centered in an inverse panel above its linked name

## Agent notes

- Replace `CARDS` in data.tsx; `RESEND_LOGO`, `OPENAI_LOGO` and `ANTHROPIC_LOGO` swap a light and a dark mark, while `Stripe` and `Supabase` use one
- Each brand name in `CardItem` is an anchor whose `href` is #, so point it at your partner or integration page

## When not to use

- Partner logos sorted into named groups, each with a heading and a short blurb: use [Partner Showcase](https://reui.io/blocks/application/card/card-13.md) (`get_block("card-13")`)
- Integration listings with a plan tier badge and a short pitch for each brand: use [Integration Connector](https://reui.io/blocks/application/card/card-5.md) (`get_block("card-5")`)

## Install

```bash
npx shadcn@latest add @reui/card-1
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
