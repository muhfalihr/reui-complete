# Shadcn Basic

> Basic frame

- Type: example, free and open source (MIT)
- Component: [Frame](https://reui.io/components/frame.md)
- Page: https://reui.io/components/frame/c-frame-1
- Docs (Base UI): https://reui.io/docs/components/base/frame.md
- Docs (Radix UI): https://reui.io/docs/components/radix/frame.md
- MCP: `get_example("c-frame-1")`
- Registry item: https://reui.io/r/styles/base-nova/c-frame-1.json
- Uses: Frame

## Best for

The full anatomy in placeholder copy, a title bar over one panel and a footer line, at full container width

## When not to use

- Two or more content panels sharing one title bar: use [Separated Panels](https://reui.io/components/frame/c-frame-2.md) (`get_example("c-frame-2")`)
- Settings rows in the shell that expand to reveal their content: use [Accordion](https://reui.io/components/accordion.md) (`get_component("accordion")`)

## Install

```bash
npx shadcn@latest add @reui/c-frame-1
```

## About Shadcn Frame

### When to use

- Dashboard, settings and status sections with a title bar, card panels and a footer line
- Lists of services, records or log entries joined into one stacked column of bordered panels
- A titled shell around other parts, such as a collapsible run step that opens to its instructions

### When not to use

- Several sections that each expand and collapse, one or many open at a time: use [Accordion](https://reui.io/components/accordion.md) (`get_component("accordion")`)
- Ready made KPI tiles, profile summaries or promo offers laid out across a page: use the [Card blocks](https://reui.io/blocks/application/card.md)
- A storefront page of items with photos, prices, swatches and wishlist toggles: use the [Product Grid blocks](https://reui.io/blocks/ecommerce/product-grid.md)

### Agent notes

- `dense` strips the padding and gap of `Frame` itself and pulls each `FramePanel` onto the outer border; the panels keep their own padding
- `stacked` joins only `FramePanel` elements that are adjacent direct children of `Frame`; a wrapper around one leaves both fully rounded and bordered
- `FramePanel` grows into any spare height of `Frame`; pass `fit` when a panel should keep the height of its own content

Every ReUI item has a twin like this one; the index is https://reui.io/llms.txt. Agents with the ReUI MCP (https://reui.io/docs/mcp) get the same guidance from the getters named above.
