# Shadcn Typable Input

> Typable time input

- Type: example, free and open source (MIT)
- Component: [Time Picker](https://reui.io/components/time-picker.md)
- Page: https://reui.io/components/time-picker/c-time-picker-3
- Docs (Base UI): https://reui.io/docs/components/base/time-picker.md
- Docs (Radix UI): https://reui.io/docs/components/radix/time-picker.md
- MCP: `get_example("c-time-picker-3")`
- Registry item: https://reui.io/r/styles/base-nova/c-time-picker-3.json
- Uses: Field, Time Picker

## Best for

Keyboard first entry in a text field with a clock button, where typed times snap to 5 minute steps

## Agent notes

- Typed text commits on blur or Enter, never per keystroke, so `onValueChange` sees only finished times
- `TimePickerInput` takes the root `id` in place of `TimePickerTrigger`, so never render the 2 side by side

## When not to use

- Columns that stay open on the page with nothing to type: use [Inline Panel](https://reui.io/components/time-picker/c-time-picker-1.md) (`get_example("c-time-picker-1")`)

## Install

```bash
npx shadcn@latest add @reui/c-time-picker-3
```

## About Shadcn Time Picker

### When to use

- Appointment, pickup and delivery slots kept on minute steps inside opening hours
- Recurring times of day in settings, such as a daily digest, a standup or a shift start
- Meeting start and end times, and a publish time set beside a chosen day

### When not to use

- A booking card with a day, a list of open slots, a duration and a confirm step: use the [Schedule blocks](https://reui.io/blocks/application/schedule.md)
- A day or a range of days picked with no time of day: use [Calendar](https://reui.io/components/calendar.md) (`get_component("calendar")`)
- A whole data entry page where the time is one field among many: use the [Form blocks](https://reui.io/blocks/application/form.md)

### Agent notes

- A `value` or `defaultValue` set in code shows as given, never snapped to the steps, `min` or `max`; only picks, typing and Now snap
- On `TimePickerTrigger`, `aria-label` replaces the shown value in the accessible name; point `aria-labelledby` at a visible label
- Inside a right to left `dir` wrapper, pass `dir` to `TimePickerContent` too, because the popover portals out of the wrapper

Every ReUI item has a twin like this one; the index is https://reui.io/llms.txt. Agents with the ReUI MCP (https://reui.io/docs/mcp) get the same guidance from the getters named above.
