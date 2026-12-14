# Shadcn With Description

> Textarea with description.

- Type: example, free and open source (MIT)
- Component: [Textarea](https://reui.io/components/textarea.md)
- Page: https://reui.io/components/textarea/c-textarea-4
- Docs (Base UI): https://ui.shadcn.com/docs/components/base/textarea.md
- Docs (Radix UI): https://ui.shadcn.com/docs/components/radix/textarea.md
- MCP: `get_example("c-textarea-4")`
- Registry item: https://reui.io/r/styles/base-nova/c-textarea-4.json
- Uses: Field, Textarea

## Best for

A Feedback label above the box and one line of help text printed below it

## Agent notes

- The `FieldDescription` hint says Enter sends, but no key handler exists, so Enter only adds a new line
- `FieldDescription` is not tied to the `Textarea`; give it an id and list that id in aria-describedby

## When not to use

- A labeled box with nothing printed under it: use [With Label](https://reui.io/components/textarea/c-textarea-3.md) (`get_example("c-textarea-3")`)

## Install

```bash
npx shadcn@latest add @reui/c-textarea-4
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
