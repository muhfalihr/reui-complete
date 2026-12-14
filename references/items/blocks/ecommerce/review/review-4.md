# Pull-Quote Reviews block

> Ecommerce Customer Reviews Pull-Quote Highlights Grid With Star Ratings and Avatars

Product review highlights section: six verified-buyer pull-quote tiles in a responsive grid, each with quote glyph, star Rating, score, avatar and posted date. ReUI Rating, shadcn Avatar, Button. Testimonials, ratings, social proof.

- Type: Pro block
- Category: [Review](https://reui.io/blocks/ecommerce/review.md)
- Page: https://reui.io/blocks/ecommerce/review/review-4
- Docs (Base UI): https://reui.io/docs/components/base/rating.md
- Docs (Radix UI): https://reui.io/docs/components/radix/rating.md
- MCP: `get_block("review-4")`
- Built with: Avatar, Button, Rating
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

A static 3 column wall of short quotes with no carousel or client state, each signed with avatar, stars, score and post date

## Agent notes

- `verified` and `variant` on each `REVIEWS` entry are never rendered by `QuoteTile`, so the tiles show no verified mark
- Write A Review is a bare outline `Button` with no click handler; attach your review form trigger to it

## When not to use

- Quotes that advance by themselves in a slider and not a fixed wall: use [Star-Led Reviews](https://reui.io/blocks/ecommerce/review/review-6.md) (`get_block("review-6")`)
- Reviews that need a title, a verified badge and a helpful count on each entry: use [Topic Filter Reviews](https://reui.io/blocks/ecommerce/review/review-2.md) (`get_block("review-2")`)

## Install

```bash
npx shadcn@latest add @reui/review-4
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
