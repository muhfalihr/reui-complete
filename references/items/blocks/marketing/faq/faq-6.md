# Support Footer FAQ block

> Single-column FAQ accordion with built-in contact-support footer inside one stacked ReUI Frame tray

One-column Q and A: a single-open Accordion above a muted footer with Read The Docs and Contact Support buttons, boxed in stacked ReUI Frame. Built on shadcn Accordion, Item, Button. For FAQ, help, support, and pricing-questions pages.

- Type: Pro block
- Category: [FAQ](https://reui.io/blocks/marketing/faq.md)
- Page: https://reui.io/blocks/marketing/faq/faq-6
- Docs (Base UI): https://ui.shadcn.com/docs/components/base/accordion.md
- Docs (Radix UI): https://ui.shadcn.com/docs/components/radix/accordion.md
- MCP: `get_block("faq-6")`
- Built with: Accordion, Button, Frame, Item
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

A stacked Frame that holds the questions in 1 panel and a muted docs and support footer in the next

## Agent notes

- `FAQ_ITEMS` feeds the first `FramePanel`; set `defaultValue` to one of its ids to choose the row that opens first
- The Read The Docs and Contact Support buttons are anchors with a hash `href`; point them at your docs and help desk

## When not to use

- Support options offered as a choice of channels, not one prompt: use [Support Channels](https://reui.io/blocks/marketing/contact/contact-6.md) (`get_block("contact-6")`)
- A support prompt in a sticky side card next to the questions: use [Support Sidecard FAQ](https://reui.io/blocks/marketing/faq/faq-5.md) (`get_block("faq-5")`)

## Install

```bash
npx shadcn@latest add @reui/faq-6
```

## About FAQ blocks

### When to use

- A questions and answers section on a landing, pricing or product page, collapsed or laid open
- Objections a buyer raises before signing up, answered in place with a route to support for the rest
- A help center page of common questions, with or without topic tabs that filter them

### When not to use

- A few collapsible rows inside a settings panel, filter sidebar or form: use [Accordion](https://reui.io/components/accordion.md) (`get_component("accordion")`)
- A page built around a message form, office addresses or support channels: use the [Contact blocks](https://reui.io/blocks/marketing/contact.md)
- A help panel where visitors type their own question and an assistant replies: use the [AI Chat blocks](https://reui.io/blocks/ai-agents/ai-chat.md)

### Agent notes

- Every block renders a prop-less `Faq` whose questions pitch ReUI blocks; replace them in `faqCategories`, `FAQ_COLUMNS`, `faqItems` or `FAQ_ITEMS`
- Every support link and button points at a hash `href`; aim each one at your help desk, docs, booking page or a mailto address
- Each page.tsx centers `Faq` in a `min-h-svh` wrapper; drop it when the section sits inside your landing page

Every ReUI item has a twin like this one; the index is https://reui.io/llms.txt. Agents with the ReUI MCP (https://reui.io/docs/mcp) get the same guidance from the getters named above.
