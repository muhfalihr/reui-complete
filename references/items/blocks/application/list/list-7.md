# Spending Feed block

> Wallet Transactions List with Period Tabs and Color-Coded Category Icons

Transaction card with Weekly and All Time tabs; each row pairs a colored category icon with title, date, and a signed amount tinted green for credits or red for debits. ReUI Frame, shadcn Tabs, Item, Button. For wallet, banking, fintech feeds.

- Type: Pro block
- Category: [List](https://reui.io/blocks/application/list.md)
- Page: https://reui.io/blocks/application/list/list-7
- MCP: `get_block("list-7")`
- Built with: Button, Frame, Item, Separator, Tabs
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

A spending feed with colored category icons for deposits, groceries, bills, dining and interest, above View More

## Agent notes

- Replace `transactionPeriods` in data.tsx; the tabs read only its 1W and 1Y entries, so the 1D and 1M entries are never shown
- Each category tile takes its colour from `iconClassName`, and a `tone` of #0B5C22 renders a green amount while any other value renders red
- The View More `Button` has no click handler; point it at your full activity page

## When not to use

- A crypto feed with an up or down arrow tile per row and no header or footer: use [Crypto Activity Feed](https://reui.io/blocks/application/list/list-5.md) (`get_block("list-5")`)
- On chain transfers that show a sender or recipient address and swap legs: use [Wallet Transfers](https://reui.io/blocks/application/list/list-6.md) (`get_block("list-6")`)

## Install

```bash
npx shadcn@latest add @reui/list-7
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
