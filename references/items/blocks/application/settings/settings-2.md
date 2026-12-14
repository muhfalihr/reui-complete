# Privacy Controls block

> Privacy and preferences settings card with mixed-control rows, switches, buttons and Pro/Beta badges

Privacy settings panel of icon rows whose action varies per setting: toggle switch, single button, or a paired Enable all / Disable all control, plus Pro and Beta tags. ReUI Frame, Badge; shadcn Switch, Button, Item. Account privacy, preferences.

- Type: Pro block
- Category: [Settings](https://reui.io/blocks/application/settings.md)
- Page: https://reui.io/blocks/application/settings/settings-2
- MCP: `get_block("settings-2")`
- Built with: Badge, Button, Frame, Item, Switch
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

Privacy rows whose control changes per row: a switch, a lone Setup button or a paired Disable all and Enable all

## Agent notes

- Replace `SETTINGS`; its `action` of type `SettingAction` picks the switch, Setup button or paired buttons, and `badge` adds Pro or Beta
- Setup, Cancel and Save changes have no handler, and Disable all or Enable all only flip a local `allEnabled` flag, never your settings

## When not to use

- A settings modal with a side rail of tabs that opens over the page: use [Account Settings Modal](https://reui.io/blocks/application/dialog/dialog-10.md) (`get_block("dialog-10")`)
- Several account areas, such as profile, security and billing, behind a side tab rail: use [Account Settings](https://reui.io/blocks/application/settings/settings-7.md) (`get_block("settings-7")`)

## Install

```bash
npx shadcn@latest add @reui/settings-2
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
