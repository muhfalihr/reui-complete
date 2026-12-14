# Fashion Lookbook Grid block

> Fashion Studio Product Grid with Hover-Reveal Details Panel

Studio-shot fashion product grid where cards reveal a details panel on hover with categories, sizes, pricing, and New/Trending badges. ReUI Badge; shadcn Card, Button, Breadcrumb. For apparel catalogs, lookbooks, storefronts.

- Type: Pro block
- Category: [Product Card](https://reui.io/blocks/ecommerce/product-card.md)
- Page: https://reui.io/blocks/ecommerce/product-card/product-card-10
- MCP: `get_block("product-card-10")`
- Built with: Badge, Breadcrumb, Button, Card
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

Full bleed photo tiles with an overlaid title, where hover slides up a blurred panel of size chips, categories and price

## Agent notes

- `leadTime` holds a descriptive blurb, not a delivery time, and `titleLines` is the name split into lines, so keep it in step with `name`
- `sizes` render as static `SizeChips` spans, not buttons, and the tile has no cart or wishlist action
- `image.position` is passed as `objectPosition`, so set it for each photo crop

## When not to use

- A single item with a size picker and add to bag beside its photos: use [Quick Buy Card](https://reui.io/blocks/ecommerce/product-card/product-card-3.md) (`get_block("product-card-3")`)
- A full page for one item with its gallery, variants and reviews: use [Size Picker Detail](https://reui.io/blocks/ecommerce/product-detail/product-detail-1.md) (`get_block("product-detail-1")`)

## Install

```bash
npx shadcn@latest add @reui/product-card-10
```

## About Product Card blocks

### When to use

- A catalog or collection page of items for sale, from a plain tile grid to one with filters and sort
- A similar items or latest arrivals row that pages through 4 tiles at a time with arrow buttons
- A single item quick buy panel with a size or finish picker beside add to bag and wishlist buttons

### When not to use

- Dashboard or admin tiles for metrics, records or settings, with nothing for sale: use the [Card blocks](https://reui.io/blocks/application/card.md)
- Departments or collections to browse into, with no per item price or buy control: use the [Category Card blocks](https://reui.io/blocks/ecommerce/category-card.md)
- A full page for one item with its gallery, spec tables, reviews and related items: use the [Product Detail blocks](https://reui.io/blocks/ecommerce/product-detail.md)

### Agent notes

- `ProductCard` takes no props and renders demo items defined in its own files; add a prop to pass in your catalog
- Every `price` and `compareAtPrice` is a preformatted dollar string; format amounts and currency before you pass them
- Each page.tsx wraps `ProductCard` in a padded `min-h-svh` wrapper; strip it when the block sits inside your storefront layout

Every ReUI item has a twin like this one; the index is https://reui.io/llms.txt. Agents with the ReUI MCP (https://reui.io/docs/mcp) get the same guidance from the getters named above.
