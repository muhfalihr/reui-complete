---
title: Timeline
description: A visual representation of events in chronological order.
component: true
base: base
---

## When to use

- Project milestones, product roadmaps and release histories, stacked or laid out in a row
- Activity feeds and logs such as git events, deploy runs and team member actions
- Progress through ordered stages, such as order shipping or a build pipeline

## When not to use

- A ready made activity feed, approval tracker or changelog to drop into a page: use the [Timeline blocks](https://reui.io/blocks/application/timeline.md)
- A full page audit log of access events grouped by day, with filters and export: use the [Users blocks](https://reui.io/blocks/solutions/users.md)
- A multi step form or setup flow the user clicks through, one panel at a time: use [Stepper](https://reui.io/components/stepper.md) (`get_component("stepper")`)

## Agent notes

- `onValueChange` never fires, since no part changes the step on click or key; progress moves only when you pass a new `value`
- `defaultValue` is 1 when omitted, which sets `data-completed` on the `TimelineItem` with `step` 1; pass 0 when nothing is done yet
- Keep each `TimelineItem` a direct child of `Timeline`; wrapping one in an element hides its `TimelineSeparator` as if it were the last item

## Third-party libraries

- Base UI v1: [API reference](https://base-ui.com/react/components), [docs](https://base-ui.com/react/overview/quick-start), [llms.txt](https://base-ui.com/llms.txt)

<ComponentPreview
  styleName="base-nova"
  name="c-timeline-1"
  className="**:[.preview]:h-auto **:[.preview]:min-h-[330px]"
/>

## Examples

### With Left-Aligned Dates

<ComponentPreview
  styleName="base-nova"
  name="c-timeline-2"
  className="**:[.preview]:h-auto"
/>

### With Custom Indicators

<ComponentPreview
  styleName="base-nova"
  name="c-timeline-3"
  className="**:[.preview]:h-auto"
/>

### With Icons

<ComponentPreview
  styleName="base-nova"
  name="c-timeline-4"
  className="**:[.preview]:h-auto"
/>

### Alternating Layout

<ComponentPreview
  styleName="base-nova"
  name="c-timeline-5"
  className="**:[.preview]:h-auto"
/>

### Horizontal Orientation

<ComponentPreview
  styleName="base-nova"
  name="c-timeline-6"
  className="**:[.preview]:h-auto"
/>

### Horizontal with Top Indicators

<ComponentPreview
  styleName="base-nova"
  name="c-timeline-7"
  className="**:[.preview]:h-auto"
/>

### Customized Timeline

<ComponentPreview
  styleName="base-nova"
  name="c-timeline-8"
  className="**:[.preview]:h-auto"
/>

### Compact Roadmap

<ComponentPreview
  styleName="base-nova"
  name="c-timeline-9"
  className="**:[.preview]:h-auto"
/>

### Activity Feed

<ComponentPreview
  styleName="base-nova"
  name="c-timeline-10"
  className="**:[.preview]:h-auto"
/>

## Installation

```bash
npx shadcn@latest add @reui/timeline
```

## Usage

```tsx
import {
  Timeline,
  TimelineContent,
  TimelineDate,
  TimelineHeader,
  TimelineIndicator,
  TimelineItem,
  TimelineSeparator,
  TimelineTitle,
} from "@/components/reui/timeline"
```

```tsx
<Timeline>
  <TimelineItem step={1}>
    <TimelineHeader>
      <TimelineDate>March 2024</TimelineDate>
      <TimelineTitle>Project Initialized</TimelineTitle>
    </TimelineHeader>
    <TimelineIndicator />
    <TimelineSeparator />
    <TimelineContent>
      Successfully set up the project repository and initial architecture.
    </TimelineContent>
  </TimelineItem>
</Timeline>
```

## API Reference

### Timeline

The root component for the timeline.

| Prop            | Type                         | Default      | Description                                  |
| :-------------- | :--------------------------- | :----------- | :------------------------------------------- |
| `defaultValue`  | `number`                     | `1`          | The initial active step.                     |
| `value`         | `number`                     | -            | The current active step (controlled).        |
| `onValueChange` | `(value: number) => void`    | -            | Callback fired when the active step changes. |
| `orientation`   | `"horizontal" \| "vertical"` | `"vertical"` | The layout orientation of the timeline.      |

### TimelineItem

A single item in the timeline.

| Prop   | Type     | Default | Description                                  |
| :----- | :------- | :------ | :------------------------------------------- |
| `step` | `number` | -       | **Required**. The step number for this item. |

### TimelineDate

The date or time label for a timeline item.

| Prop        | Type     | Default | Description                                |
| :---------- | :------- | :------ | :----------------------------------------- |
| `className` | `string` | -       | Additional CSS classes for the date label. |

### TimelineTitle

The title for a timeline item.

| Prop        | Type     | Default | Description                           |
| :---------- | :------- | :------ | :------------------------------------ |
| `className` | `string` | -       | Additional CSS classes for the title. |

### TimelineIndicator

The visual indicator (usually a dot) for a timeline item.

| Prop        | Type     | Default | Description                               |
| :---------- | :------- | :------ | :---------------------------------------- |
| `className` | `string` | -       | Additional CSS classes for the indicator. |

### TimelineSeparator

The line connecting timeline indicators.

| Prop        | Type     | Default | Description                                    |
| :---------- | :------- | :------ | :--------------------------------------------- |
| `className` | `string` | -       | Additional CSS classes for the separator line. |

### TimelineHeader

A container for the date and title.

| Prop        | Type     | Default | Description                                      |
| :---------- | :------- | :------ | :----------------------------------------------- |
| `className` | `string` | -       | Additional CSS classes for the header container. |

### TimelineContent

The main descriptive content for a timeline item.

| Prop        | Type     | Default | Description                                       |
| :---------- | :------- | :------ | :------------------------------------------------ |
| `className` | `string` | -       | Additional CSS classes for the content container. |
