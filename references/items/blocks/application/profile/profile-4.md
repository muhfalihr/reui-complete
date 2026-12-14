# Mailbox Accounts block

> Outreach inbox account settings page with connected mailboxes, reply routing, and signature toggles

Mailbox settings page: account cards with status badges, per-row dropdown actions, connect-provider buttons, and signature toggles. ReUI Badge, shadcn Card, Item, Avatar, DropdownMenu, Switch. For outreach, inbox, and email account settings.

- Type: Pro block
- Category: [Profile](https://reui.io/blocks/application/profile.md)
- Page: https://reui.io/blocks/application/profile/profile-4
- MCP: `get_block("profile-4")`
- Built with: Avatar, Badge, Button, Card, Dropdown Menu, Field, Item, Separator, Switch
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

Mailbox rows with provider logos, reply routing rows with avatars, row action menus, 2 connect buttons and signature switches

## Agent notes

- Replace the sample `CONNECTED_ACCOUNTS`, `REPLY_ROUTING_ACCOUNTS` and `SIGNATURE_SETTINGS`, whose mailbox addresses are placeholders
- Menu items in `AccountActionsMenu` and the `CONNECT_OPTIONS` buttons have no handler, so connect, remove and edit actions do nothing
- `SignatureSettingRow` renders an uncontrolled Switch from `SIGNATURE_SETTINGS`, and Back to profile has no handler, so add state and navigation

## When not to use

- Many third party app integrations are grouped into labeled sections: use [App Connections](https://reui.io/blocks/application/settings/settings-4.md) (`get_block("settings-4")`)
- The screen is the mail inbox itself, with a message list and reader: use [Mail Inbox](https://reui.io/blocks/application/app-shell/app-shell-4.md) (`get_block("app-shell-4")`)

## Install

```bash
npx shadcn@latest add @reui/profile-4
```

## About Profile blocks

### When to use

- Account areas that switch profile, workspace, team, billing or access panels from tabs or a sidebar
- A personal profile edit page: avatar, name, verified email, username, phone and regional preferences
- An account subpage for one job: sender mailboxes, alerts, referrals, meeting capture, billing or API keys

### When not to use

- One panel of switch rows or integration cards, with no personal identity fields: use the [Settings blocks](https://reui.io/blocks/application/settings.md)
- Entering a new record, such as an invoice with line items or a product listing: use the [Form blocks](https://reui.io/blocks/application/form.md)
- The outer navigation layout around every page of a product, beyond account pages: use the [App Shell blocks](https://reui.io/blocks/application/app-shell.md)

### Agent notes

- Each page.tsx wraps `Profile` in its own padding and centering; render `Profile` alone inside your layout

Every ReUI item has a twin like this one; the index is https://reui.io/llms.txt. Agents with the ReUI MCP (https://reui.io/docs/mcp) get the same guidance from the getters named above.
