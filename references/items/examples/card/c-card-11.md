# Shadcn Stacked Depth

> Card with stacked depth effect

- Type: example, free and open source (MIT)
- Component: [Card](https://reui.io/components/card.md)
- Page: https://reui.io/components/card/c-card-11
- Docs (Base UI): https://ui.shadcn.com/docs/components/base/card.md
- Docs (Radix UI): https://ui.shadcn.com/docs/components/radix/card.md
- MCP: `get_example("c-card-11")`
- Registry item: https://reui.io/r/styles/base-nova/c-card-11.json
- Uses: Button, Card

## Best for

A stacked deck look from 2 blank layers peeking out below the bottom edge, behind a standard title, body and footer

## Agent notes

- The `size-fit` wrapper shrinks to the card and holds the 2 depth layers, so widen it too when the card should fill a grid cell
- The depth layers hardcode `rounded-lg`, so match their radius to your style when it rounds `Card` differently

## When not to use

- A single flat surface with no layers showing beneath its edge: use [Basic](https://reui.io/components/card/c-card-1.md) (`get_example("c-card-1")`)

## Install

```bash
npx shadcn@latest add @reui/c-card-11
```

## About Shadcn Card

### When to use

- Titled sections with body copy and footer actions, such as a help notice or a sign in form
- Image tiles with a photo above the copy or filling the tile under a dark text overlay
- Dashboard widgets such as a KPI with a trend, a usage meter or a deployment or integration status

### When not to use

- A finished grid of KPI tiles, feature links or profile records ready to drop in: use the [Card blocks](https://reui.io/blocks/application/card.md)
- A KPI panel with a range filter, a segmented meter or an activity feed beneath it: use the [Stats blocks](https://reui.io/blocks/application/stats.md)
- A preview that pops up over a link while the pointer rests on it: use [Hover Card](https://reui.io/components/hover-card.md) (`get_component("hover-card")`)

### Agent notes

- Each example caps `Card` with `max-w-xs`, `max-w-sm` or `max-w-md`; drop the cap when the card should fill a grid cell or column
- `size` sm on `Card` tightens padding and gaps in every style; none of these examples sets it, so try it before padding overrides

Every ReUI item has a twin like this one; the index is https://reui.io/llms.txt. Agents with the ReUI MCP (https://reui.io/docs/mcp) get the same guidance from the getters named above.
