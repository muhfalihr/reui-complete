# Installed Integration block

> Dark integration app card with patterned header, status badge, ellipsis menu and avatar group

Integration card for app marketplaces: patterned dark header with status Badge and ellipsis DropdownMenu, brand logo, title, description, user AvatarGroup and full-width outline Button. Uses ReUI Frame, Badge with shadcn Avatar, Button, DropdownMenu.

- Type: Pro block
- Category: [Card](https://reui.io/blocks/application/card.md)
- Page: https://reui.io/blocks/application/card/card-16
- MCP: `get_block("card-16")`
- Built with: Avatar, Badge, Button, Dropdown Menu, Frame
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

An installed integration tile under a dark dotted header band, with a Live badge, user avatars and a guide button

## Agent notes

- Everything is hardcoded in `CardItem`: the LeadForge CRM name, the `Binance` logo, both badges, the blurb and `AttendeeGroup` portraits
- The Integration Guide `Button` and the Edit and Copy link `DropdownMenuItem` entries have no handler
- `CardItem` pins the `Frame` to `w-80` on `bg-zinc-950`, so the header band stays dark even in light theme

## When not to use

- A gallery of apps that each connect or disconnect with a toggle switch: use [Integrations Gallery](https://reui.io/blocks/application/settings/settings-13.md) (`get_block("settings-13")`)
- A directory of apps in rows, each with its own Connect button and a See All footer: use [Integrations Directory](https://reui.io/blocks/application/list/list-8.md) (`get_block("list-8")`)

## Install

```bash
npx shadcn@latest add @reui/card-16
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
