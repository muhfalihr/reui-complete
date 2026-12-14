# Apparel Wishlist Grid block

> Apparel Product Grid with Wishlist Toggle and Discount Badges

Centered breadcrumb header over a responsive product grid with image hover, wishlist toggle, content and discount badges, and compare-at pricing. ReUI Badge; shadcn Breadcrumb, Button. Shop, catalog, gallery, ecommerce listing.

- Type: Pro block
- Category: [Product Card](https://reui.io/blocks/ecommerce/product-card.md)
- Page: https://reui.io/blocks/ecommerce/product-card/product-card-1
- MCP: `get_block("product-card-1")`
- Built with: Badge, Breadcrumb, Button
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

Borderless apparel tiles under a centered breadcrumb and title, each with a pinned wishlist heart and no cart or filter controls

## Agent notes

- `products` holds the sample apparel tiles, each with an Unsplash `image` URL; swap in your own catalog and photos
- `handleLikedChange` only toggles the in-memory `likedProducts` Set, seeded from `defaultLikedProductNames`; persist wishlist state yourself
- Breadcrumb, category, title and image links all use placeholder `href` values, the text links styled by `ECOMMERCE_LINK_CLASS_NAME`; point them at real routes

## When not to use

- Tiles that need an add to cart button on every card: use [Add-to-Cart Grid](https://reui.io/blocks/ecommerce/product-grid/product-grid-3.md) (`get_block("product-grid-3")`)

## Install

```bash
npx shadcn@latest add @reui/product-card-1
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
