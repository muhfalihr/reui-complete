# Customer Logos CTA block

> Masked tower photo cutout bleeding off an emerald CTA banner with a looping wordmark marquee

Get-started band with lime Start Building and translucent Read Docs links, 8 wordmarks such as Vercel, GitHub and Supabase that pause on hover, and a photo that drops beneath the copy below 640px. shadcn Card, Button, Separator. Customer logo strip.

- Type: Pro block
- Category: [CTA](https://reui.io/blocks/marketing/cta.md)
- Page: https://reui.io/blocks/marketing/cta/cta-11
- MCP: `get_block("cta-11")`
- Built with: Button, Card, Separator
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

An emerald banner with an architectural photo cut out along the tower outline and a wordmark marquee that pauses on hover

## Agent notes

- `CTA_BRANDS` in data.tsx holds the 8 sample wordmarks such as Vercel, GitHub and Supabase; replace them with your own customers
- `TOWER_POINTS` is a polygon traced to the one `PHOTO`, so a different photo needs a new outline and new crop offsets on the img

## When not to use

- A pitch that shows a product console of charts and tables beside the copy: use [Agency Booking CTA](https://reui.io/blocks/marketing/cta/cta-7.md) (`get_block("cta-7")`)

## Install

```bash
npx shadcn@latest add @reui/cta-11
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
