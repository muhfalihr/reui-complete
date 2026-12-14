# Shadcn Field

> Open-source shadcn form field components for form composition, validated inputs, and helper text.

- Type: shadcn/ui component, free
- Page: https://reui.io/components/field
- Docs (Base UI): https://ui.shadcn.com/docs/components/base/field.md
- Docs (Radix UI): https://ui.shadcn.com/docs/components/radix/field.md
- MCP: `get_component("field")`, then `get_examples("field")`
- Examples: 11

## When to use

- Labeled inputs, selects, text areas and code entry with optional hint text under the control
- Preference and permission lists where every switch or checkbox has a title and a description
- Validation states with a red label and one error, or a list of them, under the control

## When not to use

- A complete page for entering or editing a record, such as an invoice or a profile: use the [Form blocks](https://reui.io/blocks/application/form.md)
- A full page of toggle rows for alert channels, app integrations or workspace options: use the [Settings blocks](https://reui.io/blocks/application/settings.md)
- A numeric value stepped with plus and minus buttons or scrubbed by dragging: use [Number Field](https://reui.io/components/number-field.md) (`get_component("number-field")`)

## Agent notes

- `FieldTitle` is a plain div, so a `Checkbox` or `Switch` titled only by it has no accessible name; point a `FieldLabel` at its id instead
- `data-invalid` on `Field` only sets a red text color, which its label inherits; the control turns red from aria-invalid, which no example sets
- Nothing ties `FieldDescription` or `FieldError` to the control; give them ids and list those in the control's aria-describedby

## Third-party libraries

- input-otp v1: [API reference](https://input-otp.rodz.dev/docs/api), [docs](https://input-otp.rodz.dev/docs), used by 1 of 11 examples

## Examples

- [Input Groups](https://reui.io/components/field/c-field-1.md): Fields with input groups. Best for an @ prefix and a fixed mail domain suffix on profile inputs, with a required star and a green available hint.
- [Input & Textarea](https://reui.io/components/field/c-field-2.md): Field with input and textarea. Best for a support ticket subject and message, with a character count set at the right end of the message label row.
- [Select Controls](https://reui.io/components/field/c-field-3.md): Field with select control. Best for plan and billing cycle dropdowns that load set to the pro plan and yearly billing, each with a hint below.
- [Radio & Checkboxes](https://reui.io/components/field/c-field-4.md): Field with radio groups and checkboxes. Best for email opt-in checkboxes with one locked on, then a public or private radio choice, each under its own legend.
- [Slider & Switch](https://reui.io/components/field/c-field-5.md): Filed with slider and switch. Best for a switch at the end of a titled row, then a slider in steps of 5 whose live percent reads beside its label.
- [OTP Input](https://reui.io/components/field/c-field-6.md): Field with OTP input. Best for a native select of delivery methods above a 6 slot code split 3 and 3 by a separator.
- [Settings Form](https://reui.io/components/field/c-field-7.md): Settings form with validation. Best for a long profile settings column mixing a slug error, a bio counter, 2 email switches and a terms checkbox above Save.
- [Permissions](https://reui.io/components/field/c-field-8.md): Permission settings with checkboxes. Best for role access levels from read to admin as ticked rows, with the owner only level disabled and a hint under the legend.
- [Responsive Layout](https://reui.io/components/field/c-field-9.md): Responsive field layout. Best for a member invite whose labels sit beside the inputs on a wide container and stack above them when narrow.
- [Notification Preferences](https://reui.io/components/field/c-field-10.md): Notification preferences form. Best for delivery channels as switch rows and event types as checkbox rows, in 2 legend groups split by a separator.
- [Validation Errors](https://reui.io/components/field/c-field-11.md): Form with validation errors. Best for a sign up with icon addons where the password fails 2 rules, passed as an errors array and shown as bullets.

Every ReUI item has a twin like this one; the index is https://reui.io/llms.txt. Agents with the ReUI MCP (https://reui.io/docs/mcp) get the same guidance from the getters named above.
