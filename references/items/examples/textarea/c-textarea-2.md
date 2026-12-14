# Shadcn Invalid

> Invalid textarea.

- Type: example, free and open source (MIT)
- Component: [Textarea](https://reui.io/components/textarea.md)
- Page: https://reui.io/components/textarea/c-textarea-2
- Docs (Base UI): https://ui.shadcn.com/docs/components/base/textarea.md
- Docs (Radix UI): https://ui.shadcn.com/docs/components/radix/textarea.md
- MCP: `get_example("c-textarea-2")`
- Registry item: https://reui.io/r/styles/base-nova/c-textarea-2.json
- Uses: Textarea

## Best for

The red invalid state set by aria-invalid alone, with no label or message saying what is wrong

## Agent notes

- `aria-invalid` is fixed to true and no text says why; set it from your validation and print the reason under the box

## When not to use

- A neutral box with no error to report yet: use [Basic](https://reui.io/components/textarea/c-textarea-1.md) (`get_example("c-textarea-1")`)
- An error message printed under the box along with the red state: use [Field](https://reui.io/components/field.md) (`get_component("field")`)

## Install

```bash
npx shadcn@latest add @reui/c-textarea-2
```

## About Shadcn Textarea

### When to use

- Messages, feedback and other free text answers that run over several lines
- Labeled long text fields with a hint under the box, an error state or a disabled state
- Profile bios that count characters toward a limit and grow as the user types

### When not to use

- A comment or prompt box with buttons or a live count inside its border: use [Input Group](https://reui.io/components/input-group.md) (`get_component("input-group")`)
- A modal that asks for a note along with reasons to tick, such as a churn survey: use the [Dialog blocks](https://reui.io/blocks/application/dialog.md)
- A complete page of fields, such as a support ticket or a profile edit, saved together: use the [Form blocks](https://reui.io/blocks/application/form.md)

### Agent notes

- `Textarea` grows with its text through `field-sizing-content` with no height cap, and Chromium ignores `rows`; set min-h and max-h classes
- Only `aria-invalid` on `Textarea` turns its border red, in every style; a data-invalid flag on `Field` leaves the border as it was

Every ReUI item has a twin like this one; the index is https://reui.io/llms.txt. Agents with the ReUI MCP (https://reui.io/docs/mcp) get the same guidance from the getters named above.
