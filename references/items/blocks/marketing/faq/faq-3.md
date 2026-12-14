# Open Answers FAQ block

> Open no-accordion FAQ with always-visible two-column answer grid and two-CTA support row

Open FAQ section showing every answer at once, no accordion: a hairline-divided two-column question and answer grid that stacks on mobile, plus a support row with two CTAs. Uses shadcn Button, Item, ItemMedia. For help, support, pricing FAQ, docs.

- Type: Pro block
- Category: [FAQ](https://reui.io/blocks/marketing/faq.md)
- Page: https://reui.io/blocks/marketing/faq/faq-3
- MCP: `get_block("faq-3")`
- Built with: Button, Item
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

Every answer printed open in a hairline 2 column grid with nothing to expand, plus support desk and docs links

## Agent notes

- Replace `faqItems`; the grid fills row by row and `index` parity picks each cell's divider side, so the order reads across rows
- The Support Desk and Read Docs buttons are anchors with a hash `href`; point each at your own help desk and docs

## When not to use

- A long list of questions that should stay collapsed until opened: use [Single-Column FAQ](https://reui.io/blocks/marketing/faq/faq-4.md) (`get_block("faq-4")`)
- Questions that need a topic filter to narrow a long list: use [Category Tabs FAQ](https://reui.io/blocks/marketing/faq/faq-1.md) (`get_block("faq-1")`)

## Install

```bash
npx shadcn@latest add @reui/faq-3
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
