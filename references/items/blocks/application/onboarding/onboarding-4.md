# Centered Setup Flow block

> Six-step workspace onboarding wizard with top progress bar and success screen

Multi-step flow to create a team workspace: profile with avatar upload, role and goal pickers, team size, teammate invites, animated top progress bar and ready screen. Uses ReUI Frame, Stepper, shadcn Combobox, Select, Field. Onboarding wizard.

- Type: Pro block
- Category: [Onboarding](https://reui.io/blocks/application/onboarding.md)
- Page: https://reui.io/blocks/application/onboarding/onboarding-4
- Docs (Base UI): https://reui.io/docs/components/base/stepper.md
- Docs (Radix UI): https://reui.io/docs/components/radix/stepper.md
- MCP: `get_block("onboarding-4")`
- Built with: Avatar, Button, Checkbox, Combobox, Field, Frame, Icon Stack, Input, Item, Radio Group, Select, Spinner, Stepper, Switch
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

A single centered ghost Frame of fields with no preview, sidebar or background art, under a thin spring-filled top bar

## Agent notes

- The progress strip is `fixed` to the viewport top and the `OnboardingHeader` wrapper is `absolute`, so mount `Onboarding` in a full-viewport page
- `handleSkip` advances without checking `canContinue`, so Skip gets past the goals step even when no goal is picked
- `ImageUploadField` keeps the picked avatar in its own `useFileUpload` state; `Onboarding` has no photo field to save

## When not to use

- A live preview of the product should update beside the form as answers change: use [Live Preview Wizard](https://reui.io/blocks/application/onboarding/onboarding-1.md) (`get_block("onboarding-1")`)
- A three-step billing or account setup with per-step validation and a review summary: use [Billing Setup](https://reui.io/blocks/application/wizard/wizard-1.md) (`get_block("wizard-1")`)

## Third-party libraries

- Motion v12: [API reference](https://motion.dev/docs/react-motion-component), [docs](https://motion.dev/docs/react) (the docs follow the latest Motion, with no React API break since v12)

## Install

```bash
npx shadcn@latest add @reui/onboarding-4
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
