# Contributor Portfolio block

> Profile card with cover banner, verified avatar, and horizontal project portfolio rail

Profile card with a desaturated cover banner, ring avatar with status badge and verified check, and a horizontal-scrolling portfolio rail of project thumbnails. Uses ReUI Frame, shadcn Avatar, ScrollArea, Button. For team or contributor profiles.

- Type: Pro block
- Category: [Card](https://reui.io/blocks/application/card.md)
- Page: https://reui.io/blocks/application/card/card-43
- MCP: `get_block("card-43")`
- Built with: Avatar, Button, Frame, Scroll Area
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

A contributor profile with a desaturated cover banner, verified name, View Profile button and a scrolling project rail

## Agent notes

- Replace `PROFILE`, `COVER_IMAGE` and `COLLECTIONS` in card.tsx; every photo and thumbnail is a remote Unsplash URL
- The cover div tones `COVER_IMAGE` down with grayscale and saturate classes; drop them to show a brand image in full color
- View Profile and Get in Touch are `Button` elements with no click handler, and each `COLLECTIONS` tile is an article with no link

## When not to use

- A grid of client projects, each with a share button and a due date countdown: use [Project Deadline Cards](https://reui.io/blocks/application/card/card-21.md) (`get_block("card-21")`)
- A customer with order totals, team avatars and a Connected state button: use [Customer Profile](https://reui.io/blocks/application/card/card-42.md) (`get_block("card-42")`)

## Third-party libraries

- Base UI v1: [API reference](https://base-ui.com/react/components), [docs](https://base-ui.com/react/overview/quick-start), [llms.txt](https://base-ui.com/llms.txt)

## Install

```bash
npx shadcn@latest add @reui/card-43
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
