# Meeting Scheduler block

> Meeting scheduler card with calendar, time-slot list, duration and recurrence selects, and switches

Schedule a meeting: pick a date, choose an available time slot, set duration and recurrence, add title and notes, toggle waiting room and auto-record. Booking form using ReUI Frame, shadcn Calendar, Select, Switch, Input, Textarea, Button.

- Type: Pro block
- Category: [Schedule](https://reui.io/blocks/application/schedule.md)
- Page: https://reui.io/blocks/application/schedule/schedule-3
- MCP: `get_block("schedule-3")`
- Built with: Button, Calendar, Frame, Input, Label, Scroll Area, Select, Separator, Switch, Textarea
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

A meeting setup with duration and repeat selects, a title and notes, and waiting room and auto-record switches under the slot list

## Agent notes

- `handleSchedule` only sets `scheduled`; send `selectedDate`, `selectedTime`, `duration`, `recurrence`, `title`, `description`, `waitingRoom` and `recording`
- `TIME_SLOTS` is generated here with 12:00 and 12:30 marked unavailable; load real availability for the picked day
- `NOW` pins the demo clock to 30 June 2026 for the default day and weekday highlight; use the real date in your app

## When not to use

- Only a day and one time slot are needed, with no repeat, title or notes: use [Session Booking](https://reui.io/blocks/application/schedule/schedule-9.md) (`get_block("schedule-9")`)
- A guest books a host's open slots on a public page: use [Booking Page](https://reui.io/blocks/application/schedule/schedule-4.md) (`get_block("schedule-4")`)

## Third-party libraries

- date-fns v4: [docs](https://date-fns.org/v4.1.0/docs/Getting-Started)
- React DayPicker v9: [API reference](https://daypicker.dev/v9/api), [docs](https://daypicker.dev/v9/start), through shadcn Calendar

## Install

```bash
npx shadcn@latest add @reui/schedule-3
```

## About Schedule blocks

### When to use

- Booking a session or setting up a meeting: a day, a time slot, a duration and a confirm step
- A month view card with the picked day's events and attendees, or a team's attendance counts
- Creating a scheduled event with members and files, or an event's detail card with an RSVP

### When not to use

- A full page week or month grid where people drag, resize and create events: use the [Event Calendar blocks](https://reui.io/blocks/application/event-calendar.md)
- A plain day or range field in a form, with no slots, agenda or booking card: use [Calendar](https://reui.io/components/calendar.md) (`get_component("calendar")`)
- A drop zone for attachments on its own, with no booking or meeting fields: use [File Upload](https://reui.io/components/file-upload.md) (`get_component("file-upload")`)

### Agent notes

- `Schedule` takes no props and saves or sends nothing; add a callback to hand the picked day, time or form values to your app
- Each `Schedule` caps its width with a max-w class on its root `Frame`, and page.tsx centers it with p-10 md:p-20; drop both inside your layout

Every ReUI item has a twin like this one; the index is https://reui.io/llms.txt. Agents with the ReUI MCP (https://reui.io/docs/mcp) get the same guidance from the getters named above.
