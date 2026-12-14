# Shadcn Nested Permissions

> Nested checkbox group

- Type: example, free and open source (MIT)
- Component: [Checkbox](https://reui.io/components/checkbox.md)
- Page: https://reui.io/components/checkbox/c-checkbox-16
- Docs (Base UI): https://ui.shadcn.com/docs/components/base/checkbox.md
- Docs (Radix UI): https://ui.shadcn.com/docs/components/radix/checkbox.md
- MCP: `get_example("c-checkbox-16")`
- Registry item: https://reui.io/r/styles/base-nova/c-checkbox-16.json
- Uses: Checkbox, Field

## Best for

A 3 level permission tree where a parent ticks or clears every leaf below and shows a mixed state when only some are on

## Agent notes

- `data` is the sample permission tree and `checked` seeds 3 ticked leaves; replace both with your own roles and grants
- Only leaf ids are stored in `checked`; parent state is derived through `getLeafIds`, so persist leaves only

## When not to use

- A hierarchy deep enough to need branches that expand and collapse: use [Tree](https://reui.io/components/tree.md) (`get_component("tree")`)

## Install

```bash
npx shadcn@latest add @reui/c-checkbox-16
```

## About Shadcn Checkbox

### When to use

- Consent and opt-in fields, such as accepting terms or turning on a feature
- Lists where any number of options can be ticked, like notification channels or permissions
- Selectable cards and tiles for modules, people or a saved payment card

### When not to use

- A choice where exactly 1 option of a set may be picked: use [Radio Group](https://reui.io/components/radio-group.md) (`get_component("radio-group")`)
- An on or off setting that applies the moment it is flipped: use [Switch](https://reui.io/components/switch.md) (`get_component("switch")`)
- A complete record entry page with many field types and a submit handler: use the [Form blocks](https://reui.io/blocks/application/form.md)

### Agent notes

- No example passes a name to `Checkbox`, so a native submit sends none of these boxes; give each one a name inside a real form
- The base twin sets the mixed state with the `indeterminate` prop; the radix twin passes `checked` as the string indeterminate
- A mixed state draws the same `CheckIcon` as a ticked box, as the indicator has no minus icon; add one in `Checkbox` to show a dash

Every ReUI item has a twin like this one; the index is https://reui.io/llms.txt. Agents with the ReUI MCP (https://reui.io/docs/mcp) get the same guidance from the getters named above.
