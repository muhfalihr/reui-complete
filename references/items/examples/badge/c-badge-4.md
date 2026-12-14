# Shadcn Success

> Success badge

- Type: example, free and open source (MIT)
- Component: [Badge](https://reui.io/components/badge.md)
- Page: https://reui.io/components/badge/c-badge-4
- Docs (Base UI): https://reui.io/docs/components/base/badge.md
- Docs (Radix UI): https://reui.io/docs/components/radix/badge.md
- MCP: `get_example("c-badge-4")`
- Registry item: https://reui.io/r/styles/base-nova/c-badge-4.json
- Uses: Badge

## Best for

A solid success fill with white text for paid, passing or live records at full emphasis

## Agent notes

- The solid `success` fill sets `text-white` on the installed emerald token, about 2.5:1 contrast; `success-light` keeps small text readable

## When not to use

- A success message with a title and a line of detail inside the page: use [Alert](https://reui.io/components/alert.md) (`get_component("alert")`)
- A paid or active state that has to pass text contrast checks: use [Success Light](https://reui.io/components/badge/c-badge-15.md) (`get_example("c-badge-15")`)

## Install

```bash
npx shadcn@latest add @reui/c-badge-4
```

## About Shadcn Badge

### When to use

- Status and severity labels in solid, light and outline tones for success, warning, info and errors
- Counts and short tags such as an unread number or a New marker, sized to the text around them
- Compact chips pairing a label with an icon, a dot, an avatar, a flag or a remove control, or acting as a link

### When not to use

- An action that saves, opens or submits a form when pressed: use [Button](https://reui.io/components/button.md) (`get_component("button")`)
- Helper text revealed when a control is hovered or focused: use [Tooltip](https://reui.io/components/tooltip.md) (`get_component("tooltip")`)
- A finished KPI or profile tile with a trend or status chip as one detail: use the [Card blocks](https://reui.io/blocks/application/card.md)

### Agent notes

- Import `Badge` from `@/components/reui/badge`; the shadcn `Badge` of the same name lacks `size`, `radius` and the success, info and warning variants
- The default `radius` follows the style, square in lyra and sera and a pill in maia, luma and rhea; `radius` full gives a pill in every style

Every ReUI item has a twin like this one; the index is https://reui.io/llms.txt. Agents with the ReUI MCP (https://reui.io/docs/mcp) get the same guidance from the getters named above.
