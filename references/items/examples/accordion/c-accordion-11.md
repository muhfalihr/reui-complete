# Shadcn Setup Steps

> Accordion component for onboarding or setup steps with icons, badges, and QR codes

- Type: example, free and open source (MIT)
- Component: [Accordion](https://reui.io/components/accordion.md)
- Page: https://reui.io/components/accordion/c-accordion-11
- Docs (Base UI): https://ui.shadcn.com/docs/components/base/accordion.md
- Docs (Radix UI): https://ui.shadcn.com/docs/components/radix/accordion.md
- MCP: `get_example("c-accordion-11")`
- Registry item: https://reui.io/r/styles/base-nova/c-accordion-11.json
- Uses: Accordion, Badge, Button, Button Group, Input, Spinner

## Best for

A 3 step setup checklist with done, in progress and pending states, the open step holding an email field and QR code

## Agent notes

- Step states are hardcoded per `AccordionItem`: the check, the yellow dot and the `Spinner` are markup, not data
- The `Input` has only a `placeholder` and the Send link `Button` no handler; add a label and your send action
- The QR code is a `QrCodeIcon` placeholder, so render a real code for your app link

## When not to use

- A guided flow where steps run in a fixed order with next and back controls: use [Stepper](https://reui.io/components/stepper.md) (`get_component("stepper")`)

## Install

```bash
npx shadcn@latest add @reui/c-accordion-11
```

## About Shadcn Accordion

### When to use

- Help and FAQ sections where each question opens its own answer
- Settings, plans, product details and onboarding steps grouped into sections that expand on demand
- Lists of people or records that open to show detail, such as team members and roles

### When not to use

- One block of extra content shown and hidden by a single trigger: use [Collapsible](https://reui.io/components/collapsible.md) (`get_component("collapsible")`)
- A complete questions section for a landing page, with heading and support prompt: use the [FAQ blocks](https://reui.io/blocks/marketing/faq.md)
- Switching between views of the same space where exactly one is always shown: use [Tabs](https://reui.io/components/tabs.md) (`get_component("tabs")`)

### Agent notes

- The base twin takes `multiple` and an array `defaultValue`; the radix twin takes `type`, and `defaultValue` is a string only when `type` is single
- A closed `AccordionContent` ships no text in the server HTML of either twin unless kept mounted, so crawlers without JS never read it

Every ReUI item has a twin like this one; the index is https://reui.io/llms.txt. Agents with the ReUI MCP (https://reui.io/docs/mcp) get the same guidance from the getters named above.
