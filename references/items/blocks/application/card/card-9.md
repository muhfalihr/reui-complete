# Applicant Record block

> Applicant profile card with detail columns, copy-action contact fields, and skill badges

Horizontal candidate summary card: labeled columns for role, location, and contact with copy-icon buttons, plus a wrapped skill-badge row over a dot-pattern panel. ReUI Frame, Badge, shadcn Button. For ATS, recruiting, and applicant detail views.

- Type: Pro block
- Category: [Card](https://reui.io/blocks/application/card.md)
- Page: https://reui.io/blocks/application/card/card-9
- MCP: `get_block("card-9")`
- Built with: Badge, Button, Frame
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

A horizontal applicant record in labeled columns, with copy buttons on mobile and email and skill badges

## Agent notes

- Replace `APPLICATION_CARD` in data.tsx with the role, location, mobile, email and `skills` of your applicant
- The 2 Copy `Button` icons beside `data.mobile` and `data.email` have no click handler; wire them to the clipboard
- `IApplicationCard` has no name or avatar field, so the card never says who applied; add one if your view needs it

## When not to use

- A one row status record with a Ready dot, a domain badge and a team avatar stack: use [Application Summary](https://reui.io/blocks/application/card/card-27.md) (`get_block("card-27")`)
- A public page section where visitors reach the team by email or a short form: use the [Contact blocks](https://reui.io/blocks/marketing/contact.md)

## Install

```bash
npx shadcn@latest add @reui/card-9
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
