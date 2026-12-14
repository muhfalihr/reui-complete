# Customer Onboarding block

> Customer onboarding intake form in a Card with labeled rows and multi-owner combobox

New-workspace setup form: company, slug, intent radios, team size, launch window, template, data source, owner chips, sample-data toggle, notes. Uses ReUI Badge, shadcn Card, Combobox, RadioGroup, Select, Switch, Textarea. Account setup wizard.

- Type: Pro block
- Category: [Form](https://reui.io/blocks/application/form.md)
- Page: https://reui.io/blocks/application/form/form-10
- Docs (Base UI): https://ui.shadcn.com/docs/components/base/field.md
- Docs (Radix UI): https://ui.shadcn.com/docs/components/radix/field.md
- MCP: `get_block("form-10")`
- Built with: Badge, Button, Card, Combobox, Field, Input Group, Radio Group, Select, Separator, Spinner, Switch, Textarea
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

A new workspace intake whose footer restates team size, launch window and owner count, with a Create Plan spinner

## Agent notes

- Replace `GOAL_OPTIONS`, `TEMPLATE_OPTIONS`, `SOURCE_OPTIONS`, `STAKEHOLDERS` and the hardcoded `app.reui.dev` Workspace URL prefix with your own
- `handleSubmit` waits a fixed 1200 ms in `window.setTimeout` and toasts only `goal` and `source`; company, slug and notes are uncontrolled inputs
- The Save Draft `Button` has no click handler, so it does nothing; wire it beside `handleSubmit` or remove it

## When not to use

- A long intake split into numbered steps, each checked before a final review: use the [Wizard blocks](https://reui.io/blocks/application/wizard.md)
- A new user's own first run after signup, answered one step at a time: use the [Onboarding blocks](https://reui.io/blocks/application/onboarding.md)

## Third-party libraries

- Sonner v2: [API reference](https://sonner.emilkowal.ski/toast), [docs](https://sonner.emilkowal.ski/getting-started)

## Install

```bash
npx shadcn@latest add @reui/form-10
```

## About Form blocks

### When to use

- New record entry: an invoice with line items, a product, an app launch, an onboarding plan or a member invite
- Editing a record already on file, such as a user profile, a support ticket or a business verification
- Admin configuration pages for hosted checkout, sign-in methods and lockout rules, or API keys

### When not to use

- An account area that swaps team, notification and billing panels from a side rail or tabs: use the [Profile blocks](https://reui.io/blocks/application/profile.md)
- A list of toggles for notification channels, app integrations or workspace options: use the [Settings blocks](https://reui.io/blocks/application/settings.md)
- A create, invite or connect flow that opens over the current page in a modal: use the [Dialog blocks](https://reui.io/blocks/application/dialog.md)

### Agent notes

- Each submit handler calls `preventDefault` and sends no request; post the values to your API from it
- Save feedback calls `toast` from `sonner`; mount the sonner Toaster once in your layout or no message shows
- Each block sets its own `min-h-svh` wrapper, padding and max width in page.tsx or its root component; drop them inside an app shell

Every ReUI item has a twin like this one; the index is https://reui.io/llms.txt. Agents with the ReUI MCP (https://reui.io/docs/mcp) get the same guidance from the getters named above.
