# Shadcn Field With Label

> Select component within a Field with label and description

- Type: example, free and open source (MIT)
- Component: [Select](https://reui.io/components/select.md)
- Page: https://reui.io/components/select/c-select-8
- Docs (Base UI): https://ui.shadcn.com/docs/components/base/select.md
- Docs (Radix UI): https://ui.shadcn.com/docs/components/radix/select.md
- MCP: `get_example("c-select-8")`
- Registry item: https://reui.io/r/styles/base-nova/c-select-8.json
- Uses: Field, Select

## Best for

A Favorite Fruit label tied to the trigger by id, with a one sentence hint under the control

## Agent notes

- `htmlFor` on `FieldLabel` matches the trigger `id`; keep the pair unique when this field appears more than once on a page
- `FieldDescription` is a plain paragraph the trigger never references; give it an id and point aria-describedby at it

## When not to use

- A required choice that shows an error message under the control: use [Invalid](https://reui.io/components/select/c-select-9.md) (`get_example("c-select-9")`)

## Install

```bash
npx shadcn@latest add @reui/c-select-8
```

## About Shadcn Select

### When to use

- Form fields that pick one value from a short fixed list, such as a fruit, timezone, country or size
- Pickers whose options carry a status dot, badge, avatar, flag, icon or one line description
- Toolbar filters and property pickers, such as status, priority, access level or assignee

### When not to use

- A long list the user wants to search by typing part of a name: use [Combobox](https://reui.io/components/combobox.md) (`get_component("combobox")`)
- A plain form field that should open the phone or browser's own picker: use [Native Select](https://reui.io/components/native-select.md) (`get_component("native-select")`)
- Options nested in levels, such as a category and then its subcategories: use [Cascader](https://reui.io/components/cascader.md) (`get_component("cascader")`)

### Agent notes

- Pass `alignItemWithTrigger` false on the base twin or `position` popper on radix to open the list below the trigger, not over it
- With no children, base `SelectValue` prints a string value raw unless `Select` gets `items`; radix `SelectValue` mirrors the chosen `SelectItem`
- Base `SelectItem` can take a whole object as `value`, matched to `defaultValue` by reference; radix values must be non-empty strings

Every ReUI item has a twin like this one; the index is https://reui.io/llms.txt. Agents with the ReUI MCP (https://reui.io/docs/mcp) get the same guidance from the getters named above.
