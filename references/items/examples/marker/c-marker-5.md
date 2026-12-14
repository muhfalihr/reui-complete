# Shadcn Changed Files

> Changed files summary with border markers

- Type: example, free and open source (MIT)
- Component: [Marker](https://reui.io/components/marker.md)
- Page: https://reui.io/components/marker/c-marker-5
- Docs (Base UI): https://ui.shadcn.com/docs/components/base/marker.md
- Docs (Radix UI): https://ui.shadcn.com/docs/components/radix/marker.md
- MCP: `get_example("c-marker-5")`
- Registry item: https://reui.io/r/styles/base-nova/c-marker-5.json
- Uses: Badge, Marker

## Best for

A diff of 5 files in ruled rows: truncated monospace paths, an added, modified or removed badge and a line delta

## Agent notes

- `CHANGES` is sample diff data; swap in your changed files with a `path`, `kind` and `delta` each
- A new `kind` goes into the union on `Change` and needs an entry in both `ICONS` and `BADGES`, since both are keyed by that union
- Every row but the last takes the border `variant`, so the list never ends on a rule with nothing below it

## When not to use

- A pick or drop area that sends documents, with progress per item: use [File Upload](https://reui.io/components/file-upload.md) (`get_component("file-upload")`)
- A colored page glyph that names each document by its extension: use [File Type](https://reui.io/components/file-type.md) (`get_component("file-type")`)

## Install

```bash
npx shadcn@latest add @reui/c-marker-5
```

## About Shadcn Marker

### When to use

- Agent run logs and tool call lists, one short line of status text per step
- Labeled dividers that split a transcript or run log into named phases
- Ruled summaries such as changed files, and rows that open a link or run an action

### When not to use

- A plain horizontal or vertical rule between content sections or menu items: use [Separator](https://reui.io/components/separator.md) (`get_component("separator")`)
- A complete run console with approval steps, log views or an outcome report: use the [Agent Activity blocks](https://reui.io/blocks/ai-agents/agent-activity.md)
- Dated events or milestones joined by indicator dots and a connecting line: use [Timeline](https://reui.io/components/timeline.md) (`get_component("timeline")`)

### Agent notes

- Make a row a link or button with `render` on the base twin and `asChild` on the radix twin
- `MarkerIcon` is `aria-hidden` with everything inside it, so the `MarkerContent` text alone must say what the row means
- An svg in `MarkerIcon` takes each style's icon size only while it carries no size class of its own

Every ReUI item has a twin like this one; the index is https://reui.io/llms.txt. Agents with the ReUI MCP (https://reui.io/docs/mcp) get the same guidance from the getters named above.
