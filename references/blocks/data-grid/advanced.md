# Shadcn Advanced blocks

> Analytics grids with in-cell charts, KPI rollups, a tree view and an SLO chart, plus a review queue, a stock mix sheet, a pro forma and a visit planner.

- Type: Pro blocks (Data Grid)
- Page: https://reui.io/blocks/data-grid/advanced
- Docs (Base UI): https://reui.io/docs/components/base/data-grid.md
- Docs (Radix UI): https://reui.io/docs/components/radix/data-grid.md
- Blocks: 30
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## When to use

- Reporting tables whose rows carry in-cell bars, sparklines or heat cells beside the figures
- Performance reviews that weigh each record against a target, a plan or a prior period
- Review queues and record lists with create, edit, delete and undo, each row opening a tabbed sheet

## When not to use

- A rule builder on its own, to narrow a list or table you already have: use [Filters](https://reui.io/components/filters.md) (`get_component("filters")`)
- A plain sortable table of text cells, assembled from parts in your own layout: use [Data Grid](https://reui.io/components/data-grid.md) (`get_component("data-grid")`)
- Values typed into the cells themselves, with validation and a save or discard bar: use the [Editing blocks](https://reui.io/blocks/data-grid/editing.md)

## Agent notes

- Rows live in browser state, a store hook or a `useState`, so every create, edit and delete is lost on reload; back each write with your API
- Search, filters and sort run in the browser over every row before `useTable` sees them; move that query to your API at scale
- Each page.tsx wraps the block in a `min-h-svh` main with padding, a `max-w-7xl` width and an sr-only `h1`; drop that wrapper inside an app shell

## Third-party libraries

- TanStack Table v9: [API reference](https://tanstack.com/table/v9/docs/framework/react/reference/index), [docs](https://tanstack.com/table/v9/docs/framework/react/quick-start), used by 30 of 30 blocks
- Sonner v2: [API reference](https://sonner.emilkowal.ski/toast), [docs](https://sonner.emilkowal.ski/getting-started), used by 30 of 30 blocks
- Recharts v3: [API reference](https://recharts.github.io/en-US/api/), [docs](https://recharts.github.io/en-US/guide/getting-started/), used by 9 of 30 blocks
- Base UI v1: [API reference](https://base-ui.com/react/components), [docs](https://base-ui.com/react/overview/quick-start), [llms.txt](https://base-ui.com/llms.txt), used by 9 of 30 blocks
- React DayPicker v9: [API reference](https://daypicker.dev/v9/api), [docs](https://daypicker.dev/v9/start), used by 7 of 30 blocks
- Motion v12: [API reference](https://motion.dev/docs/react-motion-component), [docs](https://motion.dev/docs/react), used by 1 of 30 blocks (the docs follow the latest Motion, with no React API break since v12)
- Shiki v4: [API reference](https://shiki.style/guide/install), [docs](https://shiki.style/guide/), used by 1 of 30 blocks

## Blocks

- [Ad Campaign Performance](https://reui.io/blocks/data-grid/advanced/data-grid-advanced-1.md): Campaign performance grid with in-cell sparklines, ROAS bullet charts and new buyer share bars. Best for campaign rows with a 30 day conversion sparkline and a ROAS bullet on its target tick, narrowed by an AND or OR rule builder.
- [Regional Store P&L](https://reui.io/blocks/data-grid/advanced/data-grid-advanced-2.md): Store P&L grid with a geography tree, plan attainment bars and profit vs FY25 loss and gain cells. Best for stores shown flat or as a geography tree with subtotals, plus profit heat cells, rank chips and region scorecards that filter.
- [Campaign Target Review](https://reui.io/blocks/data-grid/advanced/data-grid-advanced-3.md): Campaign target grid with diverging ROAS and CPA bars, channel-grouped rows and a column filter row. Best for campaigns judged on ROAS and CPA against their own targets, with funnel stage tabs, verdict chips, a target change history and CSV export.
- [SLO Reliability Index](https://reui.io/blocks/data-grid/advanced/data-grid-advanced-4.md): SLO error budget grid and linked lollipop chart with a shared objective and window override. Best for every team's SLOs compared at a shared objective and window you pick, ranked worst first with chart hover lighting the grid row.
- [Wholesale Onboarding](https://reui.io/blocks/data-grid/advanced/data-grid-advanced-5.md): Wholesale application review grid with quick-update cells and expandable door rows. Best for accounts that open into per-store rows, each clearing 4 onboarding checks, with bulk approve and hold and 4 queue tiles.
- [Stock Mix](https://reui.io/blocks/data-grid/advanced/data-grid-advanced-6.md): Retail Stock Mix Sheet With Categories as Columns, Pinned Totals and Range Editing. Best for a transposed sheet with one column per entity, parameter rows, targets over actuals and pinned totals.
- [Fourplex Pro Forma](https://reui.io/blocks/data-grid/advanced/data-grid-advanced-7.md): Rental Property Pro Forma Grid With Section Subtotals, Pinned Returns and Line Editing. Best for a rental pro forma that rolls line sections up to NOI, cash flow and return by year, with click to edit inputs and lines added in place.
- [Product KPI Grid](https://reui.io/blocks/data-grid/advanced/data-grid-advanced-8.md): KPI grid of products with photo tiles, revenue trends, promo calendars and KPI status segments. Best for products scored on revenue, margin and discount against three dragged guardrails, with a promo calendar and a market map per product.
- [Service Visit Planner](https://reui.io/blocks/data-grid/advanced/data-grid-advanced-9.md): Kitchen service visit planner with a three week day matrix and a coverage column. Best for recurring contractor visits across many sites, each service on its own cycle, with missed and awaiting visits in a day matrix.
- [Technician Capacity](https://reui.io/blocks/data-grid/advanced/data-grid-advanced-10.md): Auto repair technician capacity by day with bookings, overtime and time off. Best for service advisors booking cars into technicians' days, seeing who has room today and who runs into overtime.
- [Factory Scorecard](https://reui.io/blocks/data-grid/advanced/data-grid-advanced-11.md): Factory scorecard grid with spend rank movement, a shared OTIF lane with a goal and next buy calls. Best for suppliers, vendors or carriers ranked by spend with movement, OTIF on a peer band with floor and goal, and an explained next buy call.
- [Freight & Cargo Services](https://reui.io/blocks/data-grid/advanced/data-grid-advanced-12.md): Freight lane matrix with headhaul and backhaul split cells, a path to both edges and a lane modal. Best for pricing teams finding losing freight lanes in a split-cell matrix, reading each lane and its backhaul, then repricing.
- [HR Scorecard](https://reui.io/blocks/data-grid/advanced/data-grid-advanced-13.md): HR KPI scorecard grid with collapsible groups, tinted index cells, trends and target editing. Best for grouped KPIs scored against target and prior year with tinted index cells, a trend line and in-cell editing.
- [Strategy Scorecard](https://reui.io/blocks/data-grid/advanced/data-grid-advanced-14.md): Strategy scorecard tree grid with a perspective rail, weighted progress and in-cell change bars. Best for weighted objective and KPI trees scored by progress toward target, with a merged group rail and compact in-cell charts.
- [Retail P&L Outlook](https://reui.io/blocks/data-grid/advanced/data-grid-advanced-15.md): Monthly P&L outlook grid with a column aligned bar chart, budget variance flags and forecast editing. Best for period across P&L statements with a chart band locked to the month columns, budget or prior year variance flags and editable forecast months.
- [Store KPI Board](https://reui.io/blocks/data-grid/advanced/data-grid-advanced-16.md): Store sales KPI grid with dot matrix trend headers, in-cell value bars, change bars and goal pace. Best for store sales KPIs by country and format against the same month last year, with a dot matrix trend over each KPI column and goal pace.
- [Support Scorecard](https://reui.io/blocks/data-grid/advanced/data-grid-advanced-17.md): Support team QA scorecard grid with QA rings, CSAT bars, speed badges and coaching suggestions. Best for support and service leads who review agent quality, customer outcomes and speed each week and move the slipping agents into coaching.
- [Supplier Quality Board](https://reui.io/blocks/data-grid/advanced/data-grid-advanced-18.md): Supplier quality grid with a lot score swarm per row, accept rate and spend sparklines. Best for supplier or vendor quality reviews where every record carries many scored events, shown as a bubble swarm beside the grid's figures.
- [Category Forecast](https://reui.io/blocks/data-grid/advanced/data-grid-advanced-19.md): Category sales forecast grid with a month heatmap, department growth sliders and plan bullets. Best for monthly sales forecasts by product line, read as a heatmap with a growth slider per department and an outlook vs plan bullet per row.
- [Scale-up Index](https://reui.io/blocks/data-grid/advanced/data-grid-advanced-20.md): Dutch scale-up index grid ranking provinces with medals, map rails and Yes, No and N/A check cells. Best for ranking regions and their companies, with medal ranks, a flag and map rail per region and Yes, No or N/A cells edited in place.
- [Sales to Target](https://reui.io/blocks/data-grid/advanced/data-grid-advanced-21.md): Store sales to target grid with region rails, region totals, a pinned grand total and month strips. Best for store sales against target over three periods at once, with colored region rails, region totals and a grand total pinned under the header.
- [Job Schedule](https://reui.io/blocks/data-grid/advanced/data-grid-advanced-22.md): Remodeling job schedule with daily crew hour chips and a workday slide for lost days. Best for contractors who plan crews by job, slide a job's remaining days after rain or late materials, and track each job's materials and inspections.
- [Prospect Database](https://reui.io/blocks/data-grid/advanced/data-grid-advanced-23.md): B2B prospect database grid with intent cards, a filter builder, rep owners, a hand over and lists. Best for sales teams narrowing a company database to their ideal customer profile, then working the fits by owner and status.
- [Category Margin](https://reui.io/blocks/data-grid/advanced/data-grid-advanced-24.md): Gross margin review grid with tree cells by month, a promotion dot band and a drill path. Best for monthly rate metrics by department and line: a rate over its month and year moves, a promotion dot band, a drill path and driver charts.
- [Brand Scorecard](https://reui.io/blocks/data-grid/advanced/data-grid-advanced-25.md): Brand scorecard grid with brands as columns and a monthly range band under each brand mark. Best for brands, vendors or products compared as columns under their marks, a chart band under each and lines heated against the total.
- [Project Budget](https://reui.io/blocks/data-grid/advanced/data-grid-advanced-27.md): Project budget grid with health tiles, a schedule column and line decisions. Best for project budgets built from hours, licenses and fees, read on a schedule, re-forecast in place and settled by cover, adjust or hold decisions.
- [Invoice Manager](https://reui.io/blocks/data-grid/advanced/data-grid-advanced-28.md): Invoice manager grid with a collection timeline, expected pay days and next steps. Best for accounts receivable teams who chase late invoices: next steps grouped over a timeline of reminders, payments and promises to pay.
- [Family Budget](https://reui.io/blocks/data-grid/advanced/data-grid-advanced-29.md): Family budget grid with colored section rails, editable cells, cash flow trends and net worth. Best for household budget: colored section rails over editable plan and actual cells, year and net worth views, and loan payoff months.
- [Inventory Manager](https://reui.io/blocks/data-grid/advanced/data-grid-advanced-30.md): Inventory grid with department rails, a month end count, stock flow trends and a reorder calculator. Best for warehouse or store stock: department rails over editable flow cells, a year of movements and a reorder calculator by supplier.
- [Vendor SLA Scorecard](https://reui.io/blocks/data-grid/advanced/data-grid-advanced-31.md): Vendor SLA scorecard grid with area sections, gap to target bars, trend lines and capped credits. Best for vendor or 3PL SLAs read like a printed scorecard, area by area, each month's misses turned into capped credits, claims and cure notices.

Every ReUI item has a twin like this one; the index is https://reui.io/llms.txt. Agents with the ReUI MCP (https://reui.io/docs/mcp) get the same guidance from the getters named above.
