# Shadcn Custom Colors

> Progress bar with custom colors.

- Type: example, free and open source (MIT)
- Component: [Progress](https://reui.io/components/progress.md)
- Page: https://reui.io/components/progress/c-progress-8
- Docs (Base UI): https://ui.shadcn.com/docs/components/base/progress.md
- Docs (Radix UI): https://ui.shadcn.com/docs/components/radix/progress.md
- MCP: `get_example("c-progress-8")`
- Registry item: https://reui.io/r/styles/base-nova/c-progress-8.json
- Uses: Progress

## Best for

Stacked bars in 5 fixed palette fills from green to violet that all slide from 45 to 75 together on load

## Agent notes

- All 5 bars read one `progress` state that a `setTimeout` moves from 45 to 75 once after 500ms; give each bar its own value
- Each fill is a fixed palette class such as `bg-green-500` on the `progress-indicator` slot, so it stays the same in every theme and in dark mode

## When not to use

- A single bar that advances by itself with a status line that rewords: use [Status Messages](https://reui.io/components/progress/c-progress-4.md) (`get_example("c-progress-4")`)

## Install

```bash
npx shadcn@latest add @reui/c-progress-8
```

## About Shadcn Progress

### When to use

- Labeled bars that report how far an upload, a download or a workspace setup has got, as a percent
- File transfer rows with time left, and setup checklists whose bar counts the steps done
- Compact bars in dense list rows, and bars pinned to a set height or filled in a color of their own

### When not to use

- A drop zone or picker where people choose the documents and images to send: use [File Upload](https://reui.io/components/file-upload.md) (`get_component("file-upload")`)
- Numbered steps the user can open or move between, each with its own panel: use [Stepper](https://reui.io/components/stepper.md) (`get_component("stepper")`)
- A wait of unknown length, where no share of the work done can be shown: use [Spinner](https://reui.io/components/spinner.md) (`get_component("spinner")`)

### Agent notes

- `ProgressLabel` and `ProgressValue` exist in the base twin only; radix `Progress` drops its children, so print the label and percent beside it
- Set bar height on the `progress-track` slot in base, as `c-progress-2` does, and with a height class on `Progress` in radix, whose root is the track
- Only a base `ProgressLabel` names the bar for screen readers; give every other bar, radix ones included, an aria-label naming the task

Every ReUI item has a twin like this one; the index is https://reui.io/llms.txt. Agents with the ReUI MCP (https://reui.io/docs/mcp) get the same guidance from the getters named above.
