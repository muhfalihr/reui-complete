# Meeting Capture block

> Meeting Capture Settings Card with Recording Mode, Consent, Notes Template, and Output Toggles

Single-card meeting recording settings: capture mode, consent, and notes template selects, output checkbox group, prompt textarea, auto-share and transcript switches, Reset and Save with toast. ReUI Badge, shadcn Card, Select, Checkbox, Switch.

- Type: Pro block
- Category: [Profile](https://reui.io/blocks/application/profile.md)
- Page: https://reui.io/blocks/application/profile/profile-7
- MCP: `get_block("profile-7")`
- Built with: Badge, Button, Card, Checkbox, Field, Select, Separator, Spinner, Switch, Textarea
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

A single meeting recorder card whose selects describe each option, with a notes prompt, output checkboxes and a timed Save spinner

## Agent notes

- Replace the sample `CAPTURE_MODE_OPTIONS`, `CONSENT_OPTIONS`, `TEMPLATE_OPTIONS`, `OUTPUT_OPTIONS` and `DEFAULT_VALUES`
- `handleSubmit` waits 1200 ms in `window.setTimeout` and then shows a toast, so call your API there and keep `isSubmitting` in sync
- `handleReset` restores `DEFAULT_VALUES` rather than the last saved settings, so load saved values into state to reset to them

## When not to use

- The choices are notification delivery modes per channel, not a recording setup: use [Notification Delivery](https://reui.io/blocks/application/settings/settings-12.md) (`get_block("settings-12")`)

## Third-party libraries

- Sonner v2: [API reference](https://sonner.emilkowal.ski/toast), [docs](https://sonner.emilkowal.ski/getting-started)

## Install

```bash
npx shadcn@latest add @reui/profile-7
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
