---
title: Rating
description: A customizable star rating component that supports read-only display and interactive input modes.
component: true
base: radix
---

## When to use

- Read only star scores at 3 sizes, with partial stars for averages such as 3.5 or 4.6
- Star inputs that collect a whole star score in feedback and written review forms
- Review summaries with a count bar per star level, and 5 step emoji scales for quick feedback

## When not to use

- A full product page section of buyer quotes, avatars and a ratings overview: use the [Review blocks](https://reui.io/blocks/ecommerce/review.md)
- A required score that keyboard and screen reader users must be able to set: use [Radio Group](https://reui.io/components/radio-group.md) (`get_component("radio-group")`)
- A score picked in half or finer steps rather than whole stars: use [Slider](https://reui.io/components/slider.md) (`get_component("slider")`)

## Agent notes

- An `editable` `Rating` takes pointer clicks only: each star is a `div` with an `onClick` and no role, tab stop or key handler
- Clicks send whole numbers from 1 to `maxRating` to `onRatingChange`; a decimal `rating` draws a partial star but cannot be picked
- `starClassName` styles the `showValue` number, not the stars; recolor stars from `className` through the `rating-star-filled` slot

<ComponentPreview styleName="radix-nova" name="c-rating-1" />

## Installation

```bash
npx shadcn@latest add @reui/rating
```

## Usage

```tsx
import { Rating } from "@/components/reui/rating"
```

```tsx
<Rating rating={4.5} showValue editable />
```

## Examples

### Decimal

<ComponentPreview styleName="radix-nova" name="c-rating-2" />

### Show Value

<ComponentPreview styleName="radix-nova" name="c-rating-3" />

### Editable

<ComponentPreview styleName="radix-nova" name="c-rating-4" />

### Size

<ComponentPreview styleName="radix-nova" name="c-rating-5" />

## API Reference

### Rating

The main component for displaying and editing star ratings.

| Prop             | Type                        | Default | Description                                                                        |
| :--------------- | :-------------------------- | :------ | :--------------------------------------------------------------------------------- |
| `rating`         | `number`                    | -       | **Required**. The current rating value. Supports decimal values for partial stars. |
| `maxRating`      | `number`                    | `5`     | Total number of stars to display.                                                  |
| `size`           | `"sm" \| "default" \| "lg"` | `"md"`  | The size of the stars and spacing.                                                 |
| `showValue`      | `boolean`                   | `false` | Whether to show the numeric rating value next to the stars.                        |
| `editable`       | `boolean`                   | `false` | Whether the rating can be changed by clicking on stars.                            |
| `onRatingChange` | `(rating: number) => void`  | -       | Callback fired when a star is clicked (if `editable` is true).                     |
| `starClassName`  | `string`                    | -       | Additional CSS classes for the numeric value container.                            |
| `className`      | `string`                    | -       | Additional CSS classes for the root container.                                     |
