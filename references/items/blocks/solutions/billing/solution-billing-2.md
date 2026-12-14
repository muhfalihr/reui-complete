# Plan Catalog block

> Plan and pricing catalog editor with tiered plan tiles and status toggles

Plan catalog editor for billing teams to manage tiered plans, pricing, billing intervals, seats, entitlements, add-ons, and active/draft/archived status. ReUI Frame, Badge, Alert; shadcn Item, Button, Switch. For subscription and pricing settings.

- Type: Pro block
- Category: [Billing](https://reui.io/blocks/solutions/billing.md)
- Page: https://reui.io/blocks/solutions/billing/solution-billing-2
- MCP: `get_block("solution-billing-2")`
- Built with: Alert, Avatar, Badge, Button, Dialog, Field, Frame, Input Group, Item, Switch, Tabs
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

Plan tiles with active and public switches, entitlement and add-on lists, and a dialog for monthly and annual price and per seat billing

## Agent notes

- Replace `plans` in data.tsx; each `PlanTile` seeds its Active, Public and price state from it and does not write back
- `CreatePlanDialog` only toasts a drafted plan and takes no callback, so a new plan never appears in `plans`
- `hasUnsavedChanges` starts true and `handleSave` only clears it with a fixed toast; tile edits never set it

## When not to use

- Moving one existing subscription to a new tier with a proration preview: use [Plan Change](https://reui.io/blocks/solutions/billing/solution-billing-8.md) (`get_block("solution-billing-8")`)
- A per seat table of plan columns with team size tabs that visitors compare before buying: use [Per-Seat Pricing](https://reui.io/blocks/marketing/pricing/pricing-3.md) (`get_block("pricing-3")`)

## Third-party libraries

- Sonner v2: [API reference](https://sonner.emilkowal.ski/toast), [docs](https://sonner.emilkowal.ski/getting-started)

## Install

```bash
npx shadcn@latest add @reui/solution-billing-2
```

## About Billing blocks

### When to use

- A billing back office: the invoice ledger, subscriptions, dunning, metered usage, plans and coupon rules
- One customer's account seen by staff, a plan change with proration, or an invoice built line by line
- A tenant's own billing settings, where plan, card and invoice changes hand off to Stripe hosted pages

### When not to use

- A public page where visitors compare plan tiers and pick one before signing up: use the [Pricing blocks](https://reui.io/blocks/marketing/pricing.md)
- A user's account page where billing is one tab beside personal details and security: use the [Profile blocks](https://reui.io/blocks/application/profile.md)
- A stepped intake flow with no money in it, such as vendor onboarding or team invites: use the [Wizard blocks](https://reui.io/blocks/application/wizard.md)

### Agent notes

- Each block sets a `min-h-svh` wrapper with `bg-background`, padding and a max width in page.tsx or its root component; drop it inside an app shell
- No block calls an API: sends, retries, saves and exports update `useState` or fire a sonner `toast`; post to your billing backend from those handlers

Every ReUI item has a twin like this one; the index is https://reui.io/llms.txt. Agents with the ReUI MCP (https://reui.io/docs/mcp) get the same guidance from the getters named above.
