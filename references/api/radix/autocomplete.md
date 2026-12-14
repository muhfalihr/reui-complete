---
title: Autocomplete
description: An input that suggests options as you type.
component: true
base: radix
links:
  api: https://base-ui.com/react/components/autocomplete
---

## When to use

- Search and filter fields that suggest matching options while the user types
- People and record lookups, grouped by team or fetched from a server as the query changes
- Form fields whose typed or picked text is validated with the rest of the form on submit

## When not to use

- A selection that stores the chosen option rather than typed text, or several as chips: use [Combobox](https://reui.io/components/combobox.md) (`get_component("combobox")`)
- Options nested in levels that the user drills into one level at a time: use [Cascader](https://reui.io/components/cascader.md) (`get_component("cascader")`)
- A palette of app actions and keyboard shortcuts, often opened in a dialog: use [Command](https://reui.io/components/command.md) (`get_component("command")`)

## Agent notes

- `value` and `onValueChange` carry the input text as a string; picking an item only fills that text and stores no item object
- Both twins are built on `@base-ui/react`, so installing it in a radix project adds Base UI as a dependency
- A Server Component cannot create the function child of `AutocompleteList`, so the file that renders it needs a use client directive

## Third-party libraries

- Base UI v1: [API reference](https://base-ui.com/react/components), [docs](https://base-ui.com/react/overview/quick-start), [llms.txt](https://base-ui.com/llms.txt)

<ComponentPreview
  styleName="base-nova"
  name="c-autocomplete-1"
  className="[&_.preview>*]:w-full [&_.preview>*]:max-w-xs"
/>

## Installation

```bash
npx shadcn@latest add @reui/autocomplete
```

## Usage

```tsx
import {
  Autocomplete,
  AutocompleteContent,
  AutocompleteEmpty,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteList,
} from "@/components/reui/autocomplete"
```

```tsx
const items = [
  { value: "apple", label: "Apple" },
  { value: "banana", label: "Banana" },
  { value: "orange", label: "Orange" },
  { value: "grape", label: "Grape" },
]

<Autocomplete items={items}>
  <AutocompleteInput placeholder="Search..." />
  <AutocompleteContent>
    <AutocompleteEmpty>No results found.</AutocompleteEmpty>
    <AutocompleteList>
      {(item) => <AutocompleteItem key={item.value} value={item}>{item.label}</AutocompleteItem>}
    </AutocompleteList>
  </AutocompleteContent>
</Autocomplete>
```

## Examples

### Disabled

<ComponentPreview
  styleName="base-nova"
  name="c-autocomplete-2"
  className="[&_.preview>*]:w-full [&_.preview>*]:max-w-xs"
/>

### Auto Highlight

<ComponentPreview
  styleName="base-nova"
  name="c-autocomplete-3"
  className="[&_.preview>*]:w-full [&_.preview>*]:max-w-xs"
/>

### With Label

<ComponentPreview
  styleName="base-nova"
  name="c-autocomplete-4"
  className="[&_.preview>*]:w-full [&_.preview>*]:max-w-xs"
/>

### With Clear Button

<ComponentPreview
  styleName="base-nova"
  name="c-autocomplete-5"
  className="[&_.preview>*]:w-full [&_.preview>*]:max-w-xs"
/>

### With Trigger Button

<ComponentPreview
  styleName="base-nova"
  name="c-autocomplete-6"
  className="[&_.preview>*]:w-full [&_.preview>*]:max-w-xs"
/>

### With Trigger and Clear Buttons

<ComponentPreview
  styleName="base-nova"
  name="c-autocomplete-7"
  className="[&_.preview>*]:w-full [&_.preview>*]:max-w-xs"
/>

### With Groups

<ComponentPreview
  styleName="base-nova"
  name="c-autocomplete-8"
  className="[&_.preview>*]:w-full [&_.preview>*]:max-w-xs"
/>

### Async Search

<ComponentPreview
  styleName="base-nova"
  name="c-autocomplete-9"
  className="[&_.preview>*]:w-full [&_.preview>*]:max-w-xs"
/>

### Size

<ComponentPreview
  styleName="base-nova"
  name="c-autocomplete-10"
  className="[&_.preview>*]:w-full [&_.preview>*]:max-w-xs"
/>

### Form

<ComponentPreview
  styleName="base-nova"
  name="c-autocomplete-11"
  className="[&_.preview>*]:w-full [&_.preview>*]:max-w-xs"
/>
