# Shadcn Tree Multi-Select

> Cascading tree multi-select inside a popover.

- Type: example, free and open source (MIT)
- Component: [Cascader](https://reui.io/components/cascader.md)
- Page: https://reui.io/components/cascader/c-cascader-18
- Docs (Base UI): https://reui.io/docs/components/base/cascader.md
- Docs (Radix UI): https://reui.io/docs/components/radix/cascader.md
- MCP: `get_example("c-cascader-18")`
- Registry item: https://reui.io/r/styles/base-nova/c-cascader-18.json
- Uses: Button, Cascader

## Best for

Shipping zones by continent, region and country, where 1 press takes a whole region and the trigger names top picks plus a country total

## Agent notes

- Under `cascade`, ticking a region puts the region and every country in `value`; filter to leaves as `ZoneValue` does before saving
- Leave `maxHeight` off `CascaderList` here; the popover bounds the growing tree by the viewport height left below the trigger

## When not to use

- Permissions picked one by one under a cap, with no parent and child linking: use [Multi-Select Cap](https://reui.io/components/cascader/c-cascader-2.md) (`get_example("c-cascader-2")`)

## Install

```bash
npx shadcn@latest add @reui/c-cascader-18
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
