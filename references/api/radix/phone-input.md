---
title: Phone Input
description: A phone number input component with country selection and validation.
component: true
base: radix
links:
  api: https://gitlab.com/catamphetamine/react-phone-number-input
---

## When to use

- Sign up, contact and checkout forms that collect a number together with its country dial code
- Edit and account screens that show a saved number, either editable or read only
- Single market forms that open preset to one country and format the number the local way

## When not to use

- A plain tel field in one fixed national format with no country picker: use [Input](https://reui.io/components/input.md) (`get_component("input")`)
- A one time code sent by text message once the number is known: use [Input Otp](https://reui.io/components/input-otp.md) (`get_component("input-otp")`)
- A complete personal details page with avatar, name, email and phone in one layout: use the [Profile blocks](https://reui.io/blocks/application/profile.md)

## Agent notes

- Nothing validates the number; check it yourself and pass `aria-invalid` to `PhoneInput`, which turns the country button and the field red
- `placeholder` is the only text naming the field in every example; tie a label to it by id, or pass an aria label
- Height comes from `variant` set to `sm`, `default` or `lg`, not `size`, which stays the native input attribute

## Third-party libraries

- React Phone Number Input v3: [API reference](https://catamphetamine.gitlab.io/react-phone-number-input/docs/index.html#phoneinputwithcountry), [docs](https://gitlab.com/catamphetamine/react-phone-number-input)

We used the [react-phone-number-input](https://gitlab.com/catamphetamine/react-phone-number-input) library to create this component.

<ComponentPreview
  styleName="base-nova"
  name="c-phone-input-1"
  className="[&_.preview>*]:w-full [&_.preview>*]:max-w-xs"
/>

## Installation

```bash
npx shadcn@latest add @reui/phone-input
```

## Usage

```tsx
import { PhoneInput } from "@/components/reui/phone-input"
```

```tsx
<PhoneInput
  placeholder="Enter phone number"
  defaultCountry="US"
  value={value}
  onChange={setValue}
/>
```

## Examples

### Size

<ComponentPreview
  styleName="base-nova"
  name="c-phone-input-2"
  className="[&_.preview>*]:w-full [&_.preview>*]:max-w-xs"
/>

## API Reference

### PhoneInput

The main component for entering phone numbers with country selection.

| Prop             | Type                        | Default     | Description                                                |
| :--------------- | :-------------------------- | :---------- | :--------------------------------------------------------- |
| `value`          | `string`                    | -           | The current phone number value in E.164 format.            |
| `onChange`       | `(value: string) => void`   | -           | Callback fired when the value changes.                     |
| `variant`        | `"sm" \| "default" \| "lg"` | `"default"` | The vertical size of the input and country selector.       |
| `popupClassName` | `string`                    | -           | Additional CSS classes for the country selection dropdown. |
| `defaultCountry` | `Country`                   | -           | The default country selected if no value is provided.      |
| `placeholder`    | `string`                    | -           | Placeholder text for the phone number input.               |
| `className`      | `string`                    | -           | Additional CSS classes for the root container.             |
| `disabled`       | `boolean`                   | `false`     | Whether the input and country selector are disabled.       |

---

### External Props

This component also accepts all props from the [react-phone-number-input](https://gitlab.com/catamphetamine/react-phone-number-input#props) library.
