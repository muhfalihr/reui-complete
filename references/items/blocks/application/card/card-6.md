# Numbered Setup Steps block

> Numbered setup-step card grid with ordinal labels and a responsive one to four column Frame layout

Onboarding or setup walkthrough showing numbered steps (0.1 to 0.4) as titled, hover-linked cards in a responsive container-query grid that flows one to four columns. Built on ReUI Frame and FramePanel. For getting-started and how-it-works sections.

- Type: Pro block
- Category: [Card](https://reui.io/blocks/application/card.md)
- Page: https://reui.io/blocks/application/card/card-6
- MCP: `get_block("card-6")`
- Built with: Frame
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

A setup sequence of 4 numbered steps, 0.1 to 0.4, each a muted ordinal over a title and one sentence

## Agent notes

- Replace `CARDS` in data.tsx; each `number` is a typed label such as 0.1, not derived from the step order
- Each step title is an `a` element with no link target, so it is not focusable; add one or render the title as text
- The ordinal sits in an `h3` while the step title is not a heading, so swap them if screen readers should announce the title

## When not to use

- Steps that track which one is done, active or still ahead: use [Stepper](https://reui.io/components/stepper.md) (`get_component("stepper")`)
- A landing page section that walks a product in illustrated steps with actions: use the [How It Works blocks](https://reui.io/blocks/marketing/how-it-works.md)

## Install

```bash
npx shadcn@latest add @reui/card-6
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
