# Founder Story Login block

> Split-screen login with social OAuth and testimonial sidebar over an animated grid background

Two-column sign-in page: email or username, password with show/hide toggle, Forgot password, and Google/Apple/GitHub OAuth, beside a customer testimonial and brand-logo panel on an animated grid. Uses Button, Input, InputGroup, Field, Separator.

- Type: Pro block
- Category: [Auth](https://reui.io/blocks/application/auth.md)
- Page: https://reui.io/blocks/application/auth/auth-6
- Docs (Base UI): https://ui.shadcn.com/docs/components/base/field.md
- Docs (Radix UI): https://ui.shadcn.com/docs/components/radix/field.md
- MCP: `get_block("auth-6")`
- Built with: Button, Field, Input, Input Group, Item, Separator
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

A password login beside a founder photo story with a Read more button and a 6 logo customer grid

## Agent notes

- Replace `AUTH6_FOUNDERS_STORY` and `AUTH6_TRUST_BRANDS` in data.tsx, plus the founder photo and `SlackWordmark` hardcoded in `Sidebar`
- Read more in `Sidebar` and Forgot password, Sign up, Terms of Service and Privacy Policy in `LoginForm` have no `onClick`
- `AnimatedGridPattern` loops its 28 fading squares with no reduced motion check; gate `AuthGridBackground` if motion matters

## When not to use

- A star rated quote with an avatar, in a panel on the left of the form: use [Social Proof Login](https://reui.io/blocks/application/auth/auth-18.md) (`get_block("auth-18")`)
- One tall photo beside the form, with no story copy or customer logos: use [Photo Split Login](https://reui.io/blocks/application/auth/auth-1.md) (`get_block("auth-1")`)

## Third-party libraries

- Motion v12: [API reference](https://motion.dev/docs/react-motion-component), [docs](https://motion.dev/docs/react) (the docs follow the latest Motion, with no React API break since v12)

## Install

```bash
npx shadcn@latest add @reui/auth-6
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
