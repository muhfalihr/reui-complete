# Shadcn Scroll Area

> Open-source shadcn scroll area components for custom scroll regions, sidebar panes, and dense lists.

- Type: shadcn/ui component, free
- Page: https://reui.io/components/scroll-area
- Docs (Base UI): https://ui.shadcn.com/docs/components/base/scroll-area.md
- Docs (Radix UI): https://ui.shadcn.com/docs/components/radix/scroll-area.md
- MCP: `get_component("scroll-area")`, then `get_examples("scroll-area")`
- Examples: 5

## When to use

- Fixed height lists and photo columns that scroll inside their own box with a custom scrollbar
- Sideways strips of cards or photos kept to the width of their container
- Wide tables that pan on both axes without widening the page around them

## When not to use

- Section links that light up as the reader scrolls past each heading: use [Scrollspy](https://reui.io/components/scrollspy.md) (`get_component("scrollspy")`)
- A chat transcript that opens on the newest turn and follows streamed replies: use [Message Scroller](https://reui.io/components/message-scroller.md) (`get_component("message-scroller")`)
- Shoppers weighing rival products on price, star rating and specs: use the [Comparison blocks](https://reui.io/blocks/ecommerce/comparison.md)

## Agent notes

- Give the `ScrollArea` root a bounded height or width through `className`, or it grows with its content and never scrolls
- `ScrollArea` draws only the vertical `ScrollBar`; for sideways scrolling pass a `ScrollBar` with `orientation` horizontal as a child

## Examples

- [Basic](https://reui.io/components/scroll-area/c-scroll-area-1.md): Basic scroll area. Best for a narrow column of 30 version tags under a Releases heading, split by divider lines, that only scrolls up and down.
- [Horizontal](https://reui.io/components/scroll-area/c-scroll-area-2.md): Scroll area with horizontal scrollbar. Best for one row of 10 photo cards that pans sideways under a horizontal bar, in a box only as tall as the row.
- [Both Scrollbars](https://reui.io/components/scroll-area/c-scroll-area-3.md): Scroll area with both scrollbars. Best for an 8 plan pricing table with a price column and 6 feature columns that pans both across and down.
- [Fade Edges](https://reui.io/components/scroll-area/c-scroll-area-4.md): Scroll area with fade effect. Best for edges that fade only while content is hidden past them, over a photo column with a tinted round thumb.
- [Scrollbar Gutter](https://reui.io/components/scroll-area/c-scroll-area-5.md): Scroll area with scrollbar gutter. Best for full width photo cards that gain side padding once the column overflows, keeping the bar clear of the images.

Every ReUI item has a twin like this one; the index is https://reui.io/llms.txt. Agents with the ReUI MCP (https://reui.io/docs/mcp) get the same guidance from the getters named above.
