# Integration Connector block

> Integration Cards with Brand Logo, Connector Diagram, and Tier Badge over a Dotted Backdrop

Integration cards pairing a brand logo (Resend, PayPal, Supabase) with flanking icons on a dashed connector line over a dotted canvas, plus a title link, tier Badge, and blurb. ReUI Frame, Badge, shadcn Item. Marketplace, connectors, plugins.

- Type: Pro block
- Category: [Card](https://reui.io/blocks/application/card.md)
- Page: https://reui.io/blocks/application/card/card-5
- MCP: `get_block("card-5")`
- Built with: Badge, Frame, Item
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

Integration tiles where a brand logo sits on a dashed connector between 2 icons, with a plan tier badge

## Agent notes

- Replace `CARDS` in data.tsx; each entry sets a `logo`, a `leftIcon`, a `rightIcon` and a Badge `variant` for its tier
- Each integration title is an anchor whose `href` is #, so link it to that integration's setup page
- `CardDotField` is a client canvas that repaints on resize and whenever the html element's `class` or `style` changes

## When not to use

- An editable workflow whose steps connect, move and open in an inspector: use the [Flow blocks](https://reui.io/blocks/application/flow.md)
- One marketplace app with an install state, user avatars and a guide button: use [Installed Integration](https://reui.io/blocks/application/card/card-16.md) (`get_block("card-16")`)

## Install

```bash
npx shadcn@latest add @reui/card-5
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
