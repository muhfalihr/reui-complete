# Shadcn Dependencies & Milestones

> Gantt chart with dependency arrows and milestones

- Type: example, free and open source (MIT)
- Component: [Gantt](https://reui.io/components/gantt.md)
- Page: https://reui.io/components/gantt/c-gantt-7
- Docs (Base UI): https://reui.io/docs/components/base/gantt.md
- Docs (Radix UI): https://reui.io/docs/components/radix/gantt.md
- MCP: `get_example("c-gantt-7")`
- Registry item: https://reui.io/r/styles/base-nova/c-gantt-7.json
- Uses: Card, Gantt

## Best for

A rollout chain where QA waits on 2 build tracks and a zero length sign off gate opens the go live step

## Agent notes

- `dependencies` holds predecessor bar ids such as `bar-kickoff`, not row ids, so keep them in step with each bar's `id`
- Arrows only draw: moving a bar never shifts the bars after it, so reschedule dependents in `onEventUpdate`

## When not to use

- Actual dates compared against a frozen plan for each task: use [Baseline Tracking](https://reui.io/components/gantt/c-gantt-6.md) (`get_example("c-gantt-6")`)

## Third-party libraries

- date-fns v4: [docs](https://date-fns.org/v4.1.0/docs/Getting-Started)

## Install

```bash
npx shadcn@latest add @reui/c-gantt-7
```

## About Shadcn Gantt

### When to use

- Project plans where a tree of phases and tasks owns bars dragged and resized along a time axis
- Roadmaps, status reports and team capacity views read anywhere from a single day to a whole year
- Delivery tracked against a frozen plan, or work chained by dependency arrows and milestone diamonds

### When not to use

- A finished planner page with an edit dialog, dispatch rows and rules checked on drop: use the [Gantt blocks](https://reui.io/blocks/application/gantt.md)
- A quarter of sales deals grouped by account, beside board, table and calendar views: use the [CRM blocks](https://reui.io/blocks/solutions/crm.md)
- A list of dated steps or updates read in order, with no bars to drag or resize: use [Timeline](https://reui.io/components/timeline.md) (`get_component("timeline")`)

### Agent notes

- Replace `buildBars`, which dates its sample bars from the start of the current week, with your own records
- Every example seeds bars through `defaultEvents` alone; pass `events` with `onEventsChange` to keep edits in your store

Every ReUI item has a twin like this one; the index is https://reui.io/llms.txt. Agents with the ReUI MCP (https://reui.io/docs/mcp) get the same guidance from the getters named above.
