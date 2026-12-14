# Sidebar Stepper Wizard block

> Six-step workspace onboarding wizard with left sidebar vertical stepper and animated success state

Six-step setup wizard (profile, role, source, workspace, goals, invites) with a clickable sidebar stepper, animated transitions, and a success screen. ReUI Frame and Stepper plus shadcn Field, Combobox, RadioGroup, Switch. Onboarding, signup wizard.

- Type: Pro block
- Category: [Onboarding](https://reui.io/blocks/application/onboarding.md)
- Page: https://reui.io/blocks/application/onboarding/onboarding-2
- Docs (Base UI): https://reui.io/docs/components/base/stepper.md
- Docs (Radix UI): https://reui.io/docs/components/radix/stepper.md
- MCP: `get_block("onboarding-2")`
- Built with: Avatar, Button, Checkbox, Combobox, Field, Frame, Icon Stack, Input, Item, Radio Group, Select, Spinner, Stepper, Switch
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

A left rail of numbered steps with one-line blurbs that jump back to earlier steps, over a dithered wave shader

## Agent notes

- `OnboardingPageBackground` renders nothing without WebGL2, so keep the page readable without the `DitheringShader` wave
- `SIDEBAR_STEP_DESCRIPTIONS` blurbs are keyed by step id and fall back to the `ONBOARDING_STEPS` description when an id is missing
- `handleStepNavigation` ignores rail clicks on later steps until `isComplete`, so the rail only goes back, never ahead

## When not to use

- A procurement or vendor intake with per-step validation and a review summary: use [Vendor Onboarding](https://reui.io/blocks/application/wizard/wizard-2.md) (`get_block("wizard-2")`)
- The setup ends with an AI agent pick and copyable CLI commands: use [Agent & API Setup](https://reui.io/blocks/application/onboarding/onboarding-6.md) (`get_block("onboarding-6")`)

## Third-party libraries

- Motion v12: [API reference](https://motion.dev/docs/react-motion-component), [docs](https://motion.dev/docs/react) (the docs follow the latest Motion, with no React API break since v12)

## Install

```bash
npx shadcn@latest add @reui/onboarding-2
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
