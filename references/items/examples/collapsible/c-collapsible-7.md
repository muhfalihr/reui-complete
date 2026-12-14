# Shadcn Nested List

> Nested collapsible list with actions

- Type: example, free and open source (MIT)
- Component: [Collapsible](https://reui.io/components/collapsible.md)
- Page: https://reui.io/components/collapsible/c-collapsible-7
- Docs (Base UI): https://ui.shadcn.com/docs/components/base/collapsible.md
- Docs (Radix UI): https://ui.shadcn.com/docs/components/radix/collapsible.md
- MCP: `get_example("c-collapsible-7")`
- Registry item: https://reui.io/r/styles/base-nova/c-collapsible-7.json
- Uses: Button, Collapsible, Dropdown Menu, Frame

## Best for

A list of 3 API keys under a toggling Frame header, each row's menu copying its key or deleting the row

## Agent notes

- Replace `initialKeys` with your keys; Delete only filters the local `keys` state, so call your API from `onDelete`
- The plus `Button` sits inside `CollapsibleTrigger` with no handler, so a click on it toggles the list; move it out before wiring an add action

## Install

```bash
npx shadcn@latest add @reui/c-collapsible-7
```

## About Shadcn Collapsible

### When to use

- Cards and panels that hold back secondary detail, such as order items, a usage breakdown or a profile
- Optional settings, advanced form fields and single help answers kept closed until asked for
- Nested navigation menus and file trees, built by placing one collapsible inside another

### When not to use

- Several stacked sections that open and close as one group, often one at a time: use [Accordion](https://reui.io/components/accordion.md) (`get_component("accordion")`)
- A large folder hierarchy that people move through and expand with arrow keys: use [Tree](https://reui.io/components/tree.md) (`get_component("tree")`)
- A complete account or workspace configuration page of grouped switch rows: use the [Settings blocks](https://reui.io/blocks/application/settings.md)

### Agent notes

- The trigger's `aria-expanded` carries open state in both twins and stays scoped when collapsibles nest, so key chevrons and fills on it
- A closed `CollapsibleContent` renders none of its children in either twin, so that text is missing from the server HTML
- Base UI `CollapsibleTrigger` swaps its element through `render` and the Radix one through `asChild`; each reads only its own prop

Every ReUI item has a twin like this one; the index is https://reui.io/llms.txt. Agents with the ReUI MCP (https://reui.io/docs/mcp) get the same guidance from the getters named above.
