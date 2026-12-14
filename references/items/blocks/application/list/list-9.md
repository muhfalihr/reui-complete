# Capability Modules block

> Manual integrations picker list with icon tiles, per-row add buttons, and Browse More footer

Integrations picker list with icon tiles, name plus truncated description per row, plus-button add actions, dashed dividers, and a Browse More footer. Uses ReUI Frame with shadcn Item, Button, Separator.

- Type: Pro block
- Category: [List](https://reui.io/blocks/application/list.md)
- Page: https://reui.io/blocks/application/list/list-9
- MCP: `get_block("list-9")`
- Built with: Button, Frame, Item, Separator
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

Capability modules such as anomaly detection and fraud monitoring, each in a muted icon tile with a plus button

## Agent notes

- Replace `MANUAL_INTEGRATION_ITEMS`; each `description` is hard cut with two dots in the data, as the row applies no truncation
- The plus `Button` in `ManualIntegrationRow` has no handler, so adding an integration does nothing until you wire it
- The Browse More footer `Button` in `ManualIntegrationsPanel` has no handler or link

## When not to use

- Third party apps with brand logos and a labeled Connect button on each row: use [Integrations Directory](https://reui.io/blocks/application/list/list-8.md) (`get_block("list-8")`)
- A transaction history with a signed credit or debit amount on each row: use [Crypto Activity Feed](https://reui.io/blocks/application/list/list-5.md) (`get_block("list-5")`)

## Install

```bash
npx shadcn@latest add @reui/list-9
```

## About List blocks

### When to use

- A dashboard side panel of KPIs, funds, coins, investments or movers with a figure on every row
- A short wallet or crypto transaction history with a signed credit or debit amount on each row
- An integrations directory or picker with a connect or add button on every row

### When not to use

- Records or metrics laid out as separate tiles in a grid, one tile per record: use the [Card blocks](https://reui.io/blocks/application/card.md)
- A single row layout of media, title and actions to compose a list of your own: use [Item](https://reui.io/components/item.md) (`get_component("item")`)
- Headline metrics that each need an actions menu, a progress bar or a segmented gauge: use the [Stats blocks](https://reui.io/blocks/application/stats.md)

### Agent notes

- Each page.tsx centers the block in a padded `min-h-svh` wrapper; drop it when the list goes into your own dashboard layout
- Every root component takes no props and renders constants from its `data` module; add props to pass in your own rows
- Every `FramePanel` pins its padding with an important utility, so changing the Frame `spacing` prop leaves those insets as they are

Every ReUI item has a twin like this one; the index is https://reui.io/llms.txt. Agents with the ReUI MCP (https://reui.io/docs/mcp) get the same guidance from the getters named above.
