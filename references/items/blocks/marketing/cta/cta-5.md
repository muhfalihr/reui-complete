# Headline Only CTA block

> Full-width aurora-gradient CTA banner with a two-line headline and one rounded-full pill button

Full-bleed single-message conversion band: one bold two-line headline and a single rounded-full action over a static OKLCH aurora gradient. Built on shadcn Card and Button. For closing CTA sections, hero banners, sign up and get-started callouts.

- Type: Pro block
- Category: [CTA](https://reui.io/blocks/marketing/cta.md)
- Page: https://reui.io/blocks/marketing/cta/cta-5
- MCP: `get_block("cta-5")`
- Built with: Button, Card
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

A headline only band on a static blue aurora gradient, with 1 pill button and no lede, eyebrow or proof

## Agent notes

- The aurora is an inline `style` gradient in fixed oklch values, so it stays dark and blue in both themes; edit the hue there to recolor
- The two-line headline is 2 `span` elements set to `block`, so a longer headline needs both lines rewritten to keep the break

## When not to use

- A dark band with moving neon lines behind a headline and a supporting line: use [Final Conversion CTA](https://reui.io/blocks/marketing/cta/cta-6.md) (`get_block("cta-6")`)
- A consultation row with Contact Us and Book a Call buttons beside the headline: use [Sales Contact CTA](https://reui.io/blocks/marketing/cta/cta-16.md) (`get_block("cta-16")`)

## Install

```bash
npx shadcn@latest add @reui/cta-5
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
