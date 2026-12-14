# Seasonal Lookbook Hero block

> Editorial split shop hero with brand stamp, dual Shop The Edit and Sale CTAs, and collection image

Collection-level storefront hero: split Card with editorial column (brand stamp, headline, release-stats row) and atmospheric image with a New Drop Badge. Dual Shop The Edit and Sale CTAs. ReUI Badge, shadcn Card, Button. Seasonal lookbook.

- Type: Pro block
- Category: [Shop Hero](https://reui.io/blocks/ecommerce/shop-hero.md)
- Page: https://reui.io/blocks/ecommerce/shop-hero/shop-hero-6
- MCP: `get_block("shop-hero-6")`
- Built with: Badge, Button, Card
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

One Card split into copy and photo, with an edition stamp, a pinging release dot and a sale button carrying its discount badge

## Agent notes

- `SHOP` holds the copy, links and image; the release stats row prints `newPieces` and `salePieces` as typed numbers, not counts
- The count 32 repeats in `newPieces`, `collectionMeta` and the spelled out `lede`, so change all three together
- The sale Button shows `saleCta` badge text Up to 40% as typed copy inside a link; match it to the real discount

## When not to use

- A first screen that sells individual products, each with a price and an add button: use [Live Cart Hero](https://reui.io/blocks/ecommerce/shop-hero/shop-hero-1.md) (`get_block("shop-hero-1")`)

## Install

```bash
npx shadcn@latest add @reui/shop-hero-6
```

## About Shop Hero blocks

### When to use

- The opening screen of a storefront home page, told through a season, collection or brand story
- A sale or new drop launch that puts the offer, release status and shop links up front
- A first screen that routes shoppers into categories, collections or a few featured products

### When not to use

- The top of a software landing page led by an app console, code card or logo cloud: use the [Hero blocks](https://reui.io/blocks/marketing/hero.md)
- A closing band that asks for a signup, an email or a sales call, with nothing to buy: use the [CTA blocks](https://reui.io/blocks/marketing/cta.md)
- One offer built around a promo code the shopper copies before checkout: use the [Coupon blocks](https://reui.io/blocks/ecommerce/coupon.md)

### Agent notes

- `Hero` takes no props, so its copy, links and photos are hardcoded in components/hero.tsx; lift them into props to reuse it
- Every `href` is a hash placeholder and every photo hotlinks images.unsplash.com; point them at your own routes and hosted images
- The only h1 is a sr-only one in each page.tsx, inside a `min-h-svh` main; `Hero` starts at h2, so give your page its own h1

Every ReUI item has a twin like this one; the index is https://reui.io/llms.txt. Agents with the ReUI MCP (https://reui.io/docs/mcp) get the same guidance from the getters named above.
