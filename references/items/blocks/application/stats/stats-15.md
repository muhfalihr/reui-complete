# KPI Callouts block

> Three color-filled hero stat cards with metric, summary, and dark CTA action bar

Three full-bleed colored metric cards, each with an icon, large KPI value, title, summary line, and a dark bottom CTA bar with a sliding arrow. Built on shadcn Card. For dashboards, KPI highlights, and stats callouts.

- Type: Pro block
- Category: [Stats](https://reui.io/blocks/application/stats.md)
- Page: https://reui.io/blocks/application/stats/stats-15
- MCP: `get_block("stats-15")`
- Built with: Card
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

Colored highlight tiles that each carry a short summary and end in a dark link bar whose arrow slides on hover

## Agent notes

- Replace the `cards` array in data.tsx; each entry sets `color`, `icon`, `value`, `title`, `desc` and `cta`
- The dark `cta` bar is an anchor with a literal `href` of #, so add a URL field to `HeroCard` and bind it
- The card text is fixed white, so a light `color` value makes the `desc` and `value` unreadable

## When not to use

- A set of solid color KPI tiles that show a delta badge and a menu rather than a link: use [KPI Scorecard](https://reui.io/blocks/application/stats/stats-2.md) (`get_block("stats-2")`)
- Plain label and figure tiles with no summary text on a dotted backdrop: use [Deal Invoice Tiles](https://reui.io/blocks/application/card/card-35.md) (`get_block("card-35")`)

## Install

```bash
npx shadcn@latest add @reui/stats-15
```

## About Stats blocks

### When to use

- A row of 3 or 4 KPI tiles to sit above the content of a page you already have
- One metric card that pairs a headline figure with a meter, a split bar or supporting rows
- A card already written for one topic: leads, tasks, quota, compliance, renewals, adoption, balance or capacity

### When not to use

- Tiles on a dotted, halftone or line grid backdrop, or records such as profiles or jobs: use the [Card blocks](https://reui.io/blocks/application/card.md)
- A metric whose value carries a small trend drawn beside or under it: use the [Sparkline blocks](https://reui.io/blocks/chart/sparkline.md)
- A whole overview page with a header, summary tiles and a work list or trend under them: use the [Dashboard blocks](https://reui.io/blocks/application/dashboard.md)

### Agent notes

- Each page.tsx only centers `Stats` in a padded wrapper; mount `Stats` from components/stats.tsx inside your own layout
- `Stats` takes no props, fetches nothing and wires no handler, so add props for your own figures and callbacks

Every ReUI item has a twin like this one; the index is https://reui.io/llms.txt. Agents with the ReUI MCP (https://reui.io/docs/mcp) get the same guidance from the getters named above.
