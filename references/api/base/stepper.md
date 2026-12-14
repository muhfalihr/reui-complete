---
title: Stepper
description: A step-by-step process for users to navigate through a series of steps.
component: true
base: base
---

## When to use

- Forms and setup flows split into numbered steps that people move back and forth through
- Shipment, delivery and freight tracking shown as stops with times, ETAs and the leg underway
- Incident, ticket, sales, proposal and review workflows laid out as stages, cards, rows or nested tasks

## When not to use

- A finished screen that runs a billing, invoice or vendor task through numbered steps: use the [Wizard blocks](https://reui.io/blocks/application/wizard.md)
- A complete first run account setup shown right after signup, with invites and goals: use the [Onboarding blocks](https://reui.io/blocks/application/onboarding.md)
- A storefront purchase that takes shipping and card details beside the cart total: use the [Checkout blocks](https://reui.io/blocks/ecommerce/checkout.md)

## Agent notes

- `StepperTrigger` takes another element through `render` on the base twin and `asChild` on the radix twin
- Trigger ids come from `step` alone, so 2 steppers on one page need their own `id` and `aria-controls` on each `StepperTrigger`
- `StepperContent` unmounts every inactive step, so keep field values in parent state or pass `forceMount`

## Third-party libraries

- Base UI v1: [API reference](https://base-ui.com/react/components), [docs](https://base-ui.com/react/overview/quick-start), [llms.txt](https://base-ui.com/llms.txt)

<ComponentPreview styleName="base-nova" name="c-stepper-1" />

## Installation

```bash
npx shadcn@latest add @reui/stepper
```

## Usage

```tsx
import {
  Stepper,
  StepperContent,
  StepperIndicator,
  StepperItem,
  StepperNav,
  StepperPanel,
  StepperSeparator,
  StepperTrigger,
} from "@/components/reui/stepper"
```

```tsx
<Stepper defaultValue={1}>
  <StepperNav>
    <StepperItem step={1}>
      <StepperTrigger>
        <StepperIndicator>1</StepperIndicator>
      </StepperTrigger>
      <StepperSeparator />
    </StepperItem>
    <StepperItem step={2}>
      <StepperTrigger>
        <StepperIndicator>2</StepperIndicator>
      </StepperTrigger>
    </StepperItem>
  </StepperNav>
  <StepperPanel>
    <StepperContent value={1}>Content 1</StepperContent>
    <StepperContent value={2}>Content 2</StepperContent>
  </StepperPanel>
</Stepper>
```

## Examples

### States

<ComponentPreview styleName="base-nova" name="c-stepper-2" />

### Indicators

<ComponentPreview styleName="base-nova" name="c-stepper-3" />

### Controlled

<ComponentPreview styleName="base-nova" name="c-stepper-4" />

### Progress

<ComponentPreview styleName="base-nova" name="c-stepper-5" />

### Title

<ComponentPreview styleName="base-nova" name="c-stepper-6" />

### Title & Bar

<ComponentPreview styleName="base-nova" name="c-stepper-7" />

### Title & Status

<ComponentPreview styleName="base-nova" name="c-stepper-8" />

### Title & Description

<ComponentPreview styleName="base-nova" name="c-stepper-9" />

### Inline Title

<ComponentPreview styleName="base-nova" name="c-stepper-10" />

### Inline Title & Description

<ComponentPreview styleName="base-nova" name="c-stepper-11" />

### Vertical

<ComponentPreview styleName="base-nova" name="c-stepper-12" />

### Vertical Title

<ComponentPreview styleName="base-nova" name="c-stepper-13" />

### Vertical Title & Description

<ComponentPreview styleName="base-nova" name="c-stepper-14" />

## API Reference

### Stepper

The root component that manages the active step and configuration.

| Prop            | Type                         | Default        | Description                                         |
| :-------------- | :--------------------------- | :------------- | :-------------------------------------------------- |
| `defaultValue`  | `number`                     | `1`            | The step index to start with (uncontrolled).        |
| `value`         | `number`                     | -              | The current active step index (controlled).         |
| `onValueChange` | `(value: number) => void`    | -              | Callback fired when the active step changes.        |
| `orientation`   | `"horizontal" \| "vertical"` | `"horizontal"` | The layout direction of the stepper.                |
| `indicators`    | `StepIndicators`             | -              | Custom icons or elements for different step states. |

---

### StepperNav

A container for the stepper items, usually displayed as a progress bar or navigation trail.

---

### StepperItem

Represents a single step in the process.

| Prop        | Type      | Default | Description                                  |
| :---------- | :-------- | :------ | :------------------------------------------- |
| `step`      | `number`  | -       | **Required**. The unique index of this step. |
| `completed` | `boolean` | `false` | Manually mark the step as completed.         |
| `disabled`  | `boolean` | `false` | Disable interactions for this step.          |
| `loading`   | `boolean` | `false` | Show the loading indicator for this step.    |

---

### StepperTrigger

The interactive element used to navigate between steps.

| Prop     | Type           | Default | Description                                                            |
| :------- | :------------- | :------ | :--------------------------------------------------------------------- |
| `render` | `ReactElement` | -       | Replace the rendered element, merging the trigger's props onto it. |

---

### StepperIndicator

Displays the status of the step (e.g., number, checkmark, or custom icon).

---

### StepperSeparator

A visual line between steps.

---

### StepperTitle

The label for the step.

---

### StepperDescription

Additional supporting text for the step.

---

### StepperPanel

A container for step content panels.

---

### StepperContent

The actual content associated with a specific step.

| Prop         | Type      | Default | Description                                             |
| :----------- | :-------- | :------ | :------------------------------------------------------ |
| `value`      | `number`  | -       | **Required**. The step index this content belongs to.   |
| `forceMount` | `boolean` | `false` | Whether to keep the content in the DOM when not active. |

---

### Types

#### StepIndicators

```tsx
type StepIndicators = {
  active?: React.ReactNode
  completed?: React.ReactNode
  inactive?: React.ReactNode
  loading?: React.ReactNode
}
```
