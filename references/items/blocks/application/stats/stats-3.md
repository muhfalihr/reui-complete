# Subscription Renewals block

> Subscription stats card with plan-tier segmented bar and expiring-soon renewal list

Subscription metrics card: revenue and subscriber counts, a stacked Free/Pro/Enterprise tier bar with legend, and an Expiring Soon list with plan badges, days left, and renew links. ReUI Badge, shadcn Card, Select, Tooltip. For SaaS billing.

- Type: Pro block
- Category: [Stats](https://reui.io/blocks/application/stats.md)
- Page: https://reui.io/blocks/application/stats/stats-3
- MCP: `get_block("stats-3")`
- Built with: Badge, Card, Select, Separator, Tooltip
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

A renewal watch list of accounts expiring in days, with plan badges and Renew links under a Free, Pro and Enterprise split bar

## Agent notes

- Replace the `alerts` array; each `renewUrl` is a placeholder href, so the Renew links go nowhere until you set them
- The revenue figure, subscriber count and the 60, 30 and 10 percent tier widths are literals in `Stats`, not data
- The range `Select` built from `rangeOptions` has only `defaultValue`, so changing it updates nothing

## When not to use

- A full billing page with plan facts, usage counters and an invoice table: use [Billing Settings](https://reui.io/blocks/application/profile/profile-8.md) (`get_block("profile-8")`)
- An admin editing plan tiers and switching each one on or off: use [Plan Catalog](https://reui.io/blocks/solutions/billing/solution-billing-2.md) (`get_block("solution-billing-2")`)

## Install

```bash
npx shadcn@latest add @reui/stats-3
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
