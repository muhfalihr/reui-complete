# Profile Stat Strip block

> Horizontal stat strip card with divided metric columns and a dotted accent cell

Horizontal KPI strip in a ReUI Frame: equal stat columns with bold value over muted label, hairline dividers, and a dotted-texture final cell. Profile or dashboard summary stats, metric row.

- Type: Pro block
- Category: [Card](https://reui.io/blocks/application/card.md)
- Page: https://reui.io/blocks/application/card/card-38
- MCP: `get_block("card-38")`
- Built with: Frame
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

A compact 4 column profile stat strip, value over label with hairline dividers and a dotted last cell

## Agent notes

- Replace the `metrics` of `CARDS` in data.tsx; an `accent` of dots puts the `CardDotPattern` texture behind that cell
- `CardItem` caps the strip at 464px with equal `flex-1` cells that never wrap, so widen it before adding a 5th metric

## When not to use

- A wide strip of ratios such as 42 of 73 controls with status icons and a team column: use [Compliance Strip](https://reui.io/blocks/application/card/card-32.md) (`get_block("card-32")`)
- A whole customer profile with an avatar, verified name and team around the figures: use [Customer Profile](https://reui.io/blocks/application/card/card-42.md) (`get_block("card-42")`)

## Install

```bash
npx shadcn@latest add @reui/card-38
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
