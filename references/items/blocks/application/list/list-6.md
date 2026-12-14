# Wallet Transfers block

> Crypto transaction list card with period tabs and dual-token swap amounts

Wallet activity card listing received, sent, swapped, and failed crypto transfers with token logos, truncated addresses, and color-coded amounts. Weekly and All Time tabs plus a View All footer. Uses ReUI Frame with Tabs, Item, Separator, Button.

- Type: Pro block
- Category: [List](https://reui.io/blocks/application/list.md)
- Page: https://reui.io/blocks/application/list/list-6
- MCP: `get_block("list-6")`
- Built with: Button, Frame, Item, Separator, Tabs
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

On chain transfers with token logos, From or To wallet addresses, a Failed title in red and 2 amounts on each swap

## Agent notes

- Replace `transactionPeriods` in data.tsx; `transactionPeriodOptions` shows only its 1W and 1Y sets as Weekly and All Time, so 1D and 1M never render
- Amount colours come from the hex `TransactionTone` through `amountToneClassName`, and a failed title uses a fixed red, so none follow theme tokens
- The View All `Button` has no click handler; link it to your full transaction history

## When not to use

- A headerless feed of signed amounts with only a date under each title: use [Crypto Activity Feed](https://reui.io/blocks/application/list/list-5.md) (`get_block("list-5")`)
- Household spending such as groceries and bills, each with a coloured category icon: use [Spending Feed](https://reui.io/blocks/application/list/list-7.md) (`get_block("list-7")`)

## Install

```bash
npx shadcn@latest add @reui/list-6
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
