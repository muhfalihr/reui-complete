# Split-Screen Signup block

> Split-screen workspace onboarding wizard with vertical stepper sidebar and animated dot-sphere panel

Six-step signup: profile, role, source, workspace, goals, invites, plus success screen. Dark sidebar pairs a vertical ReUI Stepper with animated dot-sphere canvas. Field, Combobox, RadioGroup, Checkbox, Switch, Select. Setup wizard, account creation.

- Type: Pro block
- Category: [Onboarding](https://reui.io/blocks/application/onboarding.md)
- Page: https://reui.io/blocks/application/onboarding/onboarding-3
- Docs (Base UI): https://reui.io/docs/components/base/stepper.md
- Docs (Radix UI): https://reui.io/docs/components/radix/stepper.md
- MCP: `get_block("onboarding-3")`
- Built with: Avatar, Button, Checkbox, Combobox, Field, Icon Stack, Input, Item, Radio Group, Select, Spinner, Stepper, Switch
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

A dark rounded side panel with a canvas dot sphere animation behind ring step markers and Terms and Help buttons

## Agent notes

- `OnboardingSidebar` is forced dark and `DotSphere` paints its own `bgColor` and `dotColor` defaults, so restyle both for a light brand
- The Terms of Service and Help Center buttons in `OnboardingSidebar` have no `onClick` or link, so wire them to real pages
- `INDICATOR_CLASSNAME` and `SEPARATOR_COLOR_CLASSNAME` hardcode white ring and line colors, so they only read on the dark panel

## When not to use

- Account settings for returning users with vertical sidebar tabs for team and billing: use [Account & Team Settings](https://reui.io/blocks/application/profile/profile-1.md) (`get_block("profile-1")`)
- A step rail that follows the app theme on the page canvas, with no dark side panel: use [Sidebar Stepper Wizard](https://reui.io/blocks/application/onboarding/onboarding-2.md) (`get_block("onboarding-2")`)

## Install

```bash
npx shadcn@latest add @reui/onboarding-3
```

## About Onboarding blocks

### When to use

- A first-run setup after signup that collects profile, role, team size, goals and teammate invites
- Workspace creation shown as a full page, beside a product preview or in a modal over the app
- Developer tool signups that end by picking a coding agent and copying its CLI install commands

### When not to use

- A multi-step business task such as billing, vendor intake, a product listing or a transfer: use the [Wizard blocks](https://reui.io/blocks/application/wizard.md)
- Only a progress indicator to place above step content you already built: use [Stepper](https://reui.io/components/stepper.md) (`get_component("stepper")`)
- A purchase flow with shipping, payment and an order summary beside the steps: use the [Checkout blocks](https://reui.io/blocks/ecommerce/checkout.md)

### Agent notes

- `completeOnboarding` only waits on a `window.setTimeout` before the ready screen; post the collected answers to your API there
- Replace `ONBOARDING_STEPS`, `ROLE_OPTIONS`, `GOAL_OPTIONS` and `DEFAULT_INVITES` in data.tsx; the step order and titles come from `ONBOARDING_STEPS`
- The timezone `Combobox` over `TIMEZONE_GROUPS` takes no `value` or `onValueChange`, so the picked zone never reaches component state

Every ReUI item has a twin like this one; the index is https://reui.io/llms.txt. Agents with the ReUI MCP (https://reui.io/docs/mcp) get the same guidance from the getters named above.
