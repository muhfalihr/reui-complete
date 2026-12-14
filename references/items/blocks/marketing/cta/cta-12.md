# Proof Points CTA block

> Rotating Mars CTA banner on dotted indigo with paired buttons and 3 pulsing proof checks

Launch section pairing light and translucent link buttons with Live integrations, Agent ready and Open standards checks; the planet turns under a fixed Sun, relit per fragment. shadcn Card, Button, Separator. Space promo, get started page.

- Type: Pro block
- Category: [CTA](https://reui.io/blocks/marketing/cta.md)
- Page: https://reui.io/blocks/marketing/cta/cta-12
- MCP: `get_block("cta-12")`
- Built with: Button, Card, Separator
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

An indigo banner where a WebGL Mars turns under a fixed sun, with 3 check proof points whose rings pulse in turn

## Agent notes

- `PROOF_POINTS` sets the 3 check labels and each `ringDelay`; the delays sit 1.8s apart across a 5.4s ring cycle, so retime them if the count changes
- The planet photo in `PHOTO` is cut by `PLANET_MASK` and lit through `DISC` and `SUN` in planet.tsx; all are fitted to that one image

## Install

```bash
npx shadcn@latest add @reui/cta-12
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
