---
title: Icon Stack
description: Shadcn Icon Stack for isometric icons, layered icon illustrations, and empty-state visuals.
component: true
base: radix
---

## When to use

- Artwork for first run and no data screens, set in the media slot above the message
- Compact media for list rows, such as a package entry in an outlined row
- Decorative marks with more depth than a flat glyph, tinted by a theme color or topped with a badge

## When not to use

- A flat square surface that keeps one glyph the same size across rows and toolbars: use [Icon Tile](https://reui.io/components/icon-tile.md) (`get_component("icon-tile")`)
- A no data message that needs a title, description and actions laid out together: use [Empty](https://reui.io/components/empty.md) (`get_component("empty")`)
- A ready made first run or zero results page, with copy, art and buttons in place: use the [Empty State blocks](https://reui.io/blocks/application/empty-state.md)

## Agent notes

- A text color class on `IconStack` reaches only the layer outlines and shadow; `icon-stack-content` gives the child `text-muted-foreground`
- Keep `IconStack` near its 72 wide by 81 tall `viewBox` ratio when resizing; the child is placed by percent of the box, not of the drawing
- The child sits in `icon-stack-content`, which is skewed and `pointer-events-none`, so a button or link placed there gets no clicks

<ComponentPreview styleName="radix-nova" name="c-icon-stack-1" />

## Installation

```bash
npx shadcn@latest add @reui/icon-stack
```

## Usage

```tsx
import { InboxIcon } from "lucide-react"

import { IconStack } from "@/components/reui/icon-stack"
```

```tsx
<IconStack aria-hidden="true">
  <InboxIcon className="size-4" />
</IconStack>
```

`IconStack` is a shadcn-compatible ReUI primitive for building layered
isometric icons and compact isometric illustrations. Use it for empty states,
onboarding steps, feature cards, dashboard status panels, and small UI moments
that need more depth than a flat icon.

The main preview above shows the basic shadcn icon stack pattern: a layered SVG
stack with one centered icon. Style the inner icon or custom content directly
with its own `className`; the stack only provides the isometric artwork and
overlay position. Keep meaningful labels in surrounding copy and mark purely
decorative stacks with `aria-hidden="true"`.

## Examples

### Sizes

<ComponentPreview styleName="radix-nova" name="c-icon-stack-2" />

### Colors

<ComponentPreview styleName="radix-nova" name="c-icon-stack-3" />

### Icon Badge

<ComponentPreview styleName="radix-nova" name="c-icon-stack-4" />

### Empty State Illustration

<ComponentPreview
  styleName="radix-nova"
  name="c-icon-stack-5"
  className="**:[.preview]:h-auto"
/>

### Item Media

<ComponentPreview styleName="radix-nova" name="c-icon-stack-6" />

## API Reference

### IconStack

| Prop        | Type              | Default | Description                                           |
| :---------- | :---------------- | :------ | :---------------------------------------------------- |
| `className` | `string`          | -       | Controls the outer wrapper size, color, and layout.   |
| `children`  | `React.ReactNode` | -       | Renders optional decorative content inside the stack. |

All native `div` props are supported.
