# Linked Features Hero block

> Bordered blueprint hero with an announcement badge and a three-cell feature grid

Marketing hero for a shadcn/ui registry or MCP tool: an announcement badge, a keyword-emphasized headline and lede, and a Connect/Browse action pair over a three-cell feature grid of icon-tile links. Built on ReUI Badge, IconTile, shadcn Button. For landing page and dev-tool heroes.

- Type: Pro block
- Category: [Hero](https://reui.io/blocks/marketing/hero.md)
- Page: https://reui.io/blocks/marketing/hero/hero-15
- MCP: `get_block("hero-15")`
- Built with: Badge, Button, Icon Tile
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

A text pitch seated low in a bordered box over 3 linked feature cells whose highlight steps every 2.2 seconds

## Agent notes

- `HERO_FEATURES` in data.tsx holds the 3 cells with title, description, icon and `href`; the `href` values are demo anchors
- `CELL_DWELL_MS` is the 2200 ms hold before the highlight moves to the next cell; set it to 0 to stop the walk
- The lede marks shadcn/ui, MCP tools and faster delivery as 3 emphasized `span` elements; rewrite them along with the lede

## When not to use

- Feature cells that swap a product console beside them as the highlight moves: use [Feature Swap Hero](https://reui.io/blocks/marketing/hero/hero-11.md) (`get_block("hero-11")`)
- A centered pitch led by faces and a star rating rather than feature cells: use [Creator Cloud Hero](https://reui.io/blocks/marketing/hero/hero-13.md) (`get_block("hero-13")`)

## Install

```bash
npx shadcn@latest add @reui/hero-15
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
