# Shadcn Number Input

> Slider synced with number input

- Type: example, free and open source (MIT)
- Component: [Slider](https://reui.io/components/slider.md)
- Page: https://reui.io/components/slider/c-slider-7
- Docs (Base UI): https://ui.shadcn.com/docs/components/base/slider.md
- Docs (Radix UI): https://ui.shadcn.com/docs/components/radix/slider.md
- MCP: `get_example("c-slider-7")`
- Registry item: https://reui.io/r/styles/base-nova/c-slider-7.json
- Uses: Input, Label, Slider

## Best for

An opacity percent kept in step between the track and a number box beside the label, either one driving the other

## Agent notes

- The 0 to 100 bounds sit in the `Input` `onChange` check, its `min` and `max`, and the `Slider` `max`; change them together
- A cleared number box reads as 0 through `Number`, so emptying the `Input` snaps the slider to 0

## When not to use

- An amount stepped with plus and minus buttons and no track at all: use [Number Field](https://reui.io/components/number-field.md) (`get_component("number-field")`)

## Install

```bash
npx shadcn@latest add @reui/c-slider-7
```

## About Shadcn Slider

### When to use

- Settings tuned by dragging along a bounded scale, such as volume, opacity or color temperature
- Ranges picked with 2 or more thumbs on a single track, laid out horizontally or vertically
- Durations, storage sizes and scores read off tick marks, scale labels, a value bubble or an emoji

### When not to use

- A complete shop facet panel with brands, colors, sizes and a price range: use the [Filter Sidebar blocks](https://reui.io/blocks/ecommerce/filter-sidebar.md)
- A value typed straight into a box, such as an exact price, with no scale to drag: use [Input](https://reui.io/components/input.md) (`get_component("input")`)
- A read only bar that reports how far a task or upload has got: use [Progress](https://reui.io/components/progress.md) (`get_component("progress")`)

### Agent notes

- The base `Slider` draws a thumb per entry of an array `value` or `defaultValue`; a plain number gets 2 stacked thumbs and 2 tab stops
- `htmlFor` on a `Label` reaches only the root div of the base `Slider`, not its thumb input; name the slider with aria-labelledby instead
- Base `onValueChange` is typed as a number or a read only array, so narrow it with `Array.isArray`; the radix twin passes a number array

Every ReUI item has a twin like this one; the index is https://reui.io/llms.txt. Agents with the ReUI MCP (https://reui.io/docs/mcp) get the same guidance from the getters named above.
