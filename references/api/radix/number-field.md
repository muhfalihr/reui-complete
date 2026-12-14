---
title: Number Field
description: A numeric input element with increment and decrement buttons, and a scrub area.
component: true
base: radix
links:
  api: https://base-ui.com/react/components/number-field#api-reference
---

## When to use

- Quantities, amounts and counts stepped up or down by buttons inside a min and max range
- Compact numeric settings whose label scrubs the value when dragged sideways
- Validated amounts in a React Hook Form form, checked by a zod schema with the error shown below

## When not to use

- Free text such as a name, an email or an order ID, with nothing to step: use [Input](https://reui.io/components/input.md) (`get_component("input")`)
- A full plans comparison with tier prices and a seat count to adjust: use the [Pricing blocks](https://reui.io/blocks/marketing/pricing.md)
- A record entry page with many controls, such as a product with price and stock: use the [Form blocks](https://reui.io/blocks/application/form.md)

## Agent notes

- `onValueChange` receives null when the input is cleared, so type a controlled `value` as a number or null
- Set `aria-invalid` on `NumberFieldGroup` to turn its border destructive; a shadcn `Field` marked invalid only recolors text
- An outside label must point `htmlFor` at the `id` passed to `NumberField`, which Base UI sets on the input

## Third-party libraries

- Base UI v1: [API reference](https://base-ui.com/react/components), [docs](https://base-ui.com/react/overview/quick-start), [llms.txt](https://base-ui.com/llms.txt)

<ComponentPreview styleName="base-nova" name="c-number-field-1" />

## Installation

```bash component
npx shadcn@latest add @reui/number-field
```

## Usage

```tsx
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
  NumberFieldScrubArea,
} from "@/components/ui/number-field"
```

```tsx
<NumberField defaultValue={0}>
  <NumberFieldScrubArea label="Quantity" />
  <NumberFieldGroup>
    <NumberFieldDecrement />
    <NumberFieldInput />
    <NumberFieldIncrement />
  </NumberFieldGroup>
</NumberField>
```

## Examples

### Size

<ComponentPreview styleName="base-nova" name="c-number-field-2" />

### With Action Buttons

<ComponentPreview styleName="base-nova" name="c-number-field-3" />

### With Extended Message

<ComponentPreview styleName="base-nova" name="c-number-field-4" />
