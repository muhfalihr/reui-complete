# Shadcn Time Zone

> Time zone label

- Type: example, free and open source (MIT)
- Component: [Time Picker](https://reui.io/components/time-picker.md)
- Page: https://reui.io/components/time-picker/c-time-picker-9
- Docs (Base UI): https://reui.io/docs/components/base/time-picker.md
- Docs (Radix UI): https://reui.io/docs/components/radix/time-picker.md
- MCP: `get_example("c-time-picker-9")`
- Registry item: https://reui.io/r/styles/base-nova/c-time-picker-9.json
- Uses: Field, Time Picker

## Best for

Hand composed trigger content and footer: the value, a fixed zone name and the clock, then only Clear and OK

## Agent notes

- The `doors-open-zone` text is a fixed label that converts nothing; the value stays the venue's wall clock time
- Trigger children replace the default content, so keep `TimePickerValue` in them or the value leaves the accessible name
- The 19:30 `defaultValue` is never read back; add `onValueChange` or a `name` to store the doors time

## When not to use

- A publish moment that needs a day picked as well as an hour: use [Date & Time](https://reui.io/components/time-picker/c-time-picker-13.md) (`get_example("c-time-picker-13")`)

## Install

```bash
npx shadcn@latest add @reui/c-time-picker-9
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
