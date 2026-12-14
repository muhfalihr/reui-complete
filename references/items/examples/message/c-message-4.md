# Shadcn Reply Actions

> Reply actions in the footer

- Type: example, free and open source (MIT)
- Component: [Message](https://reui.io/components/message.md)
- Page: https://reui.io/components/message/c-message-4
- Docs (Base UI): https://ui.shadcn.com/docs/components/base/message.md
- Docs (Radix UI): https://ui.shadcn.com/docs/components/radix/message.md
- MCP: `get_example("c-message-4")`
- Registry item: https://reui.io/r/styles/base-nova/c-message-4.json
- Uses: Bubble, Button, Message

## Best for

Regenerate cycling 2 stored drafts and clearing the vote, a Copy that flips to a check, and pressed thumb toggles

## Agent notes

- `DRAFTS` holds 2 canned answers and Regenerate only steps `draftIndex` through them; call your model there
- `vote` lives in local state and is never sent; post the rating from the thumb `onClick` handlers

## When not to use

- A reply that shows a thinking line and then types itself out: use [Streaming Reply](https://reui.io/components/message/c-message-7.md) (`get_example("c-message-7")`)

## Install

```bash
npx shadcn@latest add @reui/c-message-4
```

## About Shadcn Message

### When to use

- Chat, support and team threads laid out turn by turn, with avatars, sender names and read receipts
- Assistant replies carrying a copy, regenerate and rating toolbar, or a pending then streaming state
- Shared images and documents carried in a turn beside its text

### When not to use

- A text surface on its own, with no avatar slot, metadata row or side switching: use [Bubble](https://reui.io/components/bubble.md) (`get_component("bubble")`)
- A long thread that scrolls and must stay pinned to the newest turn: use [Message Scroller](https://reui.io/components/message-scroller.md) (`get_component("message-scroller")`)
- A complete assistant screen with a composer, a thread switcher and streaming controls: use the [AI Chat blocks](https://reui.io/blocks/ai-agents/ai-chat.md)

### Agent notes

- On an `align` end row only children of `MessageContent` that carry a `data-slot` move to the end; a plain element there keeps to the start
- `MessageHeader` and `MessageFooter` set no gap, so a header or footer built from several nodes needs its own gap class

Every ReUI item has a twin like this one; the index is https://reui.io/llms.txt. Agents with the ReUI MCP (https://reui.io/docs/mcp) get the same guidance from the getters named above.
