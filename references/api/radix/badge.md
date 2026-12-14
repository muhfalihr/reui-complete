---
title: Badge
description: Badges are used to highlight items, notify users, or display statuses.
component: true
base: radix
---

## When to use

- Status and severity labels in solid, light and outline tones for success, warning, info and errors
- Counts and short tags such as an unread number or a New marker, sized to the text around them
- Compact chips pairing a label with an icon, a dot, an avatar, a flag or a remove control, or acting as a link

## When not to use

- An action that saves, opens or submits a form when pressed: use [Button](https://reui.io/components/button.md) (`get_component("button")`)
- Helper text revealed when a control is hovered or focused: use [Tooltip](https://reui.io/components/tooltip.md) (`get_component("tooltip")`)
- A finished KPI or profile tile with a trend or status chip as one detail: use the [Card blocks](https://reui.io/blocks/application/card.md)

## Agent notes

- Import `Badge` from `@/components/reui/badge`; the shadcn `Badge` of the same name lacks `size`, `radius` and the success, info and warning variants
- The default `radius` follows the style, square in lyra and sera and a pill in maia, luma and rhea; `radius` full gives a pill in every style

## Third-party libraries

- Radix UI v1: [docs](https://www.radix-ui.com/primitives/docs/overview/getting-started)

<ComponentPreview styleName="radix-nova" name="c-badge-1" />

## Installation

```bash
npx shadcn@latest add @reui/badge
```

## Usage

```tsx
import { Badge } from "@/components/reui/badge"
```

```tsx
<Badge>Badge</Badge>
```

## Examples

### Secondary

<ComponentPreview styleName="radix-nova" name="c-badge-2" />

### Destructive

<ComponentPreview styleName="radix-nova" name="c-badge-3" />

### Success

<ComponentPreview styleName="radix-nova" name="c-badge-4" />

### Info

<ComponentPreview styleName="radix-nova" name="c-badge-5" />

### Warning

<ComponentPreview styleName="radix-nova" name="c-badge-6" />

### Outline

<ComponentPreview styleName="radix-nova" name="c-badge-7" />

### Primary Outline

<ComponentPreview styleName="radix-nova" name="c-badge-8" />

### Destructive Outline

<ComponentPreview styleName="radix-nova" name="c-badge-9" />

### Info Outline

<ComponentPreview styleName="radix-nova" name="c-badge-10" />

### Success Outline

<ComponentPreview styleName="radix-nova" name="c-badge-11" />

### Warning Outline

<ComponentPreview styleName="radix-nova" name="c-badge-12" />

### Primary Light

<ComponentPreview styleName="radix-nova" name="c-badge-13" />

### Destructive Light

<ComponentPreview styleName="radix-nova" name="c-badge-14" />

### Success Light

<ComponentPreview styleName="radix-nova" name="c-badge-15" />

### Info Light

<ComponentPreview styleName="radix-nova" name="c-badge-16" />

### Warning Light

<ComponentPreview styleName="radix-nova" name="c-badge-17" />

### Invert Light

<ComponentPreview styleName="radix-nova" name="c-badge-17" />

### Size

<ComponentPreview styleName="radix-nova" name="c-badge-18" />

### Full Radius

<ComponentPreview styleName="radix-nova" name="c-badge-19" />

### With Icon

<ComponentPreview styleName="radix-nova" name="c-badge-20" />

### With Icon Button

<ComponentPreview styleName="radix-nova" name="c-badge-21" />

### With Dot

<ComponentPreview styleName="radix-nova" name="c-badge-22" />

### With Link

<ComponentPreview styleName="radix-nova" name="c-badge-23" />

## API Reference

This component follows the same API design as the [Badge Component](https://ui.shadcn.com/docs/components/badge) from shadcn/ui.
The key difference is that it uses extended color tokens such as `--success`, `--info`, `--warning` and `--invert`
for badge variants instead of utility classes.

This approach enables consistent, reusable state variants across the project without relying on custom Tailwind color utilities.

```tsx
<Badge variant="success-light" size="sm">
  Success
</Badge>
```

```tsx
<Badge variant="outline" radius="full">
  Pill
</Badge>
```

### Props

| Prop                | Type                                                                                                                         |
| ------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `variant`           | `"default" \| "secondary" \| "destructive" \| "outline" \| "info" \| "success" \| "warning" \| "invert"`                     |
| `variant` (Outline) | `"primary-outline" \| "warning-outline" \| "success-outline" \| "info-outline" \| "destructive-outline" \| "invert-outline"` |
| `variant` (Light)   | `"primary-light" \| "warning-light" \| "success-light" \| "info-light" \| "destructive-light" \| "invert-light"`             |
| `size`              | `"default" \| "xs" \| "sm" \| "lg" \| "xl"`                                                                                  |
| `radius`            | `"default"` (active style radius) \| `"full"` (`rounded-full`)                                                               |
