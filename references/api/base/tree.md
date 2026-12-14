---
title: Tree
description: A customizable tree component for React.
component: true
base: base
links:
  api: https://headless-tree.lukasbach.com/
---

## When to use

- Folder and file explorers for a code project, a workspace or a document store
- Record hierarchies such as CRM accounts and contacts, or an org chart of who reports to whom
- Role permission editors grouped by area, where each action is ticked on or off

## When not to use

- A whole drive page with a folder rail beside a listing of the open folder: use the [Files blocks](https://reui.io/blocks/solutions/files.md)
- Folder rows with size and item count columns that move into other folders by pointer: use the [Drag & Drop blocks](https://reui.io/blocks/data-grid/drag-drop.md)
- A pick of one value from a nested list, made inside a popup: use [Cascader](https://reui.io/components/cascader.md) (`get_component("cascader")`)

## Agent notes

- `syncDataLoaderFeature` throws when `getItem` returns nothing or a promise, so children fetched from a server need the async data loader feature
- The `rootItemId` record is never drawn, so its children form the top level and its own name stays hidden
- After adding, moving or removing records behind `dataLoader`, call rebuildTree on `tree`, or the rows keep the old structure

## Third-party libraries

- Headless Tree v1: [API reference](https://headless-tree.lukasbach.com/api/core/), [docs](https://headless-tree.lukasbach.com/getstarted/)
- Base UI v1: [API reference](https://base-ui.com/react/components), [docs](https://base-ui.com/react/overview/quick-start), [llms.txt](https://base-ui.com/llms.txt)

<ComponentPreview
  styleName="base-nova"
  name="c-tree-1"
  className="**:[.preview]:h-auto **:[.preview]:min-h-[480px]"
/>

## Installation

```bash
npx shadcn@latest add @reui/tree
```

## Usage

```tsx
import { Tree, TreeItem, TreeItemLabel } from "@/components/reui/tree"
```

```tsx
<Tree tree={tree}>
  {tree.getItems().map((item) => (
    <TreeItem key={item.getId()} item={item}>
      <TreeItemLabel />
    </TreeItem>
  ))}
</Tree>
```

## Examples

### With line

<ComponentPreview
  styleName="base-nova"
  name="c-tree-2"
  className="**:[.preview]:h-auto"
/>

### With Icon

<ComponentPreview
  styleName="base-nova"
  name="c-tree-3"
  className="**:[.preview]:h-auto"
/>

### With Plus and Minus Icons

<ComponentPreview
  styleName="base-nova"
  name="c-tree-4"
  className="**:[.preview]:h-auto"
/>

## API Reference

### Tree

The root component that provides context for the tree structure.

| Prop             | Type                        | Default     | Description                                                 |
| :--------------- | :-------------------------- | :---------- | :---------------------------------------------------------- |
| `tree`           | `any`                       | -           | **Required**. The tree instance from `@headless-tree/core`. |
| `indent`         | `number`                    | `20`        | Pixel value for each level of indentation.                  |
| `toggleIconType` | `"chevron" \| "plus-minus"` | `"chevron"` | The type of icon used for expanding/collapsing folders.     |
| `className`      | `string`                    | -           | Additional CSS classes for the tree container.              |

---

### TreeItem

A component representing a single item (node) in the tree.

| Prop        | Type              | Default | Description                                                        |
| :---------- | :---------------- | :------ | :----------------------------------------------------------------- |
| `item`      | `ItemInstance<T>` | -       | **Required**. The instance of the current tree item.               |
| `indent`    | `number`          | -       | Custom indentation for this specific item (overrides Tree indent). |
| `className` | `string`          | -       | Additional CSS classes for the item container.                     |

---

### TreeItemLabel

The component that displays the label and toggle icon for a tree item.

| Prop        | Type              | Default | Description                                            |
| :---------- | :---------------- | :------ | :----------------------------------------------------- |
| `item`      | `ItemInstance<T>` | -       | Optional item instance (uses context if not provided). |
| `className` | `string`          | -       | Additional CSS classes for the label.                  |

---

### TreeDragLine

The visual indicator shown during drag-and-drop operations.

| Prop        | Type     | Default | Description                               |
| :---------- | :------- | :------ | :---------------------------------------- |
| `className` | `string` | -       | Additional CSS classes for the drag line. |
