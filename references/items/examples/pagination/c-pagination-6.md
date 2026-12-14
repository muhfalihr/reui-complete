# Shadcn In Card

> Numbered pagination in card

- Type: example, free and open source (MIT)
- Component: [Pagination](https://reui.io/components/pagination.md)
- Page: https://reui.io/components/pagination/c-pagination-6
- Docs (Base UI): https://ui.shadcn.com/docs/components/base/pagination.md
- Docs (Radix UI): https://ui.shadcn.com/docs/components/radix/pagination.md
- MCP: `get_example("c-pagination-6")`
- Registry item: https://reui.io/r/styles/base-nova/c-pagination-6.json
- Uses: Card, Pagination

## Best for

A padded Card holding round chevrons, pages 1 to 3, an ellipsis, then 10 to 12, with page 1 filled in primary

## Agent notes

- The primary fill comes from a `className` keyed on `page` 1, apart from `isActive`; tie both to your current page

## When not to use

- Page links set straight on the page with no card around them: use [Basic](https://reui.io/components/pagination/c-pagination-1.md) (`get_example("c-pagination-1")`)

## Install

```bash
npx shadcn@latest add @reui/c-pagination-6
```

## About Shadcn Pagination

### When to use

- Numbered page links between previous and next controls under a list, a table or search results
- Compact pagers of back and forward controls alone or beside a page count, for narrow spaces
- Table footers pairing page controls with a rows per page select, a range count or a page jump field

### When not to use

- A records table that sorts and filters its rows and needs its pager built in: use [Data Grid](https://reui.io/components/data-grid.md) (`get_component("data-grid")`)
- A whole table section with a title, toolbar, rows and a working pager: use the [Base blocks](https://reui.io/blocks/data-grid/base.md)
- Page controls kept in local state that run click handlers, with no URL per page: use [Button Group](https://reui.io/components/button-group.md) (`get_component("button-group")`)

### Agent notes

- `PaginationLink` renders its own anchor and takes neither `render` nor `asChild`; swap that anchor for your router link in your copy of the component
- Every `href` is a hash placeholder and each page number, count and current page is typed in; derive them from your page state or URL

Every ReUI item has a twin like this one; the index is https://reui.io/llms.txt. Agents with the ReUI MCP (https://reui.io/docs/mcp) get the same guidance from the getters named above.
