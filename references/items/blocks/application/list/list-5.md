# Crypto Activity Feed block

> Crypto Transactions List with Color-Coded Credit and Debit Amounts

Compact crypto transaction history list with directional credit/debit icons, title, date, and color-coded amounts. Uses ReUI Frame plus shadcn Item, Tabs, Separator. For wallet activity feeds and finance dashboards.

- Type: Pro block
- Category: [List](https://reui.io/blocks/application/list.md)
- Page: https://reui.io/blocks/application/list/list-5
- MCP: `get_block("list-5")`
- Built with: Frame, Item, Separator, Tabs
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

A bare 5 row crypto feed with no header or footer, where an arrow tile tinted green or red marks credit or debit

## Agent notes

- Replace `cryptoTransactions` in data.tsx; each `amount` string carries its own plus or minus sign, while `tone` alone sets the colour and the arrow
- `TransactionRow` is keyed by `title`, so 2 rows with the same title, such as 2 Bitcoin Sold trades, collide; key by a transaction id
- The `Tabs` wrap one `activity` panel behind an `sr-only` `TabsList`; add visible triggers for more views or drop `Tabs`

## When not to use

- Transfers that show a wallet address, period tabs and both sides of a swap: use [Wallet Transfers](https://reui.io/blocks/application/list/list-6.md) (`get_block("list-6")`)
- Everyday spending and income with a coloured icon for groceries, bills or dining: use [Spending Feed](https://reui.io/blocks/application/list/list-7.md) (`get_block("list-7")`)

## Install

```bash
npx shadcn@latest add @reui/list-5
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
