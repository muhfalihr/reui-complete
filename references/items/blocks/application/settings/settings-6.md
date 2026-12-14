# Integration Events block

> Integrations settings list with brand-logo cards and connect or disconnect toggle buttons

Connected apps settings page: per-integration cards with brand logo, name, and Connect/Disconnect button that reveals per-channel notification toggles. ReUI Frame plus shadcn Item, Button, Switch. App connections, integrations, webhooks.

- Type: Pro block
- Category: [Settings](https://reui.io/blocks/application/settings.md)
- Page: https://reui.io/blocks/application/settings/settings-6
- MCP: `get_block("settings-6")`
- Built with: Button, Frame, Item, Switch
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

Stacked app cards where connecting one reveals its 2 event channel switches, from workflow runs to failed payments

## Agent notes

- Replace `INTEGRATIONS`; the optional `channels` of an entry render only while `connected` is true, so apps without them show no switches
- Connect and Disconnect only flip local `connected` state, and channel switch values live in each `ChannelRow` with no save

## When not to use

- Integrations in titled sections with a status badge and a menu on every row: use [App Connections](https://reui.io/blocks/application/settings/settings-4.md) (`get_block("settings-4")`)
- A plain directory of third party apps with a Connect button on each row: use [Integrations Directory](https://reui.io/blocks/application/list/list-8.md) (`get_block("list-8")`)

## Install

```bash
npx shadcn@latest add @reui/settings-6
```

## About Settings blocks

### When to use

- Preference pages of labeled rows, each row carrying its own switch, select, input or button
- Integration pages that pick, connect or configure third party apps, webhook routes and API keys
- Account, security, notification channel and role permission policies

### When not to use

- A new record to fill in and submit, such as an invoice, a product or a member invite: use the [Form blocks](https://reui.io/blocks/application/form.md)
- A billing page with usage counters and an invoice table, or a referral rewards page: use the [Profile blocks](https://reui.io/blocks/application/profile.md)
- The sidebar navigation that wraps every page of a product, the settings page included: use the [App Shell blocks](https://reui.io/blocks/application/app-shell.md)

### Agent notes

- Each page.tsx centers the root in a padded `min-h-svh` wrapper and each root caps its own max width; remove both inside your settings route
- Nothing is saved and no block calls an API, so wire every button and control, including any `useState` or `defaultChecked` value, to your settings API

Every ReUI item has a twin like this one; the index is https://reui.io/llms.txt. Agents with the ReUI MCP (https://reui.io/docs/mcp) get the same guidance from the getters named above.
