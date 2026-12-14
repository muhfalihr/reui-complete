# Shadcn Scrollspy

> Open-source shadcn scrollspy components for docs navigation, active table of contents, and long-form sections.

- Type: ReUI component, free
- Page: https://reui.io/components/scrollspy
- Docs (Base UI): https://reui.io/docs/components/base/scrollspy.md
- Docs (Radix UI): https://reui.io/docs/components/radix/scrollspy.md
- MCP: `get_component("scrollspy")`, then `get_examples("scrollspy")`
- Examples: 2

## When to use

- A table of contents that marks which section of a long scrolling panel is in view
- Jump links that scroll their content to the chosen section and keep that link highlighted

## When not to use

- A bounded panel that only needs its own scrollbar, with no links following the content: use [Scroll Area](https://reui.io/components/scroll-area.md) (`get_component("scroll-area")`)
- A chat transcript that opens on the newest turn and follows replies as they stream: use [Message Scroller](https://reui.io/components/message-scroller.md) (`get_component("message-scroller")`)
- Account pages whose side links swap in one panel at a time, hiding the rest: use the [Profile blocks](https://reui.io/blocks/application/profile.md)

## Agent notes

- Without `targetRef` the spy tracks nothing and a click only marks its link without scrolling, so always pass one
- `targetRef` can sit on a wrapper around a `ScrollArea`: the spy finds its `scroll-area-viewport` slot and tracks and scrolls that
- `history` is on by default, so mount and every section change rewrite the URL hash with `replaceState`; pass false to leave it alone

## Examples

- [Vertical Nav](https://reui.io/components/scrollspy/c-scrollspy-1.md): Basic scrollspy. Best for a vertical rail of 5 section buttons in a 150px column to the left of a 500px tall panel.
- [Horizontal Nav](https://reui.io/components/scrollspy/c-scrollspy-2.md): Basic scroll area. Best for a horizontal row of 5 section buttons above a full width 400px tall panel.

Every ReUI item has a twin like this one; the index is https://reui.io/llms.txt. Agents with the ReUI MCP (https://reui.io/docs/mcp) get the same guidance from the getters named above.
