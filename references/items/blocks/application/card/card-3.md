# Investor Profile block

> Investor profile card with availability badge, stats strip, and ranked funding sources list

Investor profile card: avatar, name, status badge, three-column stats strip, and a ranked funding sources list with colored icon tiles and amounts. ReUI Frame, Badge plus shadcn Item, AspectRatio, Button. For fundraising, VC, fund directory cards.

- Type: Pro block
- Category: [Card](https://reui.io/blocks/application/card.md)
- Page: https://reui.io/blocks/application/card/card-3
- MCP: `get_block("card-3")`
- Built with: Badge, Button, Frame, Icon Tile, Item, Separator
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

A fundraising contact: photo tile, deal, ticket and fund size stats, 3 funding sources with amounts and a proposal button

## Agent notes

- Replace `PROFILE`, `STATS` and `FUNDING_SOURCES` in data.tsx; `avatarSrc` loads a remote Unsplash photo
- The Send Funding Proposal `Button` has no click handler; wire it to your proposal form or mail flow
- `PROFILE.status` always renders in a `success-light` Badge with a check icon; map closed or paused states to another variant

## When not to use

- A customer or teammate profile with team avatars and a connection state: use [Customer Profile](https://reui.io/blocks/application/card/card-42.md) (`get_block("card-42")`)
- Metric rows with icon tiles and up or down trend badges, with no person attached: use [Order KPI List](https://reui.io/blocks/application/list/list-1.md) (`get_block("list-1")`)

## Install

```bash
npx shadcn@latest add @reui/card-3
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
