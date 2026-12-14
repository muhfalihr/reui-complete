# Countdown Deal Hero block

> Ecommerce shop hero with full-bleed featured deal banner, countdown, and three promo tiles

Sale landing hero: image deal banner with offer headline, live Badge, countdown timer, social proof, dual CTA, plus three promo tiles. ReUI Badge, shadcn Button, Item. Storewide deals, weekly sale, promo page.

- Type: Pro block
- Category: [Shop Hero](https://reui.io/blocks/ecommerce/shop-hero.md)
- Page: https://reui.io/blocks/ecommerce/shop-hero/shop-hero-3
- MCP: `get_block("shop-hero-3")`
- Built with: Badge, Button, Item
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

An oversized 40% Off photo banner with a Live now badge, a fixed countdown and 3 perk tiles for shipping, bundles and first orders

## Agent notes

- `countdown` in `FEATURED_DEAL` is fixed days, hours and minutes that never tick; drive the Ends in text from a real end date
- Replace `FEATURED_DEAL`, its `socialProof` count and the three `PROMO_TILES`; the first order tile prints code WELCOME10 as plain text

## When not to use

- A launch screen for one collection, led by release stats and no sale timer: use [Seasonal Lookbook Hero](https://reui.io/blocks/ecommerce/shop-hero/shop-hero-6.md) (`get_block("shop-hero-6")`)

## Install

```bash
npx shadcn@latest add @reui/shop-hero-3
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
