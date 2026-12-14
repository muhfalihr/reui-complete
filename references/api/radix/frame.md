---
title: Frame
description: Displays related content in a structured frame.
component: true
base: radix
---

## When to use

- Dashboard, settings and status sections with a title bar, card panels and a footer line
- Lists of services, records or log entries joined into one stacked column of bordered panels
- A titled shell around other parts, such as a collapsible run step that opens to its instructions

## When not to use

- Several sections that each expand and collapse, one or many open at a time: use [Accordion](https://reui.io/components/accordion.md) (`get_component("accordion")`)
- Ready made KPI tiles, profile summaries or promo offers laid out across a page: use the [Card blocks](https://reui.io/blocks/application/card.md)
- A storefront page of items with photos, prices, swatches and wishlist toggles: use the [Product Grid blocks](https://reui.io/blocks/ecommerce/product-grid.md)

## Agent notes

- `dense` strips the padding and gap of `Frame` itself and pulls each `FramePanel` onto the outer border; the panels keep their own padding
- `stacked` joins only `FramePanel` elements that are adjacent direct children of `Frame`; a wrapper around one leaves both fully rounded and bordered
- `FramePanel` grows into any spare height of `Frame`; pass `fit` when a panel should keep the height of its own content

<ComponentPreview
  styleName="radix-nova"
  name="c-frame-1"
  description="A frame with a header, content, and footer"
/>

## Installation

```bash
npx shadcn@latest add @reui/frame
```

## Usage

```tsx
import {
  Frame,
  FrameDescription,
  FrameFooter,
  FrameHeader,
  FramePanel,
  FrameTitle,
} from "@/components/reui/frame"
```

```tsx
<Frame>
  <FramePanel>
    <FrameHeader>
      <FrameTitle>Frame Title</FrameTitle>
      <FrameDescription>Frame Description</FrameDescription>
    </FrameHeader>
    <div className="p-5">Frame Content</div>
    <FrameFooter>Frame Footer</FrameFooter>
  </FramePanel>
</Frame>
```

### Customizing Radius

You can customize the border radius of the frame and its panels using the `--frame-radius` CSS variable.

```tsx
<Frame className="[--frame-radius:var(--radius-lg)]">
  <FramePanel>...</FramePanel>
</Frame>
```

## Examples

### With Separated Panels

<ComponentPreview styleName="radix-nova" name="c-frame-2" />

### With Stacked Panels

<ComponentPreview styleName="radix-nova" name="c-frame-3" />

### With Dense Panels

<ComponentPreview styleName="radix-nova" name="c-frame-4" />

### Without Outer Border

<ComponentPreview styleName="radix-nova" name="c-frame-6" />

### Custom Spacing

<ComponentPreview
  styleName="radix-nova"
  name="c-frame-7"
  className="**:[.preview]:h-auto"
/>

### Custom Radius

<ComponentPreview
  styleName="radix-nova"
  name="c-frame-8"
  className="**:[.preview]:h-auto"
/>

## API Reference

### Frame

The root container for one or more frame panels.

| Prop        | Type                        | Default     | Description                                                                               |
| :---------- | :-------------------------- | :---------- | :---------------------------------------------------------------------------------------- |
| `variant`   | `"default" \| "ghost"`      | `"default"` | The visual style of the frame container.                                                  |
| `spacing`   | `"sm" \| "default" \| "lg"` | `"default"` | The internal padding of the frame and margin between panels.                              |
| `stacked`   | `boolean`                   | `false`     | If true, removes margins between panels and connects them vertically with shared borders. |
| `dense`     | `boolean`                   | `false`     | If true, removes padding on the panel.                                                    |
| `className` | `string`                    | -           | Additional CSS classes for the container.                                                 |

---

### CSS Variables

| Variable               | Default                                             | Description                                                                                                     |
| :--------------------- | :-------------------------------------------------- | :-------------------------------------------------------------------------------------------------------------- |
| `--frame-radius`       | `var(--radius-xl)`                                  | The outer border radius of the frame. Panels derive their radius from it, so this is the single knob to adjust. |
| `--frame-panel-radius` | `calc(var(--frame-radius) - var(--frame-px) - 1px)` | The inner panel radius, reduced from `--frame-radius` so panel corners nest concentrically inside the frame.     |

---

### FramePanel

A card-like container within the frame that holds header, content, and footer.

| Prop        | Type     | Default | Description                           |
| :---------- | :------- | :------ | :------------------------------------ |
| `className` | `string` | -       | Additional CSS classes for the panel. |

---

### FrameHeader

A container for the title and description, with default padding.

| Prop        | Type     | Default | Description                            |
| :---------- | :------- | :------ | :------------------------------------- |
| `className` | `string` | -       | Additional CSS classes for the header. |

---

### FrameTitle

Heading for the frame panel.

| Prop        | Type     | Default | Description                           |
| :---------- | :------- | :------ | :------------------------------------ |
| `className` | `string` | -       | Additional CSS classes for the title. |

---

### FrameDescription

Supporting text for the frame panel.

| Prop        | Type     | Default | Description                                 |
| :---------- | :------- | :------ | :------------------------------------------ |
| `className` | `string` | -       | Additional CSS classes for the description. |

---

### FrameFooter

A container for actions or additional information at the bottom of the panel.

| Prop        | Type     | Default | Description                            |
| :---------- | :------- | :------ | :------------------------------------- |
| `className` | `string` | -       | Additional CSS classes for the footer. |
