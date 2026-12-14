# Connect App Picker block

> App connection dialog with searchable integration grid and single-select checkbox cards

Modal to connect a workspace app: search-filtered grid of brand-logo cards with round single-select Checkbox and a footer add button disabled until a pick. Uses shadcn Dialog, InputGroup, Kbd, Item, Empty. Integrations picker, marketplace.

- Type: Pro block
- Category: [Dialog](https://reui.io/blocks/application/dialog.md)
- Page: https://reui.io/blocks/application/dialog/dialog-6
- Docs (Base UI): https://ui.shadcn.com/docs/components/base/dialog.md
- Docs (Radix UI): https://ui.shadcn.com/docs/components/radix/dialog.md
- MCP: `get_block("dialog-6")`
- Built with: Button, Checkbox, Dialog, Empty, Input Group, Item, Kbd, Scroll Area
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

A grid of 12 brand logo tiles with one round pick, search focused on open and a full width Add app button

## Agent notes

- Add app only calls `setOpen`; connect the app in `selectedAppId` from that handler
- The `Kbd` shortcut hint in the search field is bound to no key; search takes focus on open through `initialFocus`
- Replace `CONNECT_APP_RECORDS` and the copy in `CONNECT_APP_SURFACE` in data.tsx with your integrations

## When not to use

- The consent step for one chosen provider, with permissions and a sync scope: use [OAuth Consent](https://reui.io/blocks/application/dialog/dialog-14.md) (`get_block("dialog-14")`)
- Integrations listed as page rows with a status badge and a Configure or Install button: use [Connected Apps](https://reui.io/blocks/application/settings/settings-16.md) (`get_block("settings-16")`)

## Install

```bash
npx shadcn@latest add @reui/dialog-6
```

## About Dialog blocks

### When to use

- New record forms over the current page: a project, a task or entry, an account, or a duplicate contact check
- Access flows: email invites with a role, an app picker and the consent step before a sync
- Pickers and account tasks: a time span, a starter template, settings, a checklist, cancellation or help

### When not to use

- A plain modal shell you fill with your own title, body and buttons: use [Dialog](https://reui.io/components/dialog.md) (`get_component("dialog")`)
- A data entry layout that sits in the page itself rather than over it: use the [Form blocks](https://reui.io/blocks/application/form.md)
- A one question confirm, such as deleting a record, with nothing to fill in: use [Alert Dialog](https://reui.io/components/alert-dialog.md) (`get_component("alert-dialog")`)

### Agent notes

- Each root renders its own launch `Button` and starts `open` as true in `useState`; swap in your trigger and start it closed
- Primary actions close through `setOpen`, fire a sonner `toast` or have no handler; wire your API call there or to dialog-16's `onLink` and `onCreate`
- Each page.tsx centers the root in a `min-h-svh` main with an `sr-only` h1; mount only the root component inside your page

Every ReUI item has a twin like this one; the index is https://reui.io/llms.txt. Agents with the ReUI MCP (https://reui.io/docs/mcp) get the same guidance from the getters named above.
