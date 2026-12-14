# Sales Contact CTA block

> Sales contact CTA banner with the headline left and Contact Us and Book a Call buttons right

Consultation booking row that splits from a 900px card width, holding a 320px action well on the right, and stacks below; message and calendar icons, blue corner glow. shadcn Card, Button. Contact page, services footer.

- Type: Pro block
- Category: [CTA](https://reui.io/blocks/marketing/cta.md)
- Page: https://reui.io/blocks/marketing/cta/cta-16
- MCP: `get_block("cta-16")`
- Built with: Button, Card
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

A dark banner with no illustration, split into copy and a 320px right side action well, with message and calendar icons on 2 buttons

## Agent notes

- Both actions are plain anchor links: point the `href` of Contact Us at a contact route and Book a Call at a scheduler URL, as no dialog or embed is wired
- The action well is a fixed 320px column from 900px card width, so a longer label pushes the second button onto a new row; widen the well in `Cta` first

## When not to use

- A tinted details panel beside a short project inquiry form: use [Project Inquiry](https://reui.io/blocks/marketing/contact/contact-5.md) (`get_block("contact-5")`)
- A one message banner with a single pill action and no second link: use [Headline Only CTA](https://reui.io/blocks/marketing/cta/cta-5.md) (`get_block("cta-5")`)

## Install

```bash
npx shadcn@latest add @reui/cta-16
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
