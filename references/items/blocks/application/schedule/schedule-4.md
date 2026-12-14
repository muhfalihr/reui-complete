# Booking Page block

> Calendly-style meeting booking widget with month calendar, availability dots, and time-slot picker

Pick a date on the month calendar (available days dotted), choose a time slot, confirm. Side panel shows host, session type, platform, duration. ReUI Frame with shadcn Calendar, Select, Avatar, ScrollArea. Appointment scheduling, booking pages.

- Type: Pro block
- Category: [Schedule](https://reui.io/blocks/application/schedule.md)
- Page: https://reui.io/blocks/application/schedule/schedule-4
- MCP: `get_block("schedule-4")`
- Built with: Avatar, Button, Calendar, Frame, Item, Scroll Area, Select
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

A booking page where each date brings its own host, session title and platform, with open days dotted and past days locked

## Agent notes

- `getScheduleForDate` and `CONSULTANTS` generate the host, session and slots from a date hash; replace them with your availability source
- `handleConfirm` only sets `confirmed`; send `selectedDate` and `selectedTime` from there to book the slot
- `AVAILABLE_DATES` marks the dotted days for 365 days from `DEMO_REFERENCE_DATE`; feed it your real open dates

## When not to use

- The page lists many events in a month or day agenda, not open slots: use [Appointment Planner](https://reui.io/blocks/application/schedule/schedule-1.md) (`get_block("schedule-1")`)
- The visitor picks a length first and the slots follow it: use [Session Booking](https://reui.io/blocks/application/schedule/schedule-9.md) (`get_block("schedule-9")`)

## Third-party libraries

- date-fns v4: [docs](https://date-fns.org/v4.1.0/docs/Getting-Started)
- React DayPicker v9: [API reference](https://daypicker.dev/v9/api), [docs](https://daypicker.dev/v9/start)

## Install

```bash
npx shadcn@latest add @reui/schedule-4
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
