# Webinar RSVP block

> Webinar event detail card with collapsible overview, presenters, and Yes/Skip/Maybe RSVP sections

Event card with three collapsible sections: overview rows with live stream and recording switches, presenters, and agenda with Yes/Skip/Maybe RSVP. ReUI Frame and Badge, shadcn Collapsible, Avatar, Switch, Button. For meeting invites and webinars.

- Type: Pro block
- Category: [Schedule](https://reui.io/blocks/application/schedule.md)
- Page: https://reui.io/blocks/application/schedule/schedule-7
- MCP: `get_block("schedule-7")`
- Built with: Avatar, Badge, Button, Collapsible, Frame, Separator, Switch
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

An invite view in 3 collapsible sections: stream and recording switches, a confirmed mark per presenter and a Yes, Skip or Maybe reply

## Agent notes

- `PRESENTERS`, the platform, the 4:00 PM time and the agenda text are hard coded; load them from your own event record
- `rsvp`, `liveStream` and `recording` live only in local state; persist them to your API when they change
- `getEventDate` and `getEventDay` set the event one day after a fixed demo date; pass the real start date instead

## When not to use

- Only one block of text needs to expand and collapse: use [Collapsible](https://reui.io/components/collapsible.md) (`get_component("collapsible")`)
- The rows are workspace toggles and selects, not an event invite: use [General & Display](https://reui.io/blocks/application/settings/settings-9.md) (`get_block("settings-9")`)

## Install

```bash
npx shadcn@latest add @reui/schedule-7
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
