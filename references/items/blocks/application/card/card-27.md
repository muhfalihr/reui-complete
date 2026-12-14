# Application Summary block

> Horizontal application summary card with labeled metadata columns, status dot, and team avatar group

Single-row record card with details in labeled columns (created, status, mobile, email, domain, team), a green status dot, info Badge, and overflow avatar group on a faded dot grid. ReUI Frame, Badge, shadcn Avatar group. Account summary row.

- Type: Pro block
- Category: [Card](https://reui.io/blocks/application/card.md)
- Page: https://reui.io/blocks/application/card/card-27
- MCP: `get_block("card-27")`
- Built with: Avatar, Badge, Frame
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

A horizontal record row with a Ready status dot, a domain with a Main badge, timing and a team avatar stack

## Agent notes

- `mobile` and `email` in `APPLICATION_CARD` hold a 49s timing and a Preview label, and `mobileNote` prints twice; rename them with each `Column` label
- The status dot is always `bg-green-600` and the badge always reads Main, so key both off `status` and `domainBadge`
- Team avatars are 3 hardcoded Unsplash URLs plus a literal +1 `AvatarGroupCount` in card-item.tsx, not fields of `APPLICATION_CARD`

## When not to use

- Several ratio metrics side by side, each with a colored status icon and a total: use [Compliance Strip](https://reui.io/blocks/application/card/card-32.md) (`get_block("card-32")`)
- A job applicant row with copy buttons on phone and email and a skills column: use [Applicant Record](https://reui.io/blocks/application/card/card-9.md) (`get_block("card-9")`)

## Install

```bash
npx shadcn@latest add @reui/card-27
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
