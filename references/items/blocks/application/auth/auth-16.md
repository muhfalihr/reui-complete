# Work Email Continue block

> Full-page sign-in with app header, SSO and email-continue form, and customer logo trust strip footer

Single-column sign-in: app header with create-workspace link, centered Google, GitHub, and SSO buttons over one work-email Continue field, plus a footer customer logo wall. shadcn Button, Field, Input, Separator. Login, social auth, SaaS onboarding.

- Type: Pro block
- Category: [Auth](https://reui.io/blocks/application/auth.md)
- Page: https://reui.io/blocks/application/auth/auth-16
- Docs (Base UI): https://ui.shadcn.com/docs/components/base/field.md
- Docs (Radix UI): https://ui.shadcn.com/docs/components/radix/field.md
- MCP: `get_block("auth-16")`
- Built with: Button, Field, Input, Item, Separator
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

A work email Continue step under Google, GitHub and Single Sign-On buttons, with a customer logo wall footer

## Agent notes

- Replace the 5 wordmarks in `AUTH16_TRUST_BRANDS` and the 14,000+ product teams line hardcoded in `AuthFooter`
- Create a workspace in `AuthHeader` is a link button with no handler; send it to your workspace signup route
- `SignInForm` collects only the work email; route Continue from `handleSubmit` to your password, magic link or SSO step

## When not to use

- A bare emailed link page with copyright, Docs and Support links at the foot: use [Centered Magic Link](https://reui.io/blocks/application/auth/auth-15.md) (`get_block("auth-15")`)
- A sign-in for approved workspace emails held in a Card, with no SSO or logo wall: use [Invite-Only Sign-In](https://reui.io/blocks/application/auth/auth-19.md) (`get_block("auth-19")`)

## Install

```bash
npx shadcn@latest add @reui/auth-16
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
