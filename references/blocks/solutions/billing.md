# Shadcn Billing blocks

> Subscription, invoice, metering, plan, upgrade, and failed payment pages.

- Type: Pro blocks (Solutions)
- Page: https://reui.io/blocks/solutions/billing
- Blocks: 10
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## When to use

- A billing back office: the invoice ledger, subscriptions, dunning, metered usage, plans and coupon rules
- One customer's account seen by staff, a plan change with proration, or an invoice built line by line
- A tenant's own billing settings, where plan, card and invoice changes hand off to Stripe hosted pages

## When not to use

- A public page where visitors compare plan tiers and pick one before signing up: use the [Pricing blocks](https://reui.io/blocks/marketing/pricing.md)
- A user's account page where billing is one tab beside personal details and security: use the [Profile blocks](https://reui.io/blocks/application/profile.md)
- A stepped intake flow with no money in it, such as vendor onboarding or team invites: use the [Wizard blocks](https://reui.io/blocks/application/wizard.md)

## Agent notes

- Each block sets a `min-h-svh` wrapper with `bg-background`, padding and a max width in page.tsx or its root component; drop it inside an app shell
- No block calls an API: sends, retries, saves and exports update `useState` or fire a sonner `toast`; post to your billing backend from those handlers

## Third-party libraries

- Sonner v2: [API reference](https://sonner.emilkowal.ski/toast), [docs](https://sonner.emilkowal.ski/getting-started), used by 9 of 10 blocks
- TanStack Table v9: [API reference](https://tanstack.com/table/v9/docs/framework/react/reference/index), [docs](https://tanstack.com/table/v9/docs/framework/react/quick-start), used by 4 of 10 blocks
- React DayPicker v9: [API reference](https://daypicker.dev/v9/api), [docs](https://daypicker.dev/v9/start), used by 2 of 10 blocks
- Headless Tree v1: [API reference](https://headless-tree.lukasbach.com/api/core/), [docs](https://headless-tree.lukasbach.com/getstarted/), used by 1 of 10 blocks
- date-fns v4: [docs](https://date-fns.org/v4.1.0/docs/Getting-Started), used by 1 of 10 blocks

## Blocks

- [Invoice Ledger](https://reui.io/blocks/solutions/billing/solution-billing-1.md): Billing operator workspace with invoice ledger and past due recovery. Best for a statement card and a past due alert whose button filters the invoice ledger, plus bulk collector reminders and a void confirm.
- [Plan Catalog](https://reui.io/blocks/solutions/billing/solution-billing-2.md): Plan and pricing catalog editor with tiered plan tiles and status toggles. Best for plan tiles with active and public switches, entitlement and add-on lists, and a dialog for monthly and annual price and per seat billing.
- [Subscription Lifecycle](https://reui.io/blocks/solutions/billing/solution-billing-3.md): Subscription Management Workspace with Quick-Action Cards and Lifecycle Grid. Best for quick action cards with budget bars over lifecycle tabs, a star health rating, a readiness ring and a column settings popover.
- [Billing Account Detail](https://reui.io/blocks/solutions/billing/solution-billing-4.md): Customer Billing Account Detail with Tabbed Invoices, Subscription, and Activity Rail. Best for one past due account with a switchable default payment method, invoice row menus to view, download or remind, and a sticky activity rail.
- [Invoice Builder](https://reui.io/blocks/solutions/billing/solution-billing-5.md): Four-step invoice builder wizard with a live receipt-style review preview. Best for a searchable customer picker that gates the next step, issue and due date pickers, currency and terms selects and a Save draft button.
- [Dunning Queue](https://reui.io/blocks/solutions/billing/solution-billing-6.md): Expandable Dunning Queue for SaaS Failed Payment Recovery. Best for failed charges with the attempt history under each row, a Retry now that flips status to Retrying and a templated contact dialog.
- [Usage Event Ledger](https://reui.io/blocks/solutions/billing/solution-billing-7.md): Metered usage event ledger with tree meter scope selection. Best for events flagged within or over allowance, an empty state for meters with no events, an event inspector and CSV, Excel or PDF export.
- [Plan Change](https://reui.io/blocks/solutions/billing/solution-billing-8.md): Subscription Plan Change Wizard with Live Proration Preview. Best for per seat tier radio cards and an apply now or at renewal choice, with an upgrade or downgrade badge and credit carried to the next invoice.
- [Coupon Manager](https://reui.io/blocks/solutions/billing/solution-billing-9.md): Coupon and promotion manager with inline redemption rule editor. Best for promo codes with copy to clipboard, redemptions shown against a limit, percent or fixed tabs and a create dialog that rejects duplicates.
- [Tenant Billing](https://reui.io/blocks/solutions/billing/solution-billing-10.md): Tenant billing settings with hosted Checkout, fixed test plans, usage meters, card and invoices. Best for a tenant's own Stripe billing: hosted Checkout to subscribe, Portal flows to switch plans or cards, usage meters, invoice links.

Every ReUI item has a twin like this one; the index is https://reui.io/llms.txt. Agents with the ReUI MCP (https://reui.io/docs/mcp) get the same guidance from the getters named above.
