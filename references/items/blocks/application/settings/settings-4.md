# App Connections block

> App connections settings page with integrations grouped into labeled sections and per-row status

Connected apps settings: integration rows grouped into labeled sections, each with brand logo, Connected or Needs review status, and a per-row menu to sync, manage, or disconnect. ReUI Frame, Badge; shadcn Item, DropdownMenu, Button.

- Type: Pro block
- Category: [Settings](https://reui.io/blocks/application/settings.md)
- Page: https://reui.io/blocks/application/settings/settings-4
- MCP: `get_block("settings-4")`
- Built with: Badge, Button, Dropdown Menu, Frame, Item
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

Connected apps in Communication, Collaboration and Scheduling groups, each with a status dot and a menu whose items follow that status

## Agent notes

- Replace `connectionSections`; each item's `status` drives the dot, the badge text and the menu labels
- Every `DropdownMenuItem` and the New Connection button have no handler, so Sync, Disconnect and Remove do nothing yet

## When not to use

- Integration cards where connecting one reveals its own notification switches: use [Integration Events](https://reui.io/blocks/application/settings/settings-6.md) (`get_block("settings-6")`)
- Connected apps as flat rows with Configure or Install actions and Preview badges: use [Connected Apps](https://reui.io/blocks/application/settings/settings-16.md) (`get_block("settings-16")`)

## Install

```bash
npx shadcn@latest add @reui/settings-4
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
