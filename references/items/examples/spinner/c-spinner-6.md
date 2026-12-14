# Shadcn Pending Buttons

> Button loading states

- Type: example, free and open source (MIT)
- Component: [Spinner](https://reui.io/components/spinner.md)
- Page: https://reui.io/components/spinner/c-spinner-6
- Docs (Base UI): https://ui.shadcn.com/docs/components/base/spinner.md
- Docs (Radix UI): https://ui.shadcn.com/docs/components/radix/spinner.md
- MCP: `get_example("c-spinner-6")`
- Registry item: https://reui.io/r/styles/base-nova/c-spinner-6.json
- Uses: Button, Spinner

## Best for

Disabled default, outline and secondary buttons, each pairing a spinner with a pending word like Saving

## When not to use

- An icon only square control with no words beside the indicator: use [In Buttons](https://reui.io/components/spinner/c-spinner-2.md) (`get_example("c-spinner-2")`)
- A save action that moves to saving then saved on its own after one click: use [Button](https://reui.io/components/button.md) (`get_component("button")`)

## Install

```bash
npx shadcn@latest add @reui/c-spinner-6
```

## About Shadcn Spinner

### When to use

- Pending states inside buttons, status badges and search fields while a request runs
- Loading views for a card or an empty panel, including blurred covers over content being refreshed
- Inline notes such as checking, syncing or reconnecting, led by a small tinted spinner or bouncing dots

### When not to use

- Content of a known layout, held as muted placeholder shapes until it arrives: use [Skeleton](https://reui.io/components/skeleton.md) (`get_component("skeleton")`)
- A wait where the share of work done is known, such as an upload percent: use [Progress](https://reui.io/components/progress.md) (`get_component("progress")`)
- A save control that tracks its own pending and done states after a click: use [Button](https://reui.io/components/button.md) (`get_component("button")`)

### Agent notes

- No example holds a pending flag and `disabled` is hardcoded where it appears; show the indicator and lock controls from your own request state

Every ReUI item has a twin like this one; the index is https://reui.io/llms.txt. Agents with the ReUI MCP (https://reui.io/docs/mcp) get the same guidance from the getters named above.
