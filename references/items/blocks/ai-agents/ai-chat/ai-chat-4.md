# Quote Reply Sidebar block

> Floating right chat sidebar that pushes the page and replies to a quoted sentence

Reveal and hide a floating AI panel beside any page: select a sentence in an answer to reply to that line, a keyboard suggestion palette, a workspace Personalize toggle, thread switcher, model and mode picker, and a designed thinking indicator.

- Type: Pro block
- Category: [AI Chat](https://reui.io/blocks/ai-agents/ai-chat.md)
- Page: https://reui.io/blocks/ai-agents/ai-chat/ai-chat-4
- MCP: `get_block("ai-chat-4")`
- Built with: Attachment, Avatar, Badge, Bubble, Button, Card, Dropdown Menu, Empty, Field, Icon Stack, Input Group, Kbd, Marker, Message, Message Scroller, Popover, Sidebar, Skeleton, Tooltip
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

A floating right Sidebar that pushes the page, where selecting a reply sentence opens a quote pill and arrow keys walk a suggestion list

## Agent notes

- `PageBody` is `Skeleton` placeholder rows; put your page inside `SidebarInset` and keep `SidebarProvider` wrapping it and `ChatPanel`
- Replace `THREADS`, `SOURCES`, `SUGGESTIONS` and `REPLY_LIBRARY` in data.ts; Attach offers only the 2 `SOURCES` documents, not a file picker
- `send` hands `draftReply` the prompt and quote only, so `modelId` and `modeId` never shape the canned reply

## When not to use

- A task workspace where the assistant panel sits beside lists and color tags: use [To-Do AI Assistant](https://reui.io/blocks/application/app-shell/app-shell-18.md) (`get_block("app-shell-18")`)
- A docs support sidebar that ticks off each knowledge base article it reads: use [Docs Support Assistant](https://reui.io/blocks/ai-agents/ai-chat/ai-chat-12.md) (`get_block("ai-chat-12")`)

## Third-party libraries

- Sonner v2: [API reference](https://sonner.emilkowal.ski/toast), [docs](https://sonner.emilkowal.ski/getting-started)

## Install

```bash
npx shadcn@latest add @reui/ai-chat-4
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
