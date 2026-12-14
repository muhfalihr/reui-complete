# Framed Password Login block

> Framed password sign-in card with email or username, social provider row, and footer nav

Login on a noise-textured background: ReUI Frame card with email-or-username and password fields, show/hide toggle, full-width submit, plus a Google/Apple/GitHub row and footer nav. shadcn Field, Input, InputGroup, Button. Sign in / log in page.

- Type: Pro block
- Category: [Auth](https://reui.io/blocks/application/auth.md)
- Page: https://reui.io/blocks/application/auth/auth-4
- Docs (Base UI): https://ui.shadcn.com/docs/components/base/field.md
- Docs (Radix UI): https://ui.shadcn.com/docs/components/radix/field.md
- MCP: `get_block("auth-4")`
- Built with: Button, Field, Frame, Input, Input Group, Item, Separator
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

A centered password card on grain noise with a 3 provider row and Privacy, Terms and Status footer links

## Agent notes

- `AUTH4_FOOTER_LINKS` point Privacy, Terms and Status at #; set your own legal and status page URLs
- Forgot password and Sign up in `Auth` are link buttons with no `onClick`; wire them to your reset and signup routes
- `StripedPattern` in striped-pattern.tsx is never rendered; delete the file or place it behind the card

## When not to use

- A plain centered card on a flat page, with no footer links or texture: use [Centered Password Login](https://reui.io/blocks/application/auth/auth-20.md) (`get_block("auth-20")`)
- An always dark card with dashed edges and a customer logo grid inside: use [Magic Link Card](https://reui.io/blocks/application/auth/auth-7.md) (`get_block("auth-7")`)

## Install

```bash
npx shadcn@latest add @reui/auth-4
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
