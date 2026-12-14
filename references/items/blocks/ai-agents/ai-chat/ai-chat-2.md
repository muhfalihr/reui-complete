# Docked Assistant block

> Docked AI assistant chat panel beside a page with insert into draft

Sticky right side AI copilot beside a page: streaming thread, grouped Message bubbles, markdown code block, model picker, quick replies, and an Insert action that writes the reply into the document. Sheet on mobile.

- Type: Pro block
- Category: [AI Chat](https://reui.io/blocks/ai-agents/ai-chat.md)
- Page: https://reui.io/blocks/ai-agents/ai-chat/ai-chat-2
- MCP: `get_block("ai-chat-2")`
- Built with: Avatar, Badge, Bubble, Button, Code Block, Dropdown Menu, Empty, Field, Icon Stack, Icon Tile, Input Group, Kbd, Marker, Message, Message Scroller, Scroll Area, Sheet, Skeleton, Spinner, Tooltip
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

A release notes draft beside a collapsible assistant dock, where Insert writes the drafted section into the page and Undo takes it out

## Agent notes

- Replace `THREADS`, `CONTEXT_SOURCES`, `STARTERS` and `COLLABORATORS` in data.ts; Share copies the fixed `DOC_SHARE_URL`
- `handleToggleDraft` only sets `draft` state, so Insert and Undo never save; `ReleaseDoc` shows skeletons for every section but `DRAFT_SECTION_ID`
- Attached `CONTEXT_SOURCES` chips clear on send and never reach `onSend`, which receives only the typed text

## When not to use

- An assistant overlay with no document beside it to write a reply into: use [AI Model Chat](https://reui.io/blocks/application/sheet/sheet-4.md) (`get_block("sheet-4")`)
- An agent that runs a multi step plan with approvals inside its replies: use [Agentic Task Panel](https://reui.io/blocks/ai-agents/ai-chat/ai-chat-6.md) (`get_block("ai-chat-6")`)

## Third-party libraries

- Shiki v4: [API reference](https://shiki.style/guide/install), [docs](https://shiki.style/guide/), through ReUI Code Block

## Install

```bash
npx shadcn@latest add @reui/ai-chat-2
```

## About AI Chat blocks

### When to use

- A full page assistant chat, new chat welcome screen or 2 model comparison inside an AI product
- A copilot docked beside the page it works on, or opened from a launcher in the page corner
- Answers that show the work behind them: sources read, tool steps, plans to approve and run cost

### When not to use

- The product layout around the chat: a sidebar of threads, workspaces and account menus: use the [App Shell blocks](https://reui.io/blocks/application/app-shell.md)
- A plain overlay chat panel opened from a button, with suggestion chips and a composer: use the [Sheet blocks](https://reui.io/blocks/application/sheet.md)
- A highlighted snippet with a filename header and copy button, outside any conversation: use [Code Block](https://reui.io/components/code-block.md) (`get_component("code-block")`)

### Agent notes

- Each `AiChat` root sizes itself to the viewport with `h-svh`, or `min-h-svh` in ai-chat-5; give it your layout's height inside an app shell
- Every reply is canned content from the block's data file, played back on `setTimeout` and `setInterval` timers; stream your model's output there instead

Every ReUI item has a twin like this one; the index is https://reui.io/llms.txt. Agents with the ReUI MCP (https://reui.io/docs/mcp) get the same guidance from the getters named above.
