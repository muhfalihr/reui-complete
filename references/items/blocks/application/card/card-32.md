# Compliance Strip block

> Horizontal stats summary card with labeled metric columns, status icons, and a team avatar group

Single-row summary splitting metrics across divided columns, each with a colored status icon, value, and unit, plus an overflow team avatar column. Built with ReUI Frame and shadcn Avatar, AvatarGroup. For compliance, security, or KPI overview cards.

- Type: Pro block
- Category: [Card](https://reui.io/blocks/application/card.md)
- Page: https://reui.io/blocks/application/card/card-32
- MCP: `get_block("card-32")`
- Built with: Avatar, Frame
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

A horizontal compliance strip of ratio metrics such as 42 of 73 controls, with status icons and a team column

## Agent notes

- Replace `APPLICATION_CARD` in data.tsx; each `value` packs a percent and a count into one string, with the total in `note`
- Status colors are fixed classes on each `icon`, such as `text-green-600`, so they never follow the ratio
- The Team column draws 3 hardcoded Unsplash portraits and a +1 `AvatarGroupCount` in card-item.tsx; feed it from your members

## When not to use

- New against returning counts as a progress bar and a segmented meter with a range filter: use [Leads Overview](https://reui.io/blocks/application/stats/stats-4.md) (`get_block("stats-4")`)
- A single record with a status dot, a domain badge and an elapsed time column: use [Application Summary](https://reui.io/blocks/application/card/card-27.md) (`get_block("card-27")`)

## Install

```bash
npx shadcn@latest add @reui/card-32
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
