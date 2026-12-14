# Cancel Plan Survey block

> Plan cancellation dialog with multi-select reason checkboxes, feedback textarea, and warning banner

Subscription offboarding dialog: warning Alert with dismiss and manage actions, a checkbox grid of reasons, a feedback Textarea, and a Cancel plan button gated until a reason is picked. ReUI Alert, shadcn Dialog, Checkbox, Tooltip. Churn flows.

- Type: Pro block
- Category: [Dialog](https://reui.io/blocks/application/dialog.md)
- Page: https://reui.io/blocks/application/dialog/dialog-3
- Docs (Base UI): https://ui.shadcn.com/docs/components/base/dialog.md
- Docs (Radix UI): https://ui.shadcn.com/docs/components/radix/dialog.md
- MCP: `get_block("dialog-3")`
- Built with: Alert, Button, Checkbox, Dialog, Field, Textarea, Tooltip
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

A churn survey of 8 reason checkboxes and a note, where Keep plan gets first focus and Cancel plan waits for a reason

## Agent notes

- Cancel plan only calls `setOpen`; send `selectedReasonIds` and `feedback` to your billing API from there
- The warning `Alert` Manage button has no handler, and Dismiss only hides it through `noticeVisible`
- Replace `CANCELLATION_REASON_OPTIONS` in data.ts, and reword `FEEDBACK_PLACEHOLDER`, which names ReUI

## When not to use

- A yes or no check before cancelling, with no reasons or note to collect: use [Alert Dialog](https://reui.io/components/alert-dialog.md) (`get_component("alert-dialog")`)
- A new project form with a cover upload, assignees and labels: use [Project With Cover](https://reui.io/blocks/application/dialog/dialog-9.md) (`get_block("dialog-9")`)

## Install

```bash
npx shadcn@latest add @reui/dialog-3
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
