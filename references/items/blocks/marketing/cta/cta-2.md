# Feature Strip CTA block

> Split CTA card with image media panel, badge eyebrow, dual link buttons, and feature trust strip

Two-column marketing CTA pairing copy with an image media panel on a radial dot-grid backdrop. Badge eyebrow, headline, two icon link Buttons, and a feature strip. ReUI Badge, shadcn Card, Button, Item. Landing CTA, get-started banner, product promo.

- Type: Pro block
- Category: [CTA](https://reui.io/blocks/marketing/cta.md)
- Page: https://reui.io/blocks/marketing/cta/cta-2
- MCP: `get_block("cta-2")`
- Built with: Badge, Button, Card, Item
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

A 2 column card with the pitch and a dot separated feature strip beside an abstract image on a dot grid, hidden on mobile

## Agent notes

- The abstract gradient picture is a hard-coded Unsplash `img` inside the `Item` panel, so swap its `src` and `alt` for your own artwork
- The image panel is `hidden` below md, so mobile shows only the copy column and the feature strip; keep the pitch complete without it

## When not to use

- A centered pitch with 3 icon proof tiles and no picture beside the copy: use [Proof Grid CTA](https://reui.io/blocks/marketing/cta/cta-4.md) (`get_block("cta-4")`)
- A sign in screen that pairs a password form with a tall photo: use the [Auth blocks](https://reui.io/blocks/application/auth.md)

## Install

```bash
npx shadcn@latest add @reui/cta-2
```

## About CTA blocks

### When to use

- A closing get started band with a headline and 1 or 2 actions, some backed by logos, avatars or a rating
- Email capture for a newsletter, a waitlist or release updates, with an inline email field and submit button
- A sales prompt that books a call or opens a contact route rather than a self-serve signup

### When not to use

- The first screen of a page, with the main headline and a product console above the fold: use the [Hero blocks](https://reui.io/blocks/marketing/hero.md)
- A compact promo tile with 1 button, sized to sit beside other cards in an app page: use the [Card blocks](https://reui.io/blocks/application/card.md)
- A sign in or sign up page with a password, a magic link or social provider buttons: use the [Auth blocks](https://reui.io/blocks/application/auth.md)

### Agent notes

- The headline and every action label are written inline in `Cta` in components/cta.tsx, never in a data file; rewrite them there
- No action is wired: every `href` is a placeholder hash and no email form reaches a backend; connect real routes and a submit handler

Every ReUI item has a twin like this one; the index is https://reui.io/llms.txt. Agents with the ReUI MCP (https://reui.io/docs/mcp) get the same guidance from the getters named above.
