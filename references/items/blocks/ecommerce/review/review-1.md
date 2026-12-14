# Avatar Review Carousel block

> Product reviews carousel with autoplay slides and avatar thumbnail navigation

Slides one full testimonial at a time with an attribution bar (reviewer, star rating, variant, verified badge) and avatar thumbnails to jump reviews. ReUI Rating, Badge, shadcn Carousel, Avatar, Button. Product pages, testimonials, social proof.

- Type: Pro block
- Category: [Review](https://reui.io/blocks/ecommerce/review.md)
- Page: https://reui.io/blocks/ecommerce/review/review-1
- Docs (Base UI): https://reui.io/docs/components/base/rating.md
- Docs (Radix UI): https://reui.io/docs/components/radix/rating.md
- MCP: `get_block("review-1")`
- Built with: Avatar, Badge, Button, Carousel, Rating
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

One 2 paragraph review per slide, with a reviewer bar that tracks the active slide and an overlapping avatar stack to jump between them

## Agent notes

- Replace the 5 `REVIEWS`; each needs a 2 item `paragraphs` tuple that `ReviewCard` renders as the slide body
- The Write A Review `Button` has no `onClick`, so it does nothing until you wire it to your review form
- `Autoplay` advances every 6000 ms and pauses on hover through `stopOnMouseEnter`; edit `delay` to change the pace

## When not to use

- A photo gallery with thumbnails beside a buy box and no review text: use [Compact Buy Box](https://reui.io/blocks/ecommerce/product-detail/product-detail-5.md) (`get_block("product-detail-5")`)

## Third-party libraries

- Embla Carousel Autoplay v8: [API reference](https://www.embla-carousel.com/docs/v8/plugins/autoplay), [docs](https://www.embla-carousel.com/docs/v8/plugins)
- Embla Carousel v8: [API reference](https://www.embla-carousel.com/docs/v8/api), [docs](https://www.embla-carousel.com/docs/v8/get-started/react), through shadcn Carousel

## Install

```bash
npx shadcn@latest add @reui/review-1
```

## About Review blocks

### When to use

- Customer reviews on a product page: stars, reviewer avatars and a link to all reviews
- Buyer quotes as social proof, rotating in an auto playing slider or set out in a static grid
- A ratings overview with the average score, star distribution bars and the topics buyers mention

### When not to use

- A slider of product photos or promo slides with no buyer quotes in it: use [Carousel](https://reui.io/components/carousel.md) (`get_component("carousel")`)
- A star score on its own, or a star input inside a form with no review text: use [Rating](https://reui.io/components/rating.md) (`get_component("rating")`)
- Rows of metrics, transactions or integrations with a figure or button on each: use the [List blocks](https://reui.io/blocks/application/list.md)

### Agent notes

- Every `Reviews` root takes no props and reads `PRODUCT` plus `REVIEWS` or `TESTIMONIALS` from data.ts; add props to pass in your own product
- `PRODUCT.reviewCount` is a fixed 1284, not the length of the 3 to 6 reviews each block renders; set it from your review total
- Reviewer names link to `authorHref` and the review count to `PRODUCT.allReviewsHref`, both demo hash anchors to point at your routes

Every ReUI item has a twin like this one; the index is https://reui.io/llms.txt. Agents with the ReUI MCP (https://reui.io/docs/mcp) get the same guidance from the getters named above.
