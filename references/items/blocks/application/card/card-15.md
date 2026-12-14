# Meeting Agenda Cards block

> Meeting cards grid with attendee avatars, duration badge, and a Join Meeting link

Two-column grid of agenda meeting cards: title, time, duration badge, attendee AvatarGroup with overflow count, kebab menu, and a Google Meet Join link. ReUI Frame, Badge with shadcn Avatar, DropdownMenu, Button. For calendars, schedules, agendas.

- Type: Pro block
- Category: [Card](https://reui.io/blocks/application/card.md)
- Page: https://reui.io/blocks/application/card/card-15
- MCP: `get_block("card-15")`
- Built with: Avatar, Badge, Button, Dropdown Menu, Frame, Item
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

Meeting agenda cards with start time, a duration badge, an avatar stack and a Google Meet or video join link

## Agent notes

- `AttendeeGroup` hardcodes 3 portraits and a +3 count and ignores each card's `attendees`; map them from `MEETING_CARDS`
- The Join Meeting anchor has a fixed placeholder `href`, and `IMeetingCard` holds no meeting URL; add one per card
- Edit and Copy link in each meeting's header `DropdownMenu` have no handler

## When not to use

- A day agenda beside a month calendar, filtered by event status: use [Appointment Planner](https://reui.io/blocks/application/schedule/schedule-1.md) (`get_block("schedule-1")`)
- Booking a new meeting with a date, a time slot, a duration and recurrence: use [Meeting Scheduler](https://reui.io/blocks/application/schedule/schedule-3.md) (`get_block("schedule-3")`)

## Install

```bash
npx shadcn@latest add @reui/card-15
```

## About Card blocks

### When to use

- Rows and grids of KPI tiles, each a value and a label with an optional trend badge or icon
- Grids of small linked cards for features, setup steps, guides, integrations or partner logos
- One record or offer per card: a profile, applicant, delivery, meeting, job, asset price or promo

### When not to use

- A metric panel with a progress bar, a segmented gauge or supporting rows under the total: use the [Stats blocks](https://reui.io/blocks/application/stats.md)
- A KPI whose trend over time is plotted, with a period switcher or tooltips: use the [Area Chart blocks](https://reui.io/blocks/chart/area-chart.md)
- A whole overview page: a header, a row of KPI tiles, then a work list or trend panel: use the [Dashboard blocks](https://reui.io/blocks/application/dashboard.md)

### Agent notes

- Every block centers itself in a padded `min-h-svh` wrapper in page.tsx or its root component; remove it when the card goes inside your own page

Every ReUI item has a twin like this one; the index is https://reui.io/llms.txt. Agents with the ReUI MCP (https://reui.io/docs/mcp) get the same guidance from the getters named above.
