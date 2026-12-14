# Audit Event Detail block

> Audit event detail sheet with config diff, raw JSON and request trace

Security audit log inspector with actor, target and request facts, a denied or failed alert, J and K stepping and Mark reviewed with Undo. ReUI Timeline, CodeBlock, Alert, Badge; shadcn Sheet, Tabs, Kbd. Compliance review, activity log drawer.

- Type: Pro block
- Category: [Sheet](https://reui.io/blocks/application/sheet.md)
- Page: https://reui.io/blocks/application/sheet/sheet-14
- Docs (Base UI): https://ui.shadcn.com/docs/components/base/sheet.md
- Docs (Radix UI): https://ui.shadcn.com/docs/components/radix/sheet.md
- MCP: `get_block("sheet-14")`
- Built with: Alert, Avatar, Badge, Button, Code Block, Empty, Kbd, Sheet, Tabs, Timeline, Tooltip
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

An audit event with the actor's role, auth and session, a before and after config diff, and a Resource history scope for stepping

## Agent notes

- `EVENTS` in the data file is generated sample data and `CURRENT_REVIEWER` stamps every review; load your audit log and signed-in user
- `handleToggleReview` flips `reviewedBy` in local state and shows an Undo toast; persist the review in your API there
- Copy link builds `AUDIT_LINK_BASE` plus the event id on a placeholder example host; point it at your audit route

## When not to use

- A whole audit log page grouped by day, not one event panel: use [Access Audit Log](https://reui.io/blocks/solutions/users/solution-users-6.md) (`get_block("solution-users-6")`)
- A sales deal record with a stage and win probability: use [Deal Sheet](https://reui.io/blocks/solutions/crm/solution-crm-4.md) (`get_block("solution-crm-4")`)

## Third-party libraries

- Sonner v2: [API reference](https://sonner.emilkowal.ski/toast), [docs](https://sonner.emilkowal.ski/getting-started)
- Shiki v4: [API reference](https://shiki.style/guide/install), [docs](https://shiki.style/guide/), through ReUI Code Block

## Install

```bash
npx shadcn@latest add @reui/sheet-14
```

## About Sheet blocks

### When to use

- Record detail opened over a list or table: a ticket, metric, cron job, audit event, deploy, SLO or data source
- Create and edit forms in a side panel for a project, cron job, firewall rule, SLO or data connection
- Utility panels for help guides, keyboard shortcuts, an AI assistant, comments, notifications or view settings

### When not to use

- A bare side panel with your own header, body and footer, nothing prebuilt: use [Sheet](https://reui.io/components/sheet.md) (`get_component("sheet")`)
- A persistent sidebar or navigation layout that stays around every page: use the [App Shell blocks](https://reui.io/blocks/application/app-shell.md)
- An assistant conversation that fills the whole page rather than a side panel: use the [AI Chat blocks](https://reui.io/blocks/ai-agents/ai-chat.md)

### Agent notes

- Each root renders a demo `SheetTrigger` button and opens on mount via `defaultOpen` or a `useState` seeded true; start it closed in your app
- Each `SheetContent` className floats it inset with `inset-y-4`, `right-4` and `rounded-xl` and sets its own width; resize it there, not in the primitive
- Each page.tsx only centers the trigger in a `min-h-svh` main with an `sr-only` h1; render the root component alone inside your page

Every ReUI item has a twin like this one; the index is https://reui.io/llms.txt. Agents with the ReUI MCP (https://reui.io/docs/mcp) get the same guidance from the getters named above.
