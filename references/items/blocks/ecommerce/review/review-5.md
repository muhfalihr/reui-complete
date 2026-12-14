# Testimonial Carousel block

> Ecommerce Product Testimonial Carousel with Autoplay and Dot Pagination

Customer reviews section: looping autoplay carousel of quote cards with star Rating, avatar attribution, and active dot pagination. ReUI Rating, shadcn Carousel, Card, Avatar. Product testimonials, social proof.

- Type: Pro block
- Category: [Review](https://reui.io/blocks/ecommerce/review.md)
- Page: https://reui.io/blocks/ecommerce/review/review-5
- Docs (Base UI): https://reui.io/docs/components/base/rating.md
- Docs (Radix UI): https://reui.io/docs/components/radix/rating.md
- MCP: `get_block("review-5")`
- Built with: Avatar, Card, Carousel, Rating
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

Quote mark cards with the reviewer role and stars on one line under the name, up to 3 in view at once

## Agent notes

- Replace the 6 `TESTIMONIALS`; `TestimonialCard` adds the curly quotes itself, so keep each `quote` free of quotation marks
- `Autoplay` runs on a 6000 ms `delay` and pauses on hover through `stopOnMouseEnter`; tune both in `Reviews`

## When not to use

- Compact cards that open with the stars and leave out the quote mark: use [Star-Led Reviews](https://reui.io/blocks/ecommerce/review/review-6.md) (`get_block("review-6")`)
- A login screen that needs a side panel of rotating customer quotes: use [Customer Quotes Login](https://reui.io/blocks/application/auth/auth-2.md) (`get_block("auth-2")`)

## Third-party libraries

- Embla Carousel Autoplay v8: [API reference](https://www.embla-carousel.com/docs/v8/plugins/autoplay), [docs](https://www.embla-carousel.com/docs/v8/plugins)
- Embla Carousel v8: [API reference](https://www.embla-carousel.com/docs/v8/api), [docs](https://www.embla-carousel.com/docs/v8/get-started/react), through shadcn Carousel

## Install

```bash
npx shadcn@latest add @reui/review-5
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
