# Project Inquiry block

> Two-column contact Card pairing a tinted contact-details panel with a short project inquiry form

Framed Card with a tinted left details panel (email, response time, studio location) beside a right project form. shadcn Card, Field, Input, Textarea, Button. For contact us, get in touch, start a project, sales inquiry, lead capture.

- Type: Pro block
- Category: [Contact](https://reui.io/blocks/marketing/contact.md)
- Page: https://reui.io/blocks/marketing/contact/contact-5
- MCP: `get_block("contact-5")`
- Built with: Button, Card, Field, Input, Textarea
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

A short inquiry with a reply time promise, a studio location, a docs link and a terms and privacy consent line

## Agent notes

- `CONTACT_METHODS` holds the demo email, the one business day reply promise and the San Francisco studio; replace all 3 rows
- A `CONTACT_METHODS` row becomes a link only when it sets `href`, and the Email row's `href` is a placeholder; set a mailto
- The Terms, Privacy Policy and Browse the documentation links in `ContactForm` use a placeholder href, and the form has no submit handler

## When not to use

- A quote request that needs project type, budget and timeline choices: use [Project Brief Form](https://reui.io/blocks/marketing/contact/contact-2.md) (`get_block("contact-2")`)
- A support page that sends visitors to live chat, email or a community with no form: use [Support Channels](https://reui.io/blocks/marketing/contact/contact-6.md) (`get_block("contact-6")`)

## Install

```bash
npx shadcn@latest add @reui/contact-5
```

## About Contact blocks

### When to use

- A contact us or support page that sends visitors to email, phone, live chat or a community
- A project, sales or support inquiry form set beside a panel with the team's email
- A find us section listing office addresses, timezones, business hours and directions links

### When not to use

- A person's details tile in a product, such as an applicant with copyable phone and email: use the [Card blocks](https://reui.io/blocks/application/card.md)
- Record entry or editing inside a product, such as an invoice, a member invite or a ticket: use the [Form blocks](https://reui.io/blocks/application/form.md)
- A closing banner that asks for a newsletter signup or a sales call, not a written message: use the [CTA blocks](https://reui.io/blocks/marketing/cta.md)

### Agent notes

- Every block centers itself in a `min-h-svh` wrapper with its own padding and max width; strip it when stacking the section in a landing page
- Every block hardcodes a ReUI demo inbox such as `hello@reui.io` or `studio@reui.example`; set your own address in its data or component file
- Every `Button` lacks a handler and a real target, and no block is a client component; wire the submit and link actions yourself

Every ReUI item has a twin like this one; the index is https://reui.io/llms.txt. Agents with the ReUI MCP (https://reui.io/docs/mcp) get the same guidance from the getters named above.
