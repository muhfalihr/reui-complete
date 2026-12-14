# Notice Cards block

> Minimal text-only notice card grid with accent label and faded dot-pattern background

Responsive container-query grid of text-only notice cards built on the ReUI Frame, each pairing an accent-colored label with a description over a faded dotted SVG pattern. For reminders, tips, alerts, status callouts.

- Type: Pro block
- Category: [Card](https://reui.io/blocks/application/card.md)
- Page: https://reui.io/blocks/application/card/card-11
- MCP: `get_block("card-11")`
- Built with: Frame
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

Text only notices with an accent label such as Reminder or Tip over one line of copy, with no icons or links

## Agent notes

- Replace `CARDS` in data.tsx; each notice is a short `title` label over one `description` line
- `CardItem` renders only `card.title` and `card.description`, with no close, link or action; add one if a notice must be dismissed
- `CardGrid` keys notices by `card.title`, so 2 notices that share a label such as Reminder collide

## When not to use

- Numeric tiles where a bold figure sits under a muted label on a dot pattern: use [Deal Invoice Tiles](https://reui.io/blocks/application/card/card-35.md) (`get_block("card-35")`)
- A notice with a severity icon, a title and an action or dismiss control: use [Alert](https://reui.io/components/alert.md) (`get_component("alert")`)

## Install

```bash
npx shadcn@latest add @reui/card-11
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
