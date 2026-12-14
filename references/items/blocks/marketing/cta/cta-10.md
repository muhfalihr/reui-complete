# Tool Handoff CTA block

> Figma and Cursor brand-button CTA centered under a pill eyebrow badge and a 9-avatar builder stack

End-of-page conversion section whose lede pitches components, templates, MCP tools and Agent Skills; avatars show initials until portraits load and the buttons wrap when narrow. ReUI Badge, shadcn Avatar, Button. Dev tool promo, Figma kit page.

- Type: Pro block
- Category: [CTA](https://reui.io/blocks/marketing/cta.md)
- Page: https://reui.io/blocks/marketing/cta/cta-10
- MCP: `get_block("cta-10")`
- Built with: Avatar, Badge, Button
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

Tool handoff actions to preview in Figma or start in Cursor, under a roster of 9 builder portraits

## Agent notes

- `BUILDERS` in data.ts holds the 9 `image` URLs, names and `initials` fallbacks; swap in real people and keep 8 or 9 so the row fits on one line
- Both buttons are brand specific: swap `FigmaLogo` (brand-logos.tsx) and `CursorLight` (shared svgs) together with the labels for other tools
- The badge shows `ReuiMark`, the ReUI logo from brand-logos.tsx; replace it with your own mark

## When not to use

- A newsletter ask with an email field beside the portrait stack and a joined count: use [Newsletter CTA](https://reui.io/blocks/marketing/cta/cta-1.md) (`get_block("cta-1")`)
- A bare row of avatars with initials fallbacks and no call to action around it: use [Avatar](https://reui.io/components/avatar.md) (`get_component("avatar")`)

## Install

```bash
npx shadcn@latest add @reui/cta-10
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
