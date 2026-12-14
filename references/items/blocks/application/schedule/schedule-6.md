# Create Schedule block

> Schedule creation form with member multi-select, date picker, and file upload

Schedule creation form: name input, member multi-select with avatars, date picker, start and end time selects, drag-drop image upload, link and description. ReUI Frame, shadcn Combobox, Avatar, Field, Calendar, Select. For meeting and booking forms.

- Type: Pro block
- Category: [Schedule](https://reui.io/blocks/application/schedule.md)
- Page: https://reui.io/blocks/application/schedule/schedule-6
- MCP: `get_block("schedule-6")`
- Built with: Alert, Avatar, Button, Calendar, Combobox, Field, Frame, Input Group, Item, Label, Popover, Select, Separator, Textarea
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

A create form with avatar chips for members, a popover day field and an image drop zone capped at 3 files of 2 MB

## Agent notes

- Create schedule and Cancel have no handlers; send `scheduleName`, `date`, `startTime`, `endTime`, `link`, `description` and `files` on submit
- The member `Combobox` is uncontrolled and starts from `defaultValue`; add `value` and `onValueChange` to read the chosen members
- `members` is built from the sample `users` list, so replace both with your own team

## When not to use

- Uploading files is the whole job, with no meeting fields around it: use [File Upload](https://reui.io/components/file-upload.md) (`get_component("file-upload")`)
- The create form belongs in a modal and carries a cover image: use [Project With Cover](https://reui.io/blocks/application/dialog/dialog-9.md) (`get_block("dialog-9")`)

## Third-party libraries

- date-fns v4: [docs](https://date-fns.org/v4.1.0/docs/Getting-Started)
- React DayPicker v9: [API reference](https://daypicker.dev/v9/api), [docs](https://daypicker.dev/v9/start), through shadcn Calendar

## Install

```bash
npx shadcn@latest add @reui/schedule-6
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
