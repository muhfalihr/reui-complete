---
title: Sortable
description: A drag-and-drop sortable component designed for seamless item reordering with vertical, grid, and nested layouts.
component: true
base: base
---

## When to use

- Ranked lists such as a play queue, notification channels or release tasks, put in order by a grip
- Tile grids such as a media library, where cards change places across rows and columns
- Grouped options and menus reordered in place, such as product variants or sidebar menu entries

## When not to use

- Cards that move between several status columns on one board: use [Kanban](https://reui.io/components/kanban.md) (`get_component("kanban")`)
- Ranked table rows that keep several columns of values lined up: use the [Drag & Drop blocks](https://reui.io/blocks/data-grid/drag-drop.md)
- A whole page layout of sidebar, top bar and content area around the list: use the [App Shell blocks](https://reui.io/blocks/application/app-shell.md)

## Agent notes

- Drag listeners sit on `SortableItemHandle` only, so a `SortableItem` rendered without one cannot be dragged
- Passing `onMove` skips the built-in reorder, so neither `onValueChange` nor `onValueCommit` fires on drop
- The drag preview clones the child of `Sortable` whose `value` matches the dragged item, so a wrapper around `SortableItem` needs that `value` too

## Third-party libraries

- dnd kit v6: [API reference](https://dndkit.com/legacy/api-documentation/context-provider/dnd-context/), [docs](https://dndkit.com/legacy/introduction/getting-started/) (these are the Legacy docs; dndkit.com's default docs cover the newer @dnd-kit/react, a different API)
- Base UI v1: [API reference](https://base-ui.com/react/components), [docs](https://base-ui.com/react/overview/quick-start), [llms.txt](https://base-ui.com/llms.txt)

<ComponentPreview
  styleName="base-nova"
  name="c-sortable-1"
  className="**:[.preview]:h-auto **:[.preview]:min-h-[500px]"
  align="start"
/>

## Installation

```bash
npx shadcn@latest add @reui/sortable
```

## Usage

```tsx
import {
  Sortable,
  SortableItem,
  SortableItemHandle,
} from "@/components/reui/sortable"
```

```tsx
<Sortable
  value={items}
  onValueChange={setItems}
  getItemValue={(item) => item.id}
>
  {items.map((item) => (
    <SortableItem key={item.id} value={item.id}>
      <SortableItemHandle>
        <GripVertical />
      </SortableItemHandle>
      {item.content}
    </SortableItem>
  ))}
</Sortable>
```

## Examples

### Grid

<ComponentPreview
  styleName="base-nova"
  name="c-sortable-2"
  className="**:[.preview]:h-auto"
  align="start"
/>

### Nested

<ComponentPreview
  styleName="base-nova"
  name="c-sortable-3"
  className="**:[.preview]:h-auto"
  align="start"
/>

### Persist to a backend

<ComponentPreview
  styleName="base-nova"
  name="c-sortable-8"
  className="**:[.preview]:h-auto"
  align="start"
/>

## Persisting order

Sortable commits once, on drop, so `onValueChange` alone is already enough to
persist the whole array. When you want index-based mutations and a one-line
rollback, use `onValueCommit`: it fires with the reordered array and a
`previousValue` snapshot.

```tsx
const reorder = api.list.reorder.useMutation()

<Sortable
  value={items}
  onValueChange={setItems}
  getItemValue={(item) => item.id}
  onValueCommit={(next, meta) => {
    reorder.mutate(
      { id: next[meta.overIndex].id, toIndex: meta.overIndex },
      {
        onError: () => {
          setItems(meta.previousValue) // roll back
          toast.error("Could not save the new order. Restored.")
        },
      },
    )
  }}
>
  {/* ... */}
</Sortable>
```

## API Reference

### Sortable

The root component that manages the sortable state and drag-and-drop context.

| Prop            | Type                                                                               | Default      | Description                                                                                                                                                                           |
| :-------------- | :--------------------------------------------------------------------------------- | :----------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `value`         | `T[]`                                                                              | -            | **Required**. The array of items to sort.                                                                                                                                             |
| `onValueChange` | `(value: T[]) => void`                                                             | -            | **Required**. Fired once, on drop, with the reordered array. This alone is enough to persist the whole array.                                                                         |
| `getItemValue`  | `(item: T) => string`                                                              | -            | **Required**. Function to extract a unique ID from an item.                                                                                                                           |
| `onValueCommit` | `(value: T[], meta: SortableCommitMeta<T>) => void`                                | -            | Fired on drop with the reordered array and a `previousValue` snapshot. Convenient for index-based backend mutations and one-line rollback. See [Persisting order](#persisting-order). |
| `onMove`        | `(event: { event: DragEndEvent; activeIndex: number; overIndex: number }) => void` | -            | Opt-in. When set, replaces the default `onValueChange` reorder so you apply the move yourself.                                                                                        |
| `strategy`      | `"horizontal" \| "vertical" \| "grid"`                                             | `"vertical"` | The sorting strategy and layout of the list.                                                                                                                                          |
| `onDragStart`   | `(event: DragStartEvent) => void`                                                  | -            | Raw dnd-kit passthrough, fired when a drag starts.                                                                                                                                    |
| `onDragEnd`     | `(event: DragEndEvent) => void`                                                    | -            | Raw dnd-kit passthrough, fired before the reorder is applied (so `onValueChange` is the persistence seam, not this).                                                                  |
| `onDragCancel`  | `(event: DragCancelEvent) => void`                                                 | -            | Raw dnd-kit passthrough, fired when a drag is cancelled.                                                                                                                              |
| `accessibility` | `DndContextProps["accessibility"]`                                                 | -            | dnd-kit accessibility options (announcements and screen reader instructions).                                                                                                         |
| `modifiers`     | `Modifiers`                                                                        | -            | dnd-kit modifiers applied to the drag.                                                                                                                                                |
| `className`     | `string`                                                                           | -            | Additional CSS classes for the container.                                                                                                                                             |

`SortableCommitMeta<T>` is `{ event: DragEndEvent; activeIndex: number; overIndex: number; previousValue: T[] }`.

---

### SortableItem

An individual draggable item within the sortable list.

| Prop        | Type      | Default | Description                                       |
| :---------- | :-------- | :------ | :------------------------------------------------ |
| `value`     | `string`  | -       | **Required**. The unique identifier for the item. |
| `disabled`  | `boolean` | `false` | Whether the item is draggable.                    |
| `className` | `string`  | -       | Additional CSS classes for the item.              |

---

### SortableItemHandle

The drag handle for an individual sortable item.

| Prop        | Type     | Default | Description                            |
| :---------- | :------- | :------ | :------------------------------------- |
| `className` | `string` | -       | Additional CSS classes for the handle. |
