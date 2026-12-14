# Customer Profile block

> Profile card with verified name, online badge, team avatar group, stats row, and connect button

Profile card with avatar, online status badge, verified name, company and email, team avatar group, 3-column stats row, and a Connected button. ReUI Frame with shadcn Avatar, AvatarGroup, Item, Separator, Button. For team, contact, or account cards.

- Type: Pro block
- Category: [Card](https://reui.io/blocks/application/card.md)
- Page: https://reui.io/blocks/application/card/card-42
- MCP: `get_block("card-42")`
- Built with: Avatar, Button, Frame, Item, Separator
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

A customer profile with an online avatar badge, verified check, team avatars, an order stats strip and Connected state

## Agent notes

- Replace `PROFILE`, `TEAM` and `STATS` at the top of card.tsx; a `TEAM` member with an empty `src` shows initials only
- The `AvatarBadge` online dot and the verified check always render; gate both on real presence and verification data
- The footer `Button` always reads Connected and has no click handler; drive its label and action from your connection state

## When not to use

- A settings page where a person edits their own photo, name, email and time zone: use the [Profile blocks](https://reui.io/blocks/application/profile.md)
- A contributor with a cover banner, a location line and a scrolling project rail: use [Contributor Portfolio](https://reui.io/blocks/application/card/card-43.md) (`get_block("card-43")`)

## Install

```bash
npx shadcn@latest add @reui/card-42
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
