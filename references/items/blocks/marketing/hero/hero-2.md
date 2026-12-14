# Revenue Console Hero block

> Aurora Console Hero

Split marketing hero for a component registry: Next.js badge, lime-highlighted headline, call to action with an inline star rating, brand row, and a rebuilt analytics console floating on a drifting gradient backdrop, with full dark mode.

- Type: Pro block
- Category: [Hero](https://reui.io/blocks/marketing/hero.md)
- Page: https://reui.io/blocks/marketing/hero/hero-2
- MCP: `get_block("hero-2")`
- Built with: Avatar, Badge, Button, Card, Icon Tile, Item, Kbd, Progress, Rating, Separator, Table
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

A lime marker headline, 1 action beside a star rating and 8 brand wordmarks, next to a revenue console on a drifting photo

## Agent notes

- Replace the sample score, count and review label in `HERO_RATING` and the 8 wordmarks in `HERO_BRANDS`, both in data.tsx
- Get All-access and the `reviewsLabel` link point at a bare hash, so neither reaches a route or a reviews page
- `AppFrame` renders the Acme console as one labelled image from its own `KPIS` and `ORDERS` arrays, so edit those to retell it

## When not to use

- A storefront opener where visitors browse priced products and add them to a cart: use the [Shop Hero blocks](https://reui.io/blocks/ecommerce/shop-hero.md)

## Third-party libraries

- Motion v12: [API reference](https://motion.dev/docs/react-motion-component), [docs](https://motion.dev/docs/react) (the docs follow the latest Motion, with no React API break since v12)

## Install

```bash
npx shadcn@latest add @reui/hero-2
```

## About Hero blocks

### When to use

- The first screen of a landing page: a headline, a lede and the actions a visitor takes first
- A launch pitch beside the product itself, as a rebuilt console, an isometric scene or a carousel
- A waitlist signup that collects an email above the fold, or trust shown by ratings and logos

### When not to use

- A working sidebar layout for the signed in product, not a decorative picture of one: use the [App Shell blocks](https://reui.io/blocks/application/app-shell.md)
- A closing band lower on the page that repeats one signup or upgrade ask: use the [CTA blocks](https://reui.io/blocks/marketing/cta.md)
- A storefront opener that sells goods, with prices, a product mosaic or a cart: use the [Shop Hero blocks](https://reui.io/blocks/ecommerce/shop-hero.md)

### Agent notes

- `Hero` takes no props and renders the page `h1` from copy written inline in components/hero.tsx; keep it the only h1 on the page
- No call to action reaches a route or backend: links point at an `href` hash, form submits only set local state and the rest have no handler
- Each section sets its own `px-4` and `py-12` padding and a `max-w-7xl` track; strip them when your layout already pads content

Every ReUI item has a twin like this one; the index is https://reui.io/llms.txt. Agents with the ReUI MCP (https://reui.io/docs/mcp) get the same guidance from the getters named above.
