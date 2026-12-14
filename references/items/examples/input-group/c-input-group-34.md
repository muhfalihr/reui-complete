# Shadcn Pill AI Prompt

> Pill-shaped AI prompt bar with voice and audio icons

- Type: example, free and open source (MIT)
- Component: [Input Group](https://reui.io/components/input-group.md)
- Page: https://reui.io/components/input-group/c-input-group-34
- Docs (Base UI): https://ui.shadcn.com/docs/components/base/input-group.md
- Docs (Radix UI): https://ui.shadcn.com/docs/components/radix/input-group.md
- MCP: `get_example("c-input-group-34")`
- Registry item: https://reui.io/r/styles/base-nova/c-input-group-34.json
- Uses: Dropdown Menu, Field, Input Group

## Best for

A tall pill prompt bar: a plus opening an upward tools menu with a More submenu, and mic and voice buttons at the far end

## Agent notes

- The voice `InputGroupButton` hardcodes `bg-black` and `text-white`, so it ignores the theme tokens; use the default variant colors
- None of the 9 `DropdownMenuItem` entries, the mic or the voice button has a handler, and the 3 icon only triggers have no accessible names

## When not to use

- A multi line prompt with a model menu and send arrow in a bottom row: use [AI Chat Toolbar](https://reui.io/components/input-group/c-input-group-18.md) (`get_example("c-input-group-18")`)

## Install

```bash
npx shadcn@latest add @reui/c-input-group-34
```

## About Shadcn Input Group

### When to use

- Text fields with a leading icon, prefix or suffix text, a unit or a status mark inside one border
- Search, link and API bars that end in a copy, clear, filter, menu or send control
- Prompt and comment composers: a text area with a toolbar row above or below the text

### When not to use

- Selects, fields and actions joined edge to edge, each keeping its own border: use [Button Group](https://reui.io/components/button-group.md) (`get_component("button-group")`)
- A plain text field with no icon, text or action inside its border: use [Input](https://reui.io/components/input.md) (`get_component("input")`)
- A complete assistant screen with a message thread above the prompt box: use the [AI Chat blocks](https://reui.io/blocks/ai-agents/ai-chat.md)

### Agent notes

- The border turns red from `aria-invalid` on the control; `data-invalid` on `Field` only tints text, so set both as `c-input-group-3` does
- Addon icons and text never name the control; tie a `FieldLabel` to the input or textarea id as `c-input-group-20` does, or give it an aria label
- `InputGroupButton` defaults `type` to button, so pass submit when it should send the surrounding form

Every ReUI item has a twin like this one; the index is https://reui.io/llms.txt. Agents with the ReUI MCP (https://reui.io/docs/mcp) get the same guidance from the getters named above.
