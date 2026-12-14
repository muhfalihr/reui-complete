# Shadcn List Rows

> Horizontal separator between items in a list.

- Type: example, free and open source (MIT)
- Component: [Separator](https://reui.io/components/separator.md)
- Page: https://reui.io/components/separator/c-separator-4
- Docs (Base UI): https://ui.shadcn.com/docs/components/base/separator.md
- Docs (Radix UI): https://ui.shadcn.com/docs/components/radix/separator.md
- MCP: `get_example("c-separator-4")`
- Registry item: https://reui.io/r/styles/base-nova/c-separator-4.json
- Uses: Separator

## Best for

A stack of 3 label and value rows with a rule between every row, labels on the left and muted values on the right

## When not to use

- Priced line items with one rule under the heading and another above the total: use [Order Summary](https://reui.io/components/separator/c-separator-6.md) (`get_example("c-separator-6")`)

## Install

```bash
npx shadcn@latest add @reui/c-separator-4
```

## About Shadcn Separator

### When to use

- Thin rules between a heading and its body, or between the stacked rows of a list or a summary
- Vertical rules between inline labels or side by side menu entries along one row
- Labeled breaks with a short caption centered on the rule, like an or continue with line

### When not to use

- A trail of links from the current page back up to its parent pages: use [Breadcrumb](https://reui.io/components/breadcrumb.md) (`get_component("breadcrumb")`)
- Step lines and named phase breaks in an agent run log or transcript: use [Marker](https://reui.io/components/marker.md) (`get_component("marker")`)
- A list of rows each led by an avatar or icon, with text and an action: use [Item](https://reui.io/components/item.md) (`get_component("item")`)

### Agent notes

- The base `Separator` renders role separator, while the radix twin defaults `decorative` to true and renders role none, hidden from screen readers
- A vertical `Separator` takes its height from `self-stretch`, so it shows only in a flex row or grid unless given a height such as `h-8`

Every ReUI item has a twin like this one; the index is https://reui.io/llms.txt. Agents with the ReUI MCP (https://reui.io/docs/mcp) get the same guidance from the getters named above.
