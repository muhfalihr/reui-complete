# Magic Link Logos block

> Split magic-link sign-in with a framed testimonial and customer logo wall trust sidebar

Split passwordless login: magic-link email field plus Google, Apple, and GitHub SSO, beside a Frame trust card with a star-rated testimonial and brand logo wall. ReUI Frame; shadcn Field, Input, Button, Avatar. Login, social auth, SaaS onboarding.

- Type: Pro block
- Category: [Auth](https://reui.io/blocks/application/auth.md)
- Page: https://reui.io/blocks/application/auth/auth-10
- Docs (Base UI): https://ui.shadcn.com/docs/components/base/field.md
- Docs (Radix UI): https://ui.shadcn.com/docs/components/radix/field.md
- MCP: `get_block("auth-10")`
- Built with: Avatar, Button, Field, Frame, Input, Item, Separator
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

A magic link sign-in with a sticky right Frame panel of gradient stars, 1 quote with a company mark and 6 logos

## Agent notes

- Replace `AUTH10_TESTIMONIAL`, including its OpenAI `companyLogo`, and the 6 wordmarks in `AUTH10_TRUST_BRANDS`
- `RatingStars` fills each star with a hardcoded #facc15 to #eab308 gradient, so it ignores your theme tokens
- Below lg the `SidebarFrame` quote panel stacks under the form at a 32rem minimum height

## When not to use

- A sticky photo on the left in place of the quote and logo panel: use [Photo Magic Link](https://reui.io/blocks/application/auth/auth-13.md) (`get_block("auth-13")`)
- A centered card over a softened full-bleed photo, with a password: use [Photo Backdrop Login](https://reui.io/blocks/application/auth/auth-8.md) (`get_block("auth-8")`)

## Install

```bash
npx shadcn@latest add @reui/auth-10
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
