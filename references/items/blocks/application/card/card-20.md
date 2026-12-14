# Help Center Guides block

> Help center guide cards grid with colored icon badge and bordered article link list

Three-up help center grid where each ReUI Frame card pairs a colored icon badge, title, and summary with a bordered list of guide links carrying arrow icons. Docs hub, knowledge base, resource directory. Built with ReUI Frame and shadcn Item.

- Type: Pro block
- Category: [Card](https://reui.io/blocks/application/card.md)
- Page: https://reui.io/blocks/application/card/card-20
- MCP: `get_block("card-20")`
- Built with: Frame, Item
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

Help topic cards that each end in a bordered list of 2 guide links with arrow icons

## Agent notes

- Replace `CARDS` in data.tsx; `guides` entries carry only a `label`, so add URLs for them and the title, whose anchors point at a hash
- The `link` field on every `CARDS` entry is never rendered; drop it from `ICard` or show it

## When not to use

- Help topics that each need a longer blurb under one linked title, with no sub links: use [Resource Hub Cards](https://reui.io/blocks/application/card/card-39.md) (`get_block("card-39")`)
- Common questions whose answers open in place on a help page: use the [FAQ blocks](https://reui.io/blocks/marketing/faq.md)

## Install

```bash
npx shadcn@latest add @reui/card-20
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
