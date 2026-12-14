# Shadcn Travel blocks

> Tour and event travel operator pages for package orders, fulfillment, and day-by-day itineraries.

- Type: Pro blocks (Solutions)
- Page: https://reui.io/blocks/solutions/travel
- Blocks: 2
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## When to use

- A travel operator's home page: order KPIs, recent package orders, upcoming events and the team's tasks
- One booked package's itinerary day by day: reorderable stops, timing checks and margin by stop and day

## When not to use

- Appointments booked by time slot and staff member, or hotel stays on a room board: use the [Bookings blocks](https://reui.io/blocks/solutions/bookings.md)
- Stock, warehouse and shipping fulfillment for physical goods: use the [Inventory blocks](https://reui.io/blocks/solutions/inventory.md)

## Agent notes

- Each block keeps the Larkspur demo world in its own data.ts with `REFERENCE_DATE` as the frozen today; swap the records, keep the rules

## Third-party libraries

- Sonner v2: [API reference](https://sonner.emilkowal.ski/toast), [docs](https://sonner.emilkowal.ski/getting-started), used by 2 of 2 blocks
- TanStack Table v9: [API reference](https://tanstack.com/table/v9/docs/framework/react/reference/index), [docs](https://tanstack.com/table/v9/docs/framework/react/quick-start), used by 1 of 2 blocks
- dnd kit v6: [API reference](https://dndkit.com/legacy/api-documentation/context-provider/dnd-context/), [docs](https://dndkit.com/legacy/introduction/getting-started/), used by 1 of 2 blocks (these are the Legacy docs; dndkit.com's default docs cover the newer @dnd-kit/react, a different API)

## Blocks

- [Travel Operator Home](https://reui.io/blocks/solutions/travel/solution-travel-1.md): Event Travel Operator Home with Order KPIs, Recent Orders and Upcoming Events. Best for a daily operator home: order KPIs, a recent orders grid with fulfillment and new order sheets, event filters and a task list.
- [Itinerary Builder](https://reui.io/blocks/solutions/travel/solution-travel-2.md): Travel Itinerary Builder with Day Tabs, Reorderable Stops, Timing Checks and Stop Margins. Best for one booked package itinerary: day tabs over a stop timeline, timing checks with one-click fixes and a stepped traveler preview.

Every ReUI item has a twin like this one; the index is https://reui.io/llms.txt. Agents with the ReUI MCP (https://reui.io/docs/mcp) get the same guidance from the getters named above.
