# Shadcn Invalid

> Invalid native select.

- Type: example, free and open source (MIT)
- Component: [Native Select](https://reui.io/components/native-select.md)
- Page: https://reui.io/components/native-select/c-native-select-6
- Docs (Base UI): https://ui.shadcn.com/docs/components/base/native-select.md
- Docs (Radix UI): https://ui.shadcn.com/docs/components/radix/native-select.md
- MCP: `get_example("c-native-select-6")`
- Registry item: https://reui.io/r/styles/base-nova/c-native-select-6.json
- Uses: Native Select

## Best for

An error state from aria-invalid alone, turning the border red with no message printed under it

## Agent notes

- `aria-invalid` is fixed to true here; set it from your validation result so the red border clears once the choice is valid

## When not to use

- An invalid choice that also needs a label and an error message under it: use [Field](https://reui.io/components/field.md) (`get_component("field")`)

## Install

```bash
npx shadcn@latest add @reui/c-native-select-6
```

## About Shadcn Native Select

### When to use

- Form fields that pick one value from a short fixed list through the browser's own picker
- Option lists sorted under group headings, with single options shown but locked
- Fields at a smaller height, under a label and hint, or shown disabled or invalid

### When not to use

- Option rows that carry icons, avatars, badges or descriptions in the open list: use [Select](https://reui.io/components/select.md) (`get_component("select")`)
- A long list the user narrows by typing before picking one: use [Combobox](https://reui.io/components/combobox.md) (`get_component("combobox")`)
- Choices nested more than one level deep, such as region, then country, then city: use [Cascader](https://reui.io/components/cascader.md) (`get_component("cascader")`)

### Agent notes

- `className` on `NativeSelect` lands on its wrapper `div`; every other prop, such as `id`, `disabled` or `aria-invalid`, goes to the inner `select`
- The first option's text never names the control; tie a `FieldLabel` to the `NativeSelect` `id` as `c-native-select-4` does, or pass an aria-label
- No example passes a name to `NativeSelect`, so a native form submit leaves the choice out; add one inside your form

Every ReUI item has a twin like this one; the index is https://reui.io/llms.txt. Agents with the ReUI MCP (https://reui.io/docs/mcp) get the same guidance from the getters named above.
