# Single-Column FAQ block

> Centered single-column FAQ with help eyebrow and borderless single-open accordion

Centered single-column FAQ: help-icon eyebrow over a shadcn Accordion of seven Q&A rows split by thin border dividers (no cards, single-open, first open), with a "Talk to the team" arrow link. For FAQ, help, support, pricing FAQ, onboarding pages.

- Type: Pro block
- Category: [FAQ](https://reui.io/blocks/marketing/faq.md)
- Page: https://reui.io/blocks/marketing/faq/faq-4
- Docs (Base UI): https://ui.shadcn.com/docs/components/base/accordion.md
- Docs (Radix UI): https://ui.shadcn.com/docs/components/radix/accordion.md
- MCP: `get_block("faq-4")`
- Built with: Accordion
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

A centered single column of bare divider rows, 1 answer open at a time, ending in a text link to the team

## Agent notes

- Replace the 7 questions in `faqItems`; the opened row is the `defaultValue` id on `Accordion`, so keep it matching an item id
- Talk to the team is a plain anchor with a hash `href`; point it at your support page or a mailto address

## When not to use

- A support prompt that stays pinned beside the questions while scrolling: use [Support Sidecard FAQ](https://reui.io/blocks/marketing/faq/faq-5.md) (`get_block("faq-5")`)
- Questions that sit in a stacked panel with a docs and support footer: use [Support Footer FAQ](https://reui.io/blocks/marketing/faq/faq-6.md) (`get_block("faq-6")`)

## Install

```bash
npx shadcn@latest add @reui/faq-4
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
