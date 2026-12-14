# Photo Backdrop Login block

> Centered Frame login card over a softened photo backdrop with social provider sign-in

Single-card sign-in centered on a blurred Unsplash photo with noise grain: email or username and password fields, show/hide toggle, Forgot password, and Google, Apple, GitHub buttons. ReUI Frame; shadcn Field, InputGroup, Button. Login page.

- Type: Pro block
- Category: [Auth](https://reui.io/blocks/application/auth.md)
- Page: https://reui.io/blocks/application/auth/auth-8
- Docs (Base UI): https://ui.shadcn.com/docs/components/base/field.md
- Docs (Radix UI): https://ui.shadcn.com/docs/components/radix/field.md
- MCP: `get_block("auth-8")`
- Built with: Button, Field, Frame, Input Group, Item, Separator
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

A centered password card over a softened full-bleed photo, under a header with a Create an account pill

## Agent notes

- `AnimatedBackground` is a still photo, not motion; swap the hotlinked Unsplash `BACKGROUND_IMAGE` for an image you host
- Create an account in the header pill and at the foot of `LoginForm`, and its Forgot password link, have no `onClick`
- The 14,000+ product teams caption under `LoginForm` is hardcoded in auth.tsx; put in your own count

## When not to use

- A plain centered card on a flat page, with Google and Apple above the fields: use [Centered Password Login](https://reui.io/blocks/application/auth/auth-20.md) (`get_block("auth-20")`)
- An emailed link sign-in with the photo in a sticky side panel: use [Photo Magic Link](https://reui.io/blocks/application/auth/auth-13.md) (`get_block("auth-13")`)

## Install

```bash
npx shadcn@latest add @reui/auth-8
```

## About Auth blocks

### When to use

- A full page sign-in screen by password, emailed magic link or passkey, with social provider buttons
- A free trial signup page that opens an account from a work email or a social provider
- A split login layout that pairs the sign-in with a testimonial, a customer logo wall or a photo panel

### When not to use

- A data entry page inside the product, such as intake, invites or sign-in method rules: use the [Form blocks](https://reui.io/blocks/application/form.md)
- Security options a signed in admin edits, such as session timeout and access toggles: use the [Settings blocks](https://reui.io/blocks/application/settings.md)
- A newsletter or waitlist email capture band on a landing page: use the [CTA blocks](https://reui.io/blocks/marketing/cta.md)

### Agent notes

- Each form's submit handler only calls `preventDefault`; call your auth backend from it
- The social and SSO provider buttons have no `onClick`; start your OAuth or SAML redirect from each
- Replace the `AuthLogo` mark in auth-logo.tsx with your own brand logo

Every ReUI item has a twin like this one; the index is https://reui.io/llms.txt. Agents with the ReUI MCP (https://reui.io/docs/mcp) get the same guidance from the getters named above.
