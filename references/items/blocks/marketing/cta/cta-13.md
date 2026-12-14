# MCP Integrations CTA block

> MCP integrations CTA banner with 11 floating extruded logo tiles on an isometric grid floor

Integration catalog closer: Connect MCP and Browse Integrations links over a Vercel, OpenAI, Resend and Clerk trust row, while tiles spring in and then float. shadcn Card, Button, Separator. For MCP server and API platform pages.

- Type: Pro block
- Category: [CTA](https://reui.io/blocks/marketing/cta.md)
- Page: https://reui.io/blocks/marketing/cta/cta-13
- MCP: `get_block("cta-13")`
- Built with: Button, Card, Separator
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

An integrations banner whose 11 brand tiles spring onto an isometric grid floor and float, beside a static row of 4 trust logos

## Agent notes

- `DESIGN_TILES` in data.tsx lists the 11 tiles with a `left` and `top` on the scene; a tile in front must come later in the array to paint over its neighbour
- `TRUST_LOGOS` holds 4 sample brand wordmarks, each with a `height` tuned so the type lines up; replace them and retune each `height`
- `StackGrid` draws on a fixed `SCENE_WIDTH` canvas scaled to fit by a transform that repeats 624px in cta.tsx; keep tile coordinates in those scene units

## When not to use

- The opening screen of a page rather than a closing banner: use [Integrations Hero](https://reui.io/blocks/marketing/hero/hero-5.md) (`get_block("hero-5")`)
- Integration cards that each connect, toggle or show a status: use [Integrations Gallery](https://reui.io/blocks/application/settings/settings-13.md) (`get_block("settings-13")`)

## Third-party libraries

- Motion v12: [API reference](https://motion.dev/docs/react-motion-component), [docs](https://motion.dev/docs/react) (the docs follow the latest Motion, with no React API break since v12)

## Install

```bash
npx shadcn@latest add @reui/cta-13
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
