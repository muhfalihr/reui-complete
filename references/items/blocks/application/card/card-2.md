# Feature Highlights block

> Feature highlights grid of icon-tile cards with a faded dot-pattern background

Container-query feature cards that scale from one to four columns, each pairing a bordered icon tile, linked title, and muted blurb over a dotted backdrop. ReUI Frame, shadcn Item. For benefits, services, capabilities sections.

- Type: Pro block
- Category: [Card](https://reui.io/blocks/application/card.md)
- Page: https://reui.io/blocks/application/card/card-2
- MCP: `get_block("card-2")`
- Built with: Frame, Icon Tile
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

Feature tiles with an elevated icon, a linked title and a one line blurb over a faded dot pattern

## Agent notes

- Replace the 4 `CARDS` in data.tsx with your own feature titles, blurbs and icons
- Each feature title in `CardItem` is an anchor whose `href` is #; link it to the feature page or render plain text

## When not to use

- One glyph in a raised square, with no title, blurb or grid around it: use [Icon Tile](https://reui.io/components/icon-tile.md) (`get_component("icon-tile")`)
- Shortcut tiles that each end in a chevron action link such as View Orders: use [Shortcut Launcher](https://reui.io/blocks/application/card/card-17.md) (`get_block("card-17")`)

## Install

```bash
npx shadcn@latest add @reui/card-2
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
