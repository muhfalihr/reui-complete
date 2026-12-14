# Proof Grid CTA block

> Centered marketing CTA with badge eyebrow, framed three-column proof grid, and dual link buttons

Centered conversion CTA: Badge eyebrow, heading, lede above a ReUI Frame three-column FramePanel proof grid of bordered Item icon tiles, then primary and outline link Buttons. Landing, pricing, product closer; feature grid, dual button CTA.

- Type: Pro block
- Category: [CTA](https://reui.io/blocks/marketing/cta.md)
- Page: https://reui.io/blocks/marketing/cta/cta-4
- MCP: `get_block("cta-4")`
- Built with: Badge, Button, Frame, Item
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

A 3 panel Frame of icon proof points set between the centered pitch and a large primary and outline button pair

## Agent notes

- The 3 proof tiles come from the `PROOF` array of `title`, `description` and `icon`; claims such as 900+ Blocks are sample copy to replace
- The proof grid is set to 3 columns from md, so keep `PROOF` at 3 entries or edit the `grid` columns class

## When not to use

- A split pitch with a picture panel beside the copy and no proof tiles: use [Feature Strip CTA](https://reui.io/blocks/marketing/cta/cta-2.md) (`get_block("cta-2")`)
- A single headline over a gradient with one button and nothing else: use [Headline Only CTA](https://reui.io/blocks/marketing/cta/cta-5.md) (`get_block("cta-5")`)

## Install

```bash
npx shadcn@latest add @reui/cta-4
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
