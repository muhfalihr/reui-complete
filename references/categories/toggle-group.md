# Shadcn Toggle Group

> Open-source shadcn toggle group components for view switches, toolbar options, and mutually exclusive actions.

- Type: shadcn/ui component, free
- Page: https://reui.io/components/toggle-group
- Docs (Base UI): https://ui.shadcn.com/docs/components/base/toggle-group.md
- Docs (Radix UI): https://ui.shadcn.com/docs/components/radix/toggle-group.md
- MCP: `get_component("toggle-group")`, then `get_examples("toggle-group")`
- Examples: 16

## When to use

- Editor formatting and alignment controls kept as one set, such as bold, italic, underline or justify
- View, column layout and theme switchers where the pressed item holds the current choice
- Short option rows for a time range, status, sort order, billing period, channels or device settings

## When not to use

- Related actions such as export, zoom or playback joined in one strip with no pressed state: use [Button Group](https://reui.io/components/button-group.md) (`get_component("button-group")`)
- A single on or off control such as bookmark or mute that stands on its own: use [Toggle](https://reui.io/components/toggle.md) (`get_component("toggle")`)
- Labelled settings in a list, each flipped on or off beside its own text: use [Switch](https://reui.io/components/switch.md) (`get_component("switch")`)

## Agent notes

- The base twin picks one item unless `multiple` is set and always takes an array `defaultValue`; the radix twin needs `type` single or multiple
- No example passes `value` to `ToggleGroup` or reads a change back, so the pick stays inside the group; control it to act on the choice
- A second click on a pressed `ToggleGroupItem` releases it in both twins, so even a single choice group can end with nothing picked

## Examples

- [Basic](https://reui.io/components/toggle-group/c-toggle-group-1.md): Basic toggle group.. Best for bold, italic and underline as borderless icon buttons that can all be on at once, none pressed at load.
- [Outline](https://reui.io/components/toggle-group/c-toggle-group-2.md): Toggle group with outline variant.. Best for an outline pair of text options, All and Missed, with All picked and only one on at a time.
- [Sizes](https://reui.io/components/toggle-group/c-toggle-group-3.md): Toggle groups in different sizes.. Best for the sm and default heights stacked to compare, each an outline Top and Bottom pair with Top picked.
- [Custom Spacing](https://reui.io/components/toggle-group/c-toggle-group-4.md): Toggle group with custom spacing.. Best for day, Week and Month as separate outline items with Week picked on load.
- [Filter Control](https://reui.io/components/toggle-group/c-toggle-group-5.md): Toggle group with filter control.. Best for small outline items for 4 statuses, All, Active, Completed and Archived, with Active picked.
- [Vertical](https://reui.io/components/toggle-group/c-toggle-group-6.md): Toggle group with vertical orientation.. Best for bold, italic and underline stacked in an outlined column, icon only, with any mix on together.
- [Text Alignment](https://reui.io/components/toggle-group/c-toggle-group-7.md): Toggle group for text alignment. Best for left, center, right and justify as borderless icon buttons where one alignment is on, left at load.
- [View Mode](https://reui.io/components/toggle-group/c-toggle-group-8.md): Toggle group for view mode switching. Best for icon only outline choice of list, grid or kanban layout, with list picked and an aria label on each.
- [Vertical Settings](https://reui.io/components/toggle-group/c-toggle-group-9.md): Vertical toggle group for settings. Best for a borderless column of Wi-Fi, Bluetooth, Airplane Mode and Location with icon and label, any mix on, 2 at load.
- [Color Theme](https://reui.io/components/toggle-group/c-toggle-group-10.md): Toggle group for color theme. Best for light, Dark and System choices with an icon and label each in outline, Light picked on load.
- [Font Size](https://reui.io/components/toggle-group/c-toggle-group-11.md): Toggle group for font size. Best for small outline items lettered S, M, L and XL for a short size scale, with M picked on load.
- [Time Range](https://reui.io/components/toggle-group/c-toggle-group-12.md): Toggle group for time range filter. Best for small outline presets 1H, 6H, 24H, 7D, 30D and All in one row, with 24H picked on load.
- [Notification Channels](https://reui.io/components/toggle-group/c-toggle-group-13.md): Toggle group for notification channels. Best for email, SMS, Push and Slack with an icon and label each, any mix on together, Email and Push on at load.
- [Layout Columns](https://reui.io/components/toggle-group/c-toggle-group-14.md): Toggle group for layout columns. Best for icon only outline picks for 1, 2, 3 or 4 columns, each named by its count, with 2 set at load.
- [Sort Direction](https://reui.io/components/toggle-group/c-toggle-group-15.md): Toggle group for sort direction. Best for a small outline pair, Ascending and Descending, each led by an up or down arrow, Ascending on at load.
- [Pricing Tier](https://reui.io/components/toggle-group/c-toggle-group-16.md): Toggle group for pricing tier. Best for a large outline Monthly and Yearly pair, the Yearly item carrying a filled Save 20% pill.

Every ReUI item has a twin like this one; the index is https://reui.io/llms.txt. Agents with the ReUI MCP (https://reui.io/docs/mcp) get the same guidance from the getters named above.
