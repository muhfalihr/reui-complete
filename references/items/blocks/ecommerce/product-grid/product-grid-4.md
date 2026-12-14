# Numbered Story Grid block

> Editorial product grid with numbered horizontal chapter tiles, story line and 3-up specs

Editorial product grid of horizontal split tiles: numbered chapter header, square image left, title with price, story line and 3-up specs right. ReUI Badge, shadcn Item and Button, hover-reveal wishlist, sale strikethrough. Collection grid, catalog.

- Type: Pro block
- Category: [Product Grid](https://reui.io/blocks/ecommerce/product-grid.md)
- Page: https://reui.io/blocks/ecommerce/product-grid/product-grid-4
- MCP: `get_block("product-grid-4")`
- Built with: Badge, Button, Item
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

Horizontal tiles numbered 01 to 06, a small square photo beside a story sentence, 3 labeled specs and the price

## Agent notes

- `chapter` is a typed string per product, not computed from position, so renumber it when you add or reorder `PRODUCTS`
- `specs` should hold exactly 3 label and value pairs, because the `dl` is a 3 column grid
- Only `onLikedChange` is wired, so the tile has no cart or size control; add purchase actions to the content column yourself

## When not to use

- A browse by department entry where each tile is a department, not a single item: use the [Category Card blocks](https://reui.io/blocks/ecommerce/category-card.md)

## Install

```bash
npx shadcn@latest add @reui/product-grid-4
```

## About Product Grid blocks

### When to use

- A collection or category page body of photo tiles with prices, sale strikethroughs and a wishlist save
- Comparing colorways through swatches, or buying from the listing with a hover size picker or cart button
- Editorial or lookbook edits whose tiles add a story and specs, or fade to an on model photo on hover

### When not to use

- Dashboard tiles for KPIs, people or records in an app, with no price or buy control: use the [Card blocks](https://reui.io/blocks/application/card.md)
- A bordered panel surface with header, body and footer slots for content not for sale: use [Frame](https://reui.io/components/frame.md) (`get_component("frame")`)
- A listing with its own heading, sort and filter toolbar, breadcrumb or carousel rail: use the [Product Card blocks](https://reui.io/blocks/ecommerce/product-card.md)

### Agent notes

- `ProductGrid` takes no props and maps `PRODUCTS` from data.ts, where each `price` is a preformatted string and every `href` is a hash placeholder
- The wishlist toggle only flips the local `likedProducts` set seeded from `DEFAULT_LIKED_PRODUCT_IDS`; persist it to your own wishlist store
- Each page.tsx adds a `min-h-svh` main and `ProductGrid` sets `max-w-6xl` with its own padding; drop both inside your storefront layout

Every ReUI item has a twin like this one; the index is https://reui.io/llms.txt. Agents with the ReUI MCP (https://reui.io/docs/mcp) get the same guidance from the getters named above.
