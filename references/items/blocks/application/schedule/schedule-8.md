# Team Agenda block

> Compact month calendar card with per-day category dots, filter chips, and attendee-avatar agenda

Month calendar card with colored category dots per day, category filter chips, and a scrollable day agenda of events with attendee avatar groups. ReUI Frame, shadcn Calendar, Select, Avatar, ScrollArea. Mini schedule, team agenda widget.

- Type: Pro block
- Category: [Schedule](https://reui.io/blocks/application/schedule.md)
- Page: https://reui.io/blocks/application/schedule/schedule-8
- MCP: `get_block("schedule-8")`
- Built with: Avatar, Button, Calendar, Frame, Item, Popover, Scroll Area, Select, Separator
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

A narrow team agenda with up to 3 color dots per day for sprint, standup, review, deadline and workshop, and chips to filter them

## Agent notes

- `EVENTS` comes from `buildEvents` around the fixed `DEMO_REFERENCE_DATE`; replace it with your calendar feed
- The plus `Button` in the date header and the empty state `Button` have no `onClick`; wire both to your create flow
- Colors come from hex values in `CATEGORY_CONFIG`; add a category by extending `EventCategory`, `CATEGORY_CONFIG` and `FILTERS` together

## When not to use

- Events carry a status such as pending or cancelled rather than a category: use [Appointment Planner](https://reui.io/blocks/application/schedule/schedule-1.md) (`get_block("schedule-1")`)
- The team needs a full month grid with weeks and drag editing: use [Personal Calendar](https://reui.io/blocks/application/event-calendar/event-calendar-1.md) (`get_block("event-calendar-1")`)

## Third-party libraries

- React DayPicker v9: [API reference](https://daypicker.dev/v9/api), [docs](https://daypicker.dev/v9/start)
- little-date v1: [API reference](https://github.com/vercel/little-date#advanced-options), [docs](https://github.com/vercel/little-date)

## Install

```bash
npx shadcn@latest add @reui/schedule-8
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
