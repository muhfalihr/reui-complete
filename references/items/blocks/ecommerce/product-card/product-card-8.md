# Rated Product Grid block

> Filterable e-commerce product grid with sort, ratings, and wishlist

Product listing page with breadcrumb header, a filter popover (category, status, sale-only), sort menu, star ratings, and wishlist toggles. Uses ReUI Badge, Rating; shadcn Breadcrumb, Button, Field, Popover, Select, Switch. For shop, catalog pages.

- Type: Pro block
- Category: [Product Card](https://reui.io/blocks/ecommerce/product-card.md)
- Page: https://reui.io/blocks/ecommerce/product-card/product-card-8
- MCP: `get_block("product-card-8")`
- Built with: Badge, Breadcrumb, Button, Field, Popover, Rating, Select, Switch
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

A rated device grid with a Highest Rated sort, category and status filters, a live device count and an add to cart on every tile

## Agent notes

- The Status filter reads `status` while the tile badge reads `contentBadge`, so keep the two in step when you swap in your catalog
- The Add to Cart `Button` on each tile has no handler; wire it to your cart
- Sorting reads `priceValue`, `rating`, `releaseRank` and `featuredRank`, separate from display `price` and `reviewLabel`; fill them from your catalog

## When not to use

- Catalog narrowing by swatches and removable chips in a side panel: use [Full Facet Panel](https://reui.io/blocks/ecommerce/filter-sidebar/filter-sidebar-4.md) (`get_block("filter-sidebar-4")`)
- A collections page filtered by a toolbar, with no individual items for sale: use [Filterable Collections](https://reui.io/blocks/ecommerce/category-card/category-card-2.md) (`get_block("category-card-2")`)

## Install

```bash
npx shadcn@latest add @reui/product-card-8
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
