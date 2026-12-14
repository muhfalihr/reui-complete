# Detail Fact Tiles block

> Detail stat card grid with label, value, and swappable logo, badge, or avatar group accent

Responsive grid of compact detail cards, each with a labeled value plus a trailing brand logo, status Badge, or stacked Avatar group. Uses ReUI Frame, Badge and shadcn Avatar. For dashboards, company, profile, and metric cards.

- Type: Pro block
- Category: [Card](https://reui.io/blocks/application/card.md)
- Page: https://reui.io/blocks/application/card/card-7
- MCP: `get_block("card-7")`
- Built with: Avatar, Badge, Frame
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

Fact tiles for a company, endpoint, session and social handle, with an optional logo, Running badge or avatars

## Agent notes

- Replace `CARDS` in data.tsx; a `primaryHref` turns the value into a link and a null `bottom` drops the accent
- `BottomEl` hardcodes the Running `Badge` and 3 Unsplash avatars with a +1 count, so pass them in to vary them per card
- A `bottomLogo` renders only when it is a key of `LOGOS`, which maps `HotmartLogo` alone

## When not to use

- Numeric KPIs that each carry a trend delta against a prior period: use the [Stats blocks](https://reui.io/blocks/application/stats.md)
- A person with a verified name, team avatars and order figures: use [Customer Profile](https://reui.io/blocks/application/card/card-42.md) (`get_block("card-42")`)

## Install

```bash
npx shadcn@latest add @reui/card-7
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
