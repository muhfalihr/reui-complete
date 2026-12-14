# Shadcn Embedded Panel

> Embedded panel without a popover.

- Type: example, free and open source (MIT)
- Component: [Cascader](https://reui.io/components/cascader.md)
- Page: https://reui.io/components/cascader/c-cascader-7
- Docs (Base UI): https://reui.io/docs/components/base/cascader.md
- Docs (Radix UI): https://reui.io/docs/components/radix/cascader.md
- MCP: `get_example("c-cascader-7")`
- Registry item: https://reui.io/r/styles/base-nova/c-cascader-7.json
- Uses: Card, Cascader

## Best for

A docs table of contents searched and drilled right on the page inside a Card, with the list height capped at 240px

## Agent notes

- Picking a page only stores it in `value`; navigate to it from `onValueChange` yourself
- Keep `maxHeight` on `CascaderList`: with `inline` there is no positioner, so the cap is the only bound on the panel

## When not to use

- A picker that opens from a button and floats over the page: use [Attribute Picker](https://reui.io/components/cascader/c-cascader-1.md) (`get_example("c-cascader-1")`)

## Install

```bash
npx shadcn@latest add @reui/c-cascader-7
```

## About Shadcn Cascader

### When to use

- Form fields that commit one value from a nested tree, such as a category, region, file or department
- Picking several nodes at once, such as permissions, report columns or shipping zones with cascading checks
- Deep or large hierarchies as Miller columns, an expanding tree, an inline panel or levels fetched on demand

### When not to use

- A short flat list of options with no nesting: use [Select](https://reui.io/components/select.md) (`get_component("select")`)
- A folder hierarchy browsed on the page rather than picked into a form field: use [Tree](https://reui.io/components/tree.md) (`get_component("tree")`)
- A table of records whose cells are edited in place and saved together: use the [Editing blocks](https://reui.io/blocks/data-grid/editing.md)

### Agent notes

- Parts live in separate files with no index: `CascaderItems` comes from `cascader-item`, while `CascaderInput` and `CascaderValue` come from `cascader-nav`
- Give every node a `value` that is unique across the whole tree, not only within its level; a repeated `value` silently drops the later row

Every ReUI item has a twin like this one; the index is https://reui.io/llms.txt. Agents with the ReUI MCP (https://reui.io/docs/mcp) get the same guidance from the getters named above.
