---
title: Changelog
description: Latest updates and announcements.
seoDescription: "Release notes for ReUI by version and date: new shadcn/ui components, Pro blocks, templates and icons, plus fixes and breaking changes."
---

## v2.9.0 - 19 November, 2026.

15 new Pro blocks land, 13 of them in Data Grid Advanced, taking the Pro catalog from 672 to 687, along with 4 new Ultimate templates. Shipped features land on the [roadmap](/roadmap).

**New Free Components:**

- New Gantt Working Days example: a bar dropped on a weekend or a holiday moves to the next working day and keeps its working-day length - [Preview](/components/gantt/c-gantt-8).
- Gantt dependency arrows into the same task share a trunk and an arrowhead, and a near gap draws a single elbow instead of looping back - [Docs](/docs/components/base/gantt#dependencies-and-milestones).
- A broken Gantt link, where a task starts before its predecessor ends, is drawn dashed in the destructive tone over the bars and carries `data-violated` for styling - [Docs](/docs/components/base/gantt#dependencies-and-milestones).
- Gantt is now 8 examples per base, taking the free catalog to 1,265 - [Preview](/components/gantt).

**New Pro Blocks:**

- 13 new Data Grid Advanced blocks: Support Scorecard, Supplier Quality Board, Category Forecast, Scale-up Index, Sales to Target, Job Schedule, Category Margin, Brand Scorecard, Project Budget, Invoice Manager, Family Budget, Inventory Manager and Vendor SLA Scorecard - [Preview](/blocks/data-grid/advanced).
- New Working Agreements status tracker: 26 weekly tiles per team practice in pink, yellow and teal by status, with a team score ring and area rings - [Preview](/blocks/chart/status-tracker/chart-55).
- New Revenue Map chart: a dotted world map of revenue by sales region with hot spots and revenue per account - [Preview](/blocks/chart/composed-chart/chart-56).
- Data Grid is now 70 blocks, 30 of them in Data Grid Advanced, and Charts 54 - [Preview](/blocks).

**New Ultimate Templates:**

- Mesh - TanStack Start whiteboard template with Excalidraw boards, Tiptap docs and a kanban board - [Preview](/template/mesh-whiteboard).
- Strata - Next.js observability console template with SLO error budgets, synthetic monitors and a log explorer - [Preview](/template/strata-observability).
- Signal - TanStack Start product analytics template with funnels, retention and feature adoption - [Preview](/template/signal-analytics).
- Margin - Next.js finance dashboard template with a P&L, project budget, cash flow and receivables - [Preview](/template/margin-finance).
- The catalog is now 21 templates - [Preview](/templates).

**Fixes & Improvements:**

- A Gantt row that gains a lane grows below its first lane, which keeps its inset, so multi-lane rows are 2px taller by default - [Docs](/docs/components/base/gantt).
- The Gantt and the Event Calendar announce the dates a drop stored, after `onEventUpdate` adjusts them, not the dates it was dropped on - [Docs](/docs/components/base/gantt).
- The Project Timeline and Agent Playbook gantt blocks put Undo on their move and reschedule toasts - [Preview](/blocks/application/gantt).
- Polish on 5 Data Grid Advanced blocks from v2.8.2: owner menus, KPI header alignment, freight totals and faster P&L edits - [Preview](/blocks/data-grid/advanced).

## v2.8.2 - 27 October, 2026.

**Breaking changes:**

- `chart-36` now installs Operating Margin, a live fiscal year P&L with revenue and opex columns and a margin line against target. The Canary Analysis panel it replaced is no longer in the catalog - [Preview](/blocks/chart/composed-chart/chart-36).
- 3 more chart blocks show a different chart under the same install name: `chart-7` is now Error Budgets (was Uptime and Coverage), `chart-19` Liquidity Flows (was DeFi Overview) and `chart-26` Floor Monitor (was NFT Floor Price) - [Preview](/blocks/chart).

**New Pro Blocks:**

- New Travel category with 2 blocks for event travel operators: an operator home with order KPIs, recent orders and upcoming events, and an itinerary builder with day tabs, reorderable stops and timing checks - [Preview](/blocks/solutions/travel).
- New Map category with a fleet dispatch map on MapLibre: live routes, a vehicle twin with its cargo hold, a command palette and a filterable fleet grid - [Preview](/blocks/solutions/map).
- The dispatch map needs maplibre-gl 6.15 and WebGL2 and draws OpenFreeMap tiles, so an app with a strict CSP must allow `tiles.openfreemap.org`, or pass its own `mapStyles` - [Preview](/blocks/solutions/map/solution-map-1).
- 12 new Data Grid Advanced blocks: Stock Mix, Fourplex Pro Forma, Product KPI Grid, Service Visit Planner, Technician Capacity, Factory Scorecard, Freight & Cargo Services, HR Scorecard, Strategy Scorecard, Retail P&L Outlook, Store KPI Board and Prospect Database - [Preview](/blocks/data-grid/advanced).
- New API Request Logs data grid with a status volume chart, release markers, drag to zoom and request replay - [Preview](/blocks/data-grid/base/data-grid-base-9).
- 2 new AI Usage blocks: Edge Nodes, an edge AI node fleet with an isometric inference box and power caps, and Local Models, model settings sized to a GPU server - [Preview](/blocks/ai-agents/ai-usage).
- 3 new Solutions blocks: Tenant Billing on Stripe hosted Checkout and the Customer Portal, a hotel Room Board with drag to move stays, and Team Access with seats, guests and invites - [Preview](/blocks/solutions).
- New Observability Console app shell with a grouped sidebar, pinned pages with Undo and nav search - [Preview](/blocks/application/app-shell/app-shell-36).
- New Duplicate Check dialog that ranks match candidates before a contact is saved, with a Link button per row - [Preview](/blocks/application/dialog/dialog-16).
- New Cloud Spend pie chart: a budget rose of cloud spend by category with overspend past a budget ring - [Preview](/blocks/chart/pie-chart/chart-54).
- Data Grid is now 57 blocks, Solutions 82 in 13 categories, AI & Agents 22, Charts 52 and Application 305 - [Preview](/blocks).

**Fixes & Improvements:**

- 26 chart blocks redesigned across the Bar, Line, Composed, Radial, Pie and Status Tracker categories - [Preview](/blocks/chart).
- Salon Front Desk rebuilt: KPI tiles, arrivals to check in, stylist load, an appointment grid with views and bulk reminders, and booking and detail sheets - [Preview](/blocks/solutions/bookings/solution-bookings-1).
- Customer Balances and Lead Scoring Contacts rebuilt with view and edit sheets, bulk status, CSV export and delete with Undo - [Preview](/blocks/data-grid/base).
- Spend Map shows cap actions, resets and the selected date range - [Preview](/blocks/ai-agents/ai-usage/ai-usage-2).
- 30 blocks show refreshed brand logos - [Preview](/blocks).

## v2.8.1 - 15 October, 2026.

**New: Shadcn Trace.**

- New Trace category for shadcn's step list: reasoning, tool calls, sources and run logs as one-line rows that expand, link out or open a dialog, with running, failed and pending states - [Preview](/components/trace).
- 22 examples per base, from a live agent run with Stop and parallel subagents to a Terraform plan behind an approval, a CI re-run, nested request spans, a query plan tree and an access check that explains its decision - [Preview](/components/trace).
- Command output, logs and diffs inside an expanded row render with Code Block, so failing and changed lines keep their color - [Docs](/docs/components/base/code-block).

**Breaking changes:**

- The Portfolio Allocation and Capacity Usage cards moved from Charts to Stats: install `chart-14` as `stats-17` and `chart-28` as `stats-18`. The old block pages redirect - [Preview](/blocks/application/stats).

**New Free Components:**

- File Type knows 72 more formats, 171 in all: config and infrastructure files such as env, TOML, Dockerfile and Terraform, Vue, Svelte, GraphQL, Kotlin, Swift, Dart, notebooks, Parquet and model weights - [Docs](/docs/components/base/file-type#types-and-colors).
- `getFileType` reads well-known names, where they used to resolve to a blank page: `.env.local` is env, `Dockerfile.dev` a Dockerfile, `.gitignore` git, `go.mod` Go and `LICENSE` text - [Docs](/docs/components/base/file-type#getfiletype).
- New Dotfiles & Build Names example: 12 repository files, `.env.local` and Dockerfile included, each icon read from the name - [Preview](/components/file-type/c-file-type-15).

**New Pro Blocks:**

- New Sankey Chart category with 3 flow charts: an income statement with a quarter picker, a trial journey with drop-off nodes and a sales funnel with leak drops - [Preview](/blocks/chart/sankey-chart).
- New Slope Chart category with 2 rank-shift charts: an error budget runway with a current or baseline switch, and channel retention re-ranked by a day ruler - [Preview](/blocks/chart/slope-chart).
- New Area Chart block: monthly leads against last year, with a widget toolbar and an accent picker - [Preview](/blocks/chart/area-chart/chart-52).
- New Digital Twin category with 2 interactive 3D scenes on React Three Fiber: a stadium seat picker synced with a 2D seating plan, and live kart race timing with standings and a driver card - [Preview](/blocks/solutions/digital-twin).
- New AI Usage category with 2 spend views: a usage planner with a token ruler and a live spend estimate, and a spend map that fans monthly AI spend out by model, team, agent and API key - [Preview](/blocks/ai-agents/ai-usage).
- 2 new Data Grid Advanced blocks: an SLO error budget grid with a linked lollipop chart, and a wholesale onboarding review where each store row carries 4 checks and decisions change from a menu in the cell - [Preview](/blocks/data-grid/advanced).
- Charts is now 51 blocks in 10 categories, Data Grid 44, Solutions 76 and AI & Agents 20, taking the Pro catalog from 636 to 648 - [Preview](/blocks).

**Fixes & Improvements:**

- Data Grid column resizing works in apps that run React Compiler: the width commits and the resize indicator shows while dragging - [Docs](/docs/components/base/data-grid#react-compiler).
- Under React Compiler, the Data Grid also shows edited data, a later `onRowCreate` and changed `getRowStatus` answers, and keeps tree toggles and resize lines live - [Docs](/docs/components/base/data-grid#react-compiler).
- Every Data Grid component file ships with a `"use no memo"` directive, so keep it when you edit an installed file - [Docs](/docs/components/base/data-grid#react-compiler).
- Data Grid rows call the current `onRowClick` and `onRowCreate`, never the one they rendered with - [Docs](/docs/components/base/data-grid).
- A Data Grid whose feature bundle leaves out `columnResizingFeature` renders instead of throwing - [Docs](/docs/components/base/data-grid#tanstack-table-v9).
- Under React Compiler, the Event Calendar's today highlight in the month, week, day and resource views, its Today button and the button's date tooltip move to the new day at midnight, and the agenda shows events as they are added, edited or removed - [Docs](/docs/components/base/event-calendar).
- The Gantt Today button, its date tooltip and `useGanttNavigation().isToday` re-read the clock on every chart change, so under React Compiler they no longer keep the day the chart opened on - [Docs](/docs/components/base/gantt#hooks).
- Under React Compiler, the Date Selector's Today button and year list follow the current date, not the one they mounted on - [Docs](/docs/components/base/date-selector).
- The Cascader runs `resolveValue` with the popup closed and again after a `loadKey` change, so the trigger shows a saved selection's full path without being opened first - [Docs](/docs/components/base/cascader).
- A failed Cascader `resolveValue` is asked again on the next open or `loadKey` change, not on every parent render, where inline `items` and an `onLoadError` that set state re-requested it in a loop - [Docs](/docs/components/base/cascader).
- A Cascader selection resolved by `resolveValue` keeps its full path in the trigger and the columns trail when its level's first page leaves it out, and is listed after that level's rows while the level has pages left - [Docs](/docs/components/base/cascader).
- Opening a Cascader level that a `resolveValue` chain passes through shows its loading state while it fetches, not the resolved node as the level's only row - [Docs](/docs/components/base/cascader).
- A Cascader level that a `path` or `expanded` deep link opens before the level above it loads, or that a `loadKey` change reloads, is fetched by its own value, where `getChildren` used to get `null` and fill it with the root's rows - [Docs](/docs/components/base/cascader).
- A Cascader in `mode="tree"` announces its top level on open, not the drill level holding the selection, and says "Loading..." rather than "Loading more..." while its first page loads - [Docs](/docs/components/base/cascader).
- Pressing a Cascader Retry, in the empty state or in a column, hands focus to the search field (the popup or an inline panel without one), where it used to drop to the page - [Docs](/docs/components/base/cascader).
- The Cascader's Retry after a failed `onSearch` asks the search again, where it retried the level behind the query and nothing happened - [Docs](/docs/components/base/cascader).
- Phone Input's country list scrolls with the mouse down to its last country, and a search with no country match shows "No country found." without a leftover scrollbar, where a search matching only "International" used to leave the list blank - [Docs](/docs/components/base/phone-input).
- An Autocomplete list that filters down to no matches no longer leaves its old scrollbar thumb hanging below the popup - [Preview](/components/autocomplete/c-autocomplete-10).
- Base UI previews of 9 examples and 3 blocks render the Base UI parts they install, not Radix ones - [Preview](/components).
- Collapsible examples animate open and closed in both bases, and the folder rows of c-collapsible-9 and c-collapsible-10 open from the keyboard - [Preview](/components/collapsible).
- The c-toggle-6 example fills its icon when pressed in the Base UI base too - [Preview](/components/toggle).
- The Base UI Sheet 4 block's model select shows the model name, not its raw value - [Preview](/blocks/application/sheet/sheet-4).

## v2.8.0 - 11 October, 2026.

**New: Shadcn Color Picker.**

- New Color Picker primitive: a saturation area, hue, opacity and channel sliders, a hue wheel, preset swatches, an eye dropper and an input that reads any CSS color, in a popover or inline - [Docs](/docs/components/base/color-picker).
- HEX, RGB, HSL, HSB and OKLCH values and fields, OKLCH colors outside sRGB kept exactly, a commit event once a drag ends, and native form fields - [Docs](/docs/components/base/color-picker#value).
- Copy in the format on screen or with Cmd/Ctrl+C, contrast helpers that pick readable text for any color, and 15 examples per base - [Preview](/components/color-picker).

**New: Shadcn Emoji Picker.**

- New Emoji Picker primitive: search with shortcodes, skin tones, frequently used and custom image emoji, category tabs and a virtualized grid, in a popover or inline - [Docs](/docs/components/base/emoji-picker).
- Names and keywords in 28 languages from a pinned emojibase release on jsDelivr, which a strict CSP allows by path or swaps for self-hosted data - [Docs](/docs/components/base/emoji-picker#data).
- Hides emoji the device cannot draw, takes single, multiple or form field values, and ships 8 examples per base - [Preview](/components/emoji-picker).

**New: Shadcn File Type.**

- New File Type primitive: a file icon for 99 extensions with outline, solid, light and mono variants, and 6 sizes from 18px to 56px or any size from a Tailwind `size-*` class - [Docs](/docs/components/base/file-type).
- Each format takes its brand color, else its family's, and neutral formats such as ZIP and TXT are gray, with labels legible down to 18px - [Preview](/components/file-type/c-file-type-5).
- A custom icon on the page with `icon`, and a label badge restyled through `labelClassName` - [Docs](/docs/components/base/file-type#customization).
- `getFileType` picks the type from a file name, path, URL or MIME type, and `getFileTypeCategory` groups files by family for lists and filters - [Docs](/docs/components/base/file-type).
- 14 examples per base, taking the registry to 27 primitives - [Preview](/components/file-type).

**Data Grid grouped headers:**

- Grouped column headers merge into real `rowSpan` cells, with a rule under each group's own columns and column lines unbroken through every header row - [Docs](/docs/components/base/data-grid#grouped-headers).
- New `meta.headerColSpan` spans one header cell over adjacent columns, as wide as their sum, with one resize handle on its end edge - [Docs](/docs/components/base/data-grid#grouped-headers).
- Header cells carry `data-header-depth`, `data-header-id`, `data-group`, `data-merged` and `data-span` for styling each level - [Docs](/docs/components/base/data-grid#dom-attributes).

**Breaking changes:**

- 205 icon names changed to say what the icon draws, for example `abstract-18` is now `hourglass`, and `chevrons-down`, which drew up chevrons, is now `chevrons-up` - [Preview](/icons/preview/hourglass).
- Every old name still installs, under its old file and component name, and searching an old name on [/icons](/icons) finds the icon it became - [Preview](/icons/preview/chevrons-up).
- `slider-vertica` is merged into its identical twin `slider-vertical-outset`, and the old name installs that icon - [Preview](/icons/preview/slider-vertical-outset).
- 19 icon categories are retired and their icons moved into the new 31, for example `abstract` into `shapes`, and `grid` and `burger-menu` into `layout`; old category URLs redirect - [Preview](/icons).
- The Data Grid column window's spacer cells carry `data-col-spacer="start"` or `"end"` instead of `data-slot="data-grid-table-virtual-col-spacer"`, so retarget any CSS that styled them - [Docs](/docs/components/base/data-grid).
- Multi-level Data Grid headers render one `rowSpan` cell where empty placeholder cells used to stack above a column, so retarget CSS that styled those cells - [Docs](/docs/components/base/data-grid#grouped-headers).
- In a multi-level Data Grid header, bottom-row and merged cells hold their content in a `data-slot="data-grid-table-head-cell-band"` wrapper, so retarget selectors on a header cell's direct children - [Docs](/docs/components/base/data-grid#dom-attributes).

**New Free Components:**

- 66 new free examples across Color Picker, Emoji Picker, File Type and Stepper, taking the free catalog from 1,175 to 1,241 - [Preview](/components).
- 29 new Stepper examples, taking Stepper to 44 examples per base - [Preview](/components/stepper).
- 13 Stepper route trackers and stage bars: delivery stops, truck and sea freight routes, shipment checkpoints, and chevron and breadcrumb steps - [Preview](/components/stepper/c-stepper-30).
- 16 Stepper layouts with step cards, side rails, status lists, color bars and phase tracks, plus nested sub-steps for checks and tasks - [Preview](/components/stepper/c-stepper-43).

**New Pro Blocks:**

- 4 new App Shell blocks: a fleet protection console with a mission dialog and a docked AI assistant, a delivery fleet center with pinnable view tiles, a 3-way invoice matching queue with an AI advisor, and a whiteboard shell whose board views fold into a bottom drawer - [Preview](/blocks/application/app-shell).
- New Data Grid Advanced category with 3 analytics grids: in-cell charts, KPI rollups, a tree view, full CRUD and tabbed detail sheets - [Preview](/blocks/data-grid/advanced).
- New Charts group: the 47 chart blocks move out of Application into 8 categories by chart type, from Area and Bar to Sparkline and Status Tracker, and old chart URLs redirect - [Preview](/blocks/chart).
- App Shell is now 35 blocks and Data Grid 42, taking the Pro catalog from 629 to 636 - [Preview](/blocks).

**New Ultimate Templates:**

- Flowly - Next.js workflow automation template with a workflow canvas, an AI agent canvas and a run dashboard - [Preview](/template/flowly-app).
- The catalog is now 17 templates - [Preview](/templates).

**New Ultimate Icons:**

- Every icon has its own page with all 4 styles, size and color controls, install commands, related icons, and an FAQ that says when to pick a look-alike instead - [Preview](/icons/preview/bookmark).
- Each icon page shows the icon in real shadcn/ui components, from buttons and a dropdown menu to an input group, sidebar rows and an empty state, with the code for each - [Preview](/icons/preview/discount).
- New `double-check` icon for read receipts and delivered messages, in a set of 667 icons across 32 categories - [Preview](/icons/preview/double-check).
- New Hotel & Hospitality category with 29 icons for rooms, baths, pools, spa, dining and guest amenities - [Preview](/icons/hotel-hospitality).
- Improved drawings across the set: consistent sizing on the 24px grid and repaired duotone layers, with the 57 animated icons ported onto the new geometry - [Preview](/icons/shapes).

**Fixes & Improvements:**

- Scrolling sideways through a column-virtualized Data Grid holds 120 fps instead of 29, because a column entering view no longer restyles every cell - [Preview](/components/data-grid/c-data-grid-32).
- Data Grid Drag & Drop 1 and 2 and Dev Ops 4 no longer slow every grid on the page: their dragged-row style matched inline styles and restyled all cells on each scroll, which held a 1,000 row grid at 24 fps instead of 120 - [Preview](/blocks/data-grid/drag-drop/data-grid-drag-drop-1).
- Data Grid Grouping 2 and 3 and Analytics 2 drop an unused row style that slowed every table on the page - [Preview](/blocks/data-grid/grouping/data-grid-grouping-2).
- New `data-dragging` attribute on the Data Grid row being dragged, the hook for styling the slot it leaves - [Docs](/docs/components/base/data-grid#dom-attributes).
- With a sticky header and footer, the Data Grid's vertical scrollbar stops above the footer instead of covering the totals - [Preview](/blocks/data-grid/editing/data-grid-editing-6).
- Pin and unpin work in the column virtualization example, and its column jump stays on the named metric after a pin changes - [Preview](/components/data-grid/c-data-grid-32).
- Unpinning a Data Grid column from its header button keeps keyboard focus on that column's menu - [Docs](/docs/components/base/data-grid).
- The Data Grid's column resize line sits on the column edge instead of inside the header cell, in left-to-right and right-to-left layouts - [Preview](/components/data-grid/c-data-grid-15).
- Every icon description and keyword list was rewritten from its drawing, so search finds icons by what they show - [Preview](/icons).
- The Animated view lists only icons that really animate, counted per category, instead of switching whole categories on - [Preview](/icons/shapes).
- Icon Tile installs with one corner radius per style instead of two competing ones, so a class-sorting formatter can no longer change it - [Docs](/docs/components/base/icon-tile).

## v2.7.0 - 3 October, 2026.

**New: Shadcn Signature Pad.**

- New Signature Pad primitive: ink sized by pen pressure or drawing speed, touch and stylus input with palm rejection, undo and redo, and native form fields - [Docs](/docs/components/base/signature-pad).
- Export to PNG, JPEG, SVG or JSON, a preview part that redraws saved strokes as theme-aware SVG, and 12 examples per base - [Preview](/components/signature-pad).

**New: Shadcn Time Picker.**

- New Time Picker primitive: hour, minute, second and AM/PM columns in a popover or inline, a typable input, 12 or 24 hour clocks and a native form field - [Docs](/docs/components/base/time-picker).
- Hour, minute and second steps, min and max bounds with overnight windows, per-time disabling, localized labels and 13 examples per base, taking the registry to 24 primitives - [Preview](/components/time-picker).

**New Free Components:**

- New Cascader global search example: a category field that reopens on its current level and still searches the whole catalog, taking the Cascader to 21 examples per base - [Preview](/components/cascader).
- 26 new free examples across Signature Pad, Time Picker and Cascader, taking the free catalog from 1,149 to 1,175 - [Preview](/components).

**New Pro Blocks:**

- New Rich Text Editor category with 5 Tiptap blocks: a document editor, a page editor, a contract redline editor, live co-editing on Yjs and an AI writing assistant - [Preview](/blocks/application/rich-text-editor).
- New Whiteboard category with 2 Excalidraw blocks: a themed board with frames, templates, export and version restore, and a sprint planning board - [Preview](/blocks/application/whiteboard).
- New Dev Ops category with 6 platform console blocks: cron jobs, an audit log, deployments with a live canary, an edge firewall, SLO error budgets and data connections - [Preview](/blocks/solutions/dev-ops).
- 17 new Chart blocks for platform monitoring: cron job health, audit log event volume, deploy pipelines, firewall traffic, SLO error budgets and data sync activity - [Preview](/blocks/chart).
- 13 new Sheet blocks: cron job, SLO, data connection and firewall rule sheets, an audit event inspector, a dataset preview with masked PII, a canary rollout and a failed deploy - [Preview](/blocks/application/sheet).
- 7 new Pricing blocks: a plan comparison table, a per-seat table repriced by team size, 3 plan card sections with billing tabs, and 2 upgrade dialogs - [Preview](/blocks/marketing/pricing).
- New AI Chat block: a corner chat popup with chat history, expand and minimize controls, and attachable page context - [Preview](/blocks/ai-agents/ai-chat/ai-chat-13).
- New Data Grid Editing block: a stock reorder sheet with an on-demand filter row, switchable footer totals and range editing with undo - [Preview](/blocks/data-grid/editing/data-grid-editing-6).
- 2 new CRM blocks: a quarter forecast call workspace and a deal desk - [Preview](/blocks/solutions/crm).
- Chart is now 47 blocks, Sheet 24, Pricing 8, AI Chat 13, Data Grid Editing 6 and CRM 9, taking the Pro catalog from 575 to 629 - [Preview](/blocks).

**Fixes & Improvements:**

- Cascader `searchScope="global"` searches the whole tree from any level, and a disabled branch now disables its whole subtree: the keyboard cannot open it and its search rows stay listed but cannot be picked - [Docs](/docs/components/base/cascader#cascader).
- Opening a Cascader deep search hit under on-demand levels no longer skips the levels in between - [Docs](/docs/components/base/cascader#async-levels).
- Clicking a non-sortable Data Grid header no longer replaces the active sort, and picking an option in an in-cell select, combobox or menu no longer starts a cell selection or fires `onRowClick` - [Docs](/docs/components/base/data-grid).
- Live Data Grid column resizing no longer jitters or makes autoSize columns jump on release, and an autoSize column with no `minSize` shrinks only to its starting width - [Docs](/docs/components/base/data-grid#datagrid).
- Pinned Data Grid cells paint the card surface inside a shadcn `Card`, and loading skeletons, the last column's end padding and its resize handle follow pinning - [Preview](/components/data-grid).
- Data Grid scrollbar thumbs can be grabbed across the full track thickness, and `--data-grid-scrollbar-size` makes the scrollbars larger - [Docs](/docs/components/base/data-grid#datagridscrollarea).
- On RTL pages, the Data Grid scrollbar thumb now follows the scroll in both bases with no `DirectionProvider` needed, and the wheel over the horizontal scrollbar scrolls the grid again - [Docs](/docs/components/base/data-grid#datagridscrollarea).
- The shadcn CLI's RTL transform no longer flips Data Grid pagination and column filter spacing twice on install - [Docs](/docs/components/base/data-grid#datagridpagination).
- Data Grid column drag and drop keeps pinned columns in place, and column and row drag and drop take an `accessibility` prop for localized screen-reader text - [Docs](/docs/components/base/data-grid#datagridtablednd).
- Data Grid Drag & Drop 4 rows now move from the keyboard, a move or delete no longer closes every open folder, and touch drags reorder at a row's edge - [Preview](/blocks/data-grid/drag-drop/data-grid-drag-drop-4).
- Data Grid Editing 5 moves its column picker to a Columns toolbar button, and Settings becomes a menu of density, appearance and column options - [Preview](/blocks/data-grid/editing/data-grid-editing-5).

## v2.6.3 - 28 September, 2026.

**Breaking changes:**

- The `tag` icon drew a money bag, so it is renamed `money-bag` in all 4 styles and its animated twin: install `@reui/icons/<type>/<style>/money-bag`, and use `price-tag` for a tag shape. Files already in your project keep working - [Preview](/icons/preview/money-bag).

**Fixes & Improvements:**

- `price-tag` now ranks first in the MCP's `search_icons` for tag, label and category requests, and `money-bag` answers money and cash - [Preview](/icons/preview/price-tag).

## v2.6.2 - 24 September, 2026.

**New Pro Blocks:**

- 10 new App Shell blocks, from a sidebar-free top nav and a folder-tab workspace to security consoles with a drag-to-reorder scope tree - [Preview](/blocks/application/app-shell).
- New Compare category with 3 versus sections: a 3-column feature matrix, an emerald capability card beside a prompt-only list, and 2 step tracks across a VS rail - [Preview](/blocks/marketing/compare).
- New How It Works category with 5 blocks: 3, 4 and 5 step card grids, plus 2 tabbed walkthroughs that swap a product console per step and advance on their own - [Preview](/blocks/marketing/how-it-works).
- New Pricing category with a 4-tier pricing table: a monthly or yearly toggle with a Save 20% badge, and a seat stepper that reprices the Team plan - [Preview](/blocks/marketing/pricing/pricing-1).
- 11 new CTA blocks: WebGL Earth and Mars banners, a newsletter signup, logo marquees, an MCP integrations grid, an outcome checklist and a review rating pill - [Preview](/blocks/marketing/cta).
- New Data Grid rate card block: a cloud SKU price book with stacked discounts, commit usage bars, a list-to-net price breakdown dialog, Filters, and add, edit and delete - [Preview](/blocks/data-grid/base/data-grid-base-8).
- App Shell is now 31 blocks and CTA 17, taking the Pro catalog from 544 to 575 - [Preview](/blocks).

## v2.6.1 - 22 September, 2026.

**New: Deal Pipeline Workspace.**

- New CRM 7 Pro block: 48 deals across 12 accounts in 4 linked views, built on the Data Grid, Kanban, Event Calendar, Gantt and Filters primitives - [Preview](/blocks/solutions/crm/solution-crm-7).
- Table view groups deals by account and carries open and weighted totals on every band and in the footer, with inline cell edit - [Preview](/blocks/solutions/crm/solution-crm-7).
- Board view lanes by stage, and a drop settles the deal's probability and close date - [Preview](/blocks/solutions/crm/solution-crm-7).
- Closed Won and Closed Lost are droppable rails on the board, and locked or already-closed cards are disabled items rather than a drop the board refuses - [Preview](/blocks/solutions/crm/solution-crm-7).
- Calendar view draws the next activity and the close date as 2 switchable layers, so an overdue step reads against the month it belongs to - [Preview](/blocks/solutions/crm/solution-crm-7).
- Timeline view expands an account to its deals and rolls weighted pipeline up to the account row, where a bar covers the deal's open-to-close window and only its close end moves - [Preview](/blocks/solutions/crm/solution-crm-7).
- Search, filters and color are shared by all 4 views, while the Table and Board each keep their own grouping and the Display popover holds per-view layout - [Preview](/blocks/solutions/crm/solution-crm-7).
- Create, inline edit, drag, bulk restage, reassign and delete run from every surface through one write path, 20 steps of undo deep, with Undo on the toast - [Preview](/blocks/solutions/crm/solution-crm-7).
- The record sheet marks a deal won or lost, logs an activity and schedules the next one, clearing the next step when a stage closes the deal - [Preview](/blocks/solutions/crm/solution-crm-7).
- An account is a grouping row rather than a record, so a filter that empties a view says so instead of rendering a blank grid - [Preview](/blocks/solutions/crm/solution-crm-7).
- Solutions CRM is now 7 blocks, taking the Pro catalog to 544 - [Preview](/blocks/solutions/crm).

## v2.6.0 - 17 September, 2026.

**New Free Components:**

- New Sidebar category: 5 app shell examples covering a collapsing icon rail, a floating off-canvas inspector, docs navigation with sub-menus, menu badges with row actions, and skeleton loading - [Preview](/components/sidebar).
- New Message category: 7 chat transcript examples covering avatars, sender and delivery metadata, reply actions, shared files, grouped turns and a streaming reply - [Preview](/components/message).
- New Message Scroller category: 6 anchored transcript examples covering opening position, a reply that streams at the live edge, turn anchoring, a restored thread, loading earlier messages, and a thread navigator - [Preview](/components/message-scroller).
- New Bubble category: 7 chat bubble examples covering variants, sender alignment, grouped turns, reactions, a long reply that expands, quick replies and formatted assistant output - [Preview](/components/bubble).
- New Attachment category: 6 file chip examples covering a composer tray, an image strip, 3 sizes, every upload state and a file picker - [Preview](/components/attachment).
- New Marker category: 6 agent run log examples covering the 3 variants, tool call logs, run status, phase separators and linked rows - [Preview](/components/marker).
- New Questionnaire category: 7 guided survey examples covering multiple choice, written answers, progress, skip, validation and conditional branching - [Preview](/components/questionnaire).
- Sidebar and Message Scroller examples render in their own preview frame, so each one sizes itself against its card instead of against the page - [Preview](/components/sidebar).
- Every one of the 7 new pages links the Pro blocks built on the same primitive, and the App Shell, AI Chat, Agent Activity and Onboarding blocks link back - [Preview](/blocks).

**Fixes & Improvements:**

- The Data Grid and Alert Dialog pages pointed at `/components/toast`, which is not a page; both now link [Sonner](/components/sonner) - [Preview](/components/sonner).

## v2.5.5 - 16 September, 2026.

**Breaking changes:**

- ReUI items that merge classes now import `cn` from the `cn` package instead of your `@/lib/utils`, following shadcn upstream - [Changelog](https://ui.shadcn.com/docs/changelog).
- Any item that imports it lists `cn` in its `dependencies`, so `shadcn add` installs the package on the first such install - [Docs](/docs/registry#class-merging).
- Items already installed keep working and your `@/lib/utils` is untouched - [Docs](/docs/registry#class-merging).
- To drop `clsx` and `tailwind-merge` from your own project, run `pnpm dlx shadcn@latest migrate cn` - [Changelog](https://ui.shadcn.com/docs/changelog/2026-09-cn).
- If you had customized `cn` in `@/lib/utils`, rebuild it with `createCn` from `cn/config`; newly installed items no longer route through that file - [Docs](/docs/registry#class-merging).

**MCP server and Agent Skills:**

- Every block and `c-*` example an MCP tool returns now carries a thumbnail image, so your agent can show you the item before installing it - [Docs](/docs/mcp).
- New `get_thumbnail` tool returns the preview image itself for up to 4 items in one call, so an agent picks by looking instead of by score - [Docs](/docs/mcp).
- `get_component` returns only the API sections you name, and trims a very large API on heading boundaries, listing what it dropped - [Docs](/docs/mcp).
- `compose_page` labels every section by how well its block fits the intent, across 26 page types - [Docs](/docs/mcp).
- `search` flags a weak match and names the query terms no item mentions, instead of ranking a near miss first - [Docs](/docs/mcp).
- A free plan now sees a premium block that fits better than the free answer, as a preview with no install command - [Docs](/docs/mcp).
- 4 Agent Skills slash commands - build, add, fix and improve - run the ReUI workflow from your agent's command surface - [Docs](/docs/agent-skills).

**Fixes & Improvements:**

- Event Calendar timed views reserve a clickable strip at the end of each day column, so a press beside a full-width block creates a new event instead of doing nothing - [Docs](/docs/components/base/event-calendar).
- The strip's width is `--ec-event-gutter`, and `0px` restores edge-to-edge blocks - [Docs](/docs/components/base/event-calendar).
- Data Grid pagination moved to an adaptive window carrying the first and last page, so page 40 of 40 is one click away rather than several ellipsis steps - [Docs](/docs/components/base/data-grid#datagridpagination).
- Data Grid `moreLimit` sets how many page buttons that window shows, and the row holds a steady width as you page - [Docs](/docs/components/base/data-grid#datagridpagination).
- Cascader virtual rows froze at their first window in apps built with React Compiler, which cached the row list against a virtualizer identity that never changes - [Preview](/components/cascader).
- Filters `defaultOperator` now documents what it does: the operator a rule falls back to when its field changes, not a preselection on create - [Docs](/docs/components/base/filters).
- MCP block and example results link each item's own docs page instead of its category page - [Docs](/docs/mcp).
- Icon items declared no npm dependencies at all, so `shadcn add` installed 54 animated icons across 4 styles without the `motion` package they import - [Preview](/icons).

## v2.5.3 - 15 September, 2026.

**New Pro Blocks:**

- New Flow category with 4 node canvas blocks on React Flow: an automation workflow carrying per-step owner and last run status, an auto-laid-out agent branch tree, a dependency-ordered pipeline replay with a human approval gate, and a growth impact map whose metric links carry a correlation coefficient - [Preview](/blocks/application/flow).
- New Agent Activity category with 5 agent run blocks: an approval-gated run console, a live feed with Summary, Detailed and Raw log views, a cited research timeline, an MCP call table carrying each server's refused scope, and an outcome report with a scoped retry - [Preview](/blocks/ai-agents/agent-activity).
- New Profile 10 block: a developer API keys page with masked tokens, roll and revoke, and SDK samples across 3 tasks and 5 languages - [Preview](/blocks/application/profile).

**Fixes & Improvements:**

- 10 blocks declared fewer registry dependencies than they import, so `shadcn add` could leave a Popover, Hover Card or Toggle Group uninstalled - [Preview](/blocks).

## v2.5.2 - 1 September, 2026.

**New: Data Grid Editing API and Localization.**

- `DataGridCellSelection` gains `apiRef` with `focusCell(rowId, columnId, { edit })`, landing cell focus, DOM focus and `aria-activedescendant` together on rows still mounting - [Docs](/docs/components/base/data-grid#datagridcellselection).
- Fill handle looks via `tableLayout.cellFillHandleVariant`: the default solid dot, an Excel-style square, or a Sheets-style hollow ring on the selection corner - [Docs](/docs/components/base/data-grid#datagrid).
- `tableClassNames.rowPinned`, `rowCreate` and `cellFillHandle` override the pinned-row chrome, the add-row affordance and the fill handle - [Docs](/docs/components/base/data-grid#datagridtableclassnames).
- New `getDataGridVisibleSelectedCellCount` helper keeps a selection count consistent with the painted range - [Docs](/docs/components/base/data-grid#datagridcellselection).
- The virtual layout renders `onRowCreate` and `appendRow`, matching the standard body - [Docs](/docs/components/base/data-grid#datagridtablevirtual).
- `onCellSelectionChange` delivers a resolved selection snapshot: the focused cell, every bound, the active bound and the visible cell count - [Docs](/docs/components/base/data-grid#datagrid).
- Per-row editability: `cellEdit.editable` accepts a function of the row, locking rows across paste, fill, clear and the editors - [Docs](/docs/components/base/data-grid#datagridcellselection).
- New `invertDataGridCellsChange` helper derives the undo batch from any `onCellsChange` payload - [Docs](/docs/components/base/data-grid#datagridcellselection).
- The imperative api gains `clearSelection` and `scrollToCell`, and the add-row label is localizable via `rowCreateLabel` - [Docs](/docs/components/base/data-grid#datagridcellselection).
- Copy and cut now work from the keyboard on every platform: Cmd/Ctrl+C and X write through the async clipboard API, since browsers never fire a native copy for a focused grid - [Docs](/docs/components/base/data-grid#datagridcellselection).
- Opt-in single-click editing via `tableLayout.cellEditMode: "click"`; double-click stays the default - [Docs](/docs/components/base/data-grid#datagrid).
- The selection edge beside a pinned column is painted once, inside the cell, so browser zoom and fractional widths can no longer double it into a 2px blur - [Preview](/components/data-grid).
- In-cell controls follow the two-step gesture: the first click on an unfocused cell only focuses it, the second activates the select, date or combobox, matching editor cells - [Docs](/docs/components/base/data-grid#datagridcellselection).
- Pinned columns now show the row hover and selected tints, premixed over their opaque background - [Preview](/components/data-grid).
- Selected rows no longer draw the 2px start bar; the checkbox and row tint carry the state - [Preview](/components/data-grid).
- `i18n` on DataGrid replaces every built-in string in one place, menu items and aria labels included, with function labels for interpolated copy - [Docs](/docs/components/base/data-grid#internationalization).
- Opt-in column virtualization for `DataGridTableVirtual`: only the horizontal window of center columns renders, pinned columns stay mounted, with controlled `scrollToColumnIndex` - [Docs](/docs/components/base/data-grid#datagridtablevirtual).
- `onCellsCopy` reports every clipboard write with the copied grid and a cut flag, for toast confirmations - [Docs](/docs/components/base/data-grid#datagrid).
- `tableLayout.cellEditEnterAdvance` restores the Sheets move-down; an Enter commit now keeps focus on the edited cell by default - [Docs](/docs/components/base/data-grid#datagrid).
- `data-cell-control` marks a custom widget whose active surface is wider than its buttons, so a press anywhere on it follows the two-step gesture - [Docs](/docs/components/base/data-grid#datagridcellselection).
- 3 new examples: a localized grid with an EN / DE / JA switch, a 36-column virtualized matrix, and a server side paginated grid with a debounced search and a status filter, taking the Data Grid to 34 examples per base - [Preview](/components/data-grid).
- Server side pagination is documented end to end: pass the server total twice, as `rowCount` on `useTable` for the page buttons and as `recordCount` on `DataGrid` for the info text - [Docs](/docs/components/base/data-grid#server-side-pagination).

**New Pro Blocks:**

- New AI Agents group with 12 AI Chat blocks: copilot shells, docked and floating assistant panels, welcome screens with prompt starters, side by side model comparison, voice turns, branching threads and grounded docs support - [Preview](/blocks/ai-agents/ai-chat).
- New Data Grid Editing 5 block: a virtualized spreadsheet task grid with cell ranges, clipboard, drag-to-fill, built-in and in-cell editors, a rule-based filter builder, and an undo stack instead of a save bar - [Preview](/blocks/data-grid/editing).

**Fixes & Improvements:**

- `DataGridCellSelection`: Sheets-style chrome, with a lighter tint, a solid perimeter that tracks the drag, an unfilled anchor cell and a dashed fill marquee - [Preview](/components/data-grid).
- `DataGridCellSelection`: the perimeter's top line is clamped inside the first row, so a sticky header cannot paint over it - [Preview](/components/data-grid).
- `DataGridCellSelection`: the perimeter survives the first and last column and the last row, and the fill handle stays inside the grid - [Preview](/components/data-grid).
- `DataGridCellSelection`: the built-in editor sits exactly on the cell, so opening it no longer grows the row by 2px, and it is named after its column - [Preview](/components/data-grid).
- `DataGridCellSelection`: copy, cut, clear, paste and fill act only on visible rows, so a page-boundary range cannot write hidden ones - [Docs](/docs/components/base/data-grid#datagridcellselection).
- `DataGridCellSelection`: a fill across columns runs the target's `parse` and reports rejections, like a paste - [Docs](/docs/components/base/data-grid#datagridcellselection).
- `DataGridCellSelection`: Shift and arrows still extend a range after a modifier click on a control cell - [Docs](/docs/components/base/data-grid#datagridcellselection).
- `DataGridCellSelection`: Escape on an in-cell control returns focus to the grid, and AltGr chords type instead of selecting all - [Docs](/docs/components/base/data-grid#datagridcellselection).
- `DataGridTable`: `columnsResizeMode: "onChange"` writes widths to the table element, so a drag costs no React render per move - [Docs](/docs/components/base/data-grid#datagrid).
- `DataGridTable`: pinned header cells stay put under a sticky header, so the corner no longer scrolls away - [Preview](/components/data-grid).
- `DataGridTable`: the resize handle is its own `data-slot` span, so an end-aligned header cannot swallow the menu click - [Docs](/docs/components/base/data-grid#datagridtable).
- `DataGridTable`: `aria-rowcount` counts pinned extras and `aria-multiselectable` follows the selection mode - [Preview](/components/data-grid).
- `DataGridTableVirtual`: rows and the header row are memoized, so a scroll frame renders only what enters the window - [Docs](/docs/components/base/data-grid#datagridtablevirtual).
- `DataGrid`: `meta.autoSize` columns reflow with the container down to `minSize`, and leave a dragged width alone - [Docs](/docs/components/base/data-grid#datagrid).
- `DataGrid`: `onRowCreate` hands focus to the grid when a draft replaces it, and its click survives a multi-cell selection - [Docs](/docs/components/base/data-grid#datagrid).
- `DataGridPagination`: the page-size select no longer clips 3-digit sizes, and page buttons carry accessible names - [Docs](/docs/components/base/data-grid#datagridpagination).
- `DataGridTableRowPin`: bottom-pinned rows cast their boundary shadow upward - [Docs](/docs/components/base/data-grid#datagridtablerowpin).
- `Combobox`: chips in the spreadsheet editing example are outline badges with an avatar and a remove button - [Preview](/components/data-grid).

## v2.5.0 - 26 August, 2026.

**New: Data Grid Spreadsheet Editing.**

- Cell range selection with drag, Shift and Ctrl ranges and full keyboard navigation, opt-in via `tableLayout.cellSelection` - [Docs](/docs/components/base/data-grid#datagridcellselection).
- Clipboard copy, cut and paste with Excel and Google Sheets TSV round-trip, including bulk paste across a range - [Docs](/docs/components/base/data-grid#datagridcellselection).
- Fill handle repeats the selection down or right, with a live drag preview - [Preview](/components/data-grid).
- One batched `onCellsChange` write contract plus per-column `meta.cellEdit` parse, format and clear rules - [Docs](/docs/components/base/data-grid#datagridcellselection).
- Notion-style editing flow: built-in text and textarea cell editors via `cellEdit.control`, opened by Enter, F2, typing or double-click - [Docs](/docs/components/base/data-grid#datagridcellselection).
- Consumer editors keep the same keystrokes through `onCellEditRequest` for custom controls like selects - [Docs](/docs/components/base/data-grid#datagridcellselection).
- Full spreadsheet keyboard map: Ctrl+Arrows, Home/End, PageUp/PageDown jumps with Shift extension - [Docs](/docs/components/base/data-grid#datagridcellselection).
- ARIA grid semantics: role, row and column indexes, aria-sort, aria-selected and aria-activedescendant tracking for screen readers - [Docs](/docs/components/base/data-grid#datagridcellselection).
- Optional CRUD affordances: an `onRowCreate` add-row, `getRowStatus` row tints and `getCellStatus` corner marks - [Docs](/docs/components/base/data-grid#datagridcellselection).
- One column can absorb the resize filler strip via `meta.fillWidth`, keeping the grid full-width - [Docs](/docs/components/base/data-grid#datagridcellselection).
- New `DataGridSelectionBar` shell for bulk edits over row selection - [Docs](/docs/components/base/data-grid#datagridselectionbar).
- Works alongside sorting, pagination, resizable and pinned columns; existing grids render byte-identically with the flag off - [Docs](/docs/components/base/data-grid#datagridcellselection).

**New Free Components:**

- New spreadsheet editing example: inline editors, a team member combobox, a date picker, quick add-row and a bulk edit bar, taking the Data Grid to 31 examples per base - [Preview](/components/data-grid).

**Fixes & Improvements:**

- `DataGridTable`: cell borders no longer float against the resize filler strip when `cellBorder` meets `columnsResizable` - [Preview](/components/data-grid).
- `DataGridTable`: resize handles no longer double the header separators when `cellBorder` is on - [Preview](/components/data-grid).
- `DataGridTable`: end-pinned columns resize from their start edge, indicator on the correct side - [Preview](/components/data-grid).
- `DataGridTable`: the viewport no longer draws a browser focus outline during keyboard navigation - [Preview](/components/data-grid).
- `DataGridCellSelection`: the focused cell ring is a quiet 1px border-tone outline, and the editor keeps text exactly in place - [Preview](/components/data-grid).

## v2.4.0 - 25 August, 2026.

**New: Shadcn Code Block.**

- New Code Block primitive: Shiki highlighting, a copy button, wrap and expand controls, and per-line action groups - [Docs](/docs/components/base/code-block).
- Streams as tokens arrive, with a caret, stick-to-bottom, and markdown fence splitting for AI chat - [Docs](/docs/components/base/code-block#streaming-and-ai-sdk).
- Diffs from props or real git patches via `parseUnifiedDiff`, plus indentation-based code folding in any language - [Preview](/components/code-block).
- Server rendering with no client bundle, no WebAssembly, and no `'wasm-unsafe-eval'` in your CSP - [Docs](/docs/components/base/code-block#bundle-and-csp).
- Theming via `github-light` / `github-dark`, any shiki theme, or `--code-token-*` design tokens - [Docs](/docs/components/base/code-block#theming).
- 27 examples per base, taking the registry to 22 primitives - [Preview](/components/code-block).

**Gantt dependencies and milestones:**

- Finish-to-start dependency arrows drawn from each event's `dependencies`, off with `dependencyLines={false}` - [Docs](/docs/components/base/gantt#dependencies-and-milestones).
- Zero-duration events render as milestone diamonds - [Preview](/components/gantt).

**New Pro Blocks:**

- New AI chat App Shell block with a resizable thread rail, search palette and model picker - [Preview](/blocks/application/app-shell).

**New Ultimate Templates:**

- Filespace - Next.js cloud storage and file manager template - [Preview](/template/filespace-drive).
- Filebox - Laravel Inertia file manager and cloud storage template - [Preview](/template/filebox-drive).
- Miro - React dental practice management template - [Preview](/template/miro-clinic).
- Pulse - TanStack Start help desk template with an SLA board - [Preview](/template/pulse-helpdesk).
- The catalog is now 14 templates, joining the 10 that shipped through v2.3.0 - [Preview](/templates).

**Fixes & Improvements:**

- Component docs pages paint sooner, and their first preview reserves its height instead of growing from a spinner - [Docs](/docs).

## v2.3.0 - 19 August, 2026.

**New: Shadcn Cascader.**

- New Cascader primitive for selecting out of a tree, in 3 panel modes: drill, columns and tree - [Docs](/docs/components/base/cascader).
- Takes a nested tree or a flat list, with async levels, cursor paging and a per-request `AbortSignal` via `getChildren` - [Docs](/docs/components/base/cascader#async-levels).
- `multiple` with a `max` cap, `selectable` branches, `cascade` subtree selection, and deep search - [Preview](/components/cascader).
- `useCascaderSelection()` returns the resolved nodes, their ancestor chains, `remove` and `clear` - [Docs](/docs/components/base/cascader#usecascaderselection).
- 20 examples per base, taking the registry to 21 primitives - [Preview](/components/cascader).

**Shadcn Filters, rebuilt:**

- Filters is a ground-up replacement: the state model is now a boolean query tree, a group carrying an `and` / `or` combinator over rules and nested groups - [Docs](/docs/components/base/filters).
- New advanced condition builder via `variant="advanced"`, in a popover or inline - [Preview](/components/filters).
- Drag and drop reordering, pluggable value editors, negatable rules, and 25 operators across 6 value types - [Docs](/docs/components/base/filters).
- All 12 examples rewritten in both twins - [Preview](/components/filters).

**Breaking changes:**

- The Shadcn Filters install target moved from `components/reui/filters.tsx` to `components/reui/filters/`. Delete the old single file when upgrading - [Docs](/docs/components/base/filters).
- `filters` and `onChange` are replaced by `fields`, `query` and `onQueryChange`. `variant` changes meaning from `"solid" | "default"` to `"basic" | "advanced"` - [Docs](/docs/components/base/filters).
- Removed Filters props: `radius`, `showSearchInput`, `allowMultiple`, `collapseAddButton`, `enableShortcut`, `shortcutKey` and `shortcutLabel` - [Docs](/docs/components/base/filters).
- A copy-paste migration prompt for the whole port ships in the docs - [Docs](/docs/components/base/filters#prompt-for-the-query-tree-migration).

**New Pro Blocks:**

- 16 new marketing hero blocks - [Preview](/blocks/marketing/hero).
- Drive Explorer gained drag and drop upload, with a docked transfer panel, per-file progress, cancel and retry - [Preview](/blocks/solutions/files).

**New Ultimate Templates:**

- Cohort - Laravel HR and people management template - [Preview](/template/cohort-hr).
- Flux - Next.js AI agent console template - [Preview](/template/flux-agentops).
- Roster - React HR and people management template - [Preview](/template/roster-hr).
- Lucent - TanStack Start DevOps console template - [Preview](/template/lucent-devops).
- The catalog is now 10 templates, joining the 6 that shipped in v2.1.7 - [Preview](/templates).

**Fixes & Improvements:**

- The home page and site header got a mobile pass, with phone layouts for the hero, block browser, category grid and integrations - [Preview](/).
- Heavy component examples render in their own iframe, at most 3 booting at a time, so a 30-example page no longer queues 30 bundle evaluations - [Preview](/components/data-grid).
- A wheel gesture over a preview keeps scrolling the page once the preview has nothing left to scroll - [Preview](/blocks).
- Data Grid `sortFn: "auto"` no longer warns and silently falls back on ordinary string columns - [Docs](/docs/components/base/data-grid).
- Event Calendar drag to create shows the range being drawn, and a multi-day selection reads as 1 dashed box - [Preview](/components/event-calendar).
- `/llms.txt` is generated from the registry, so its counts and links cannot go stale - [Preview](/llms.txt).

## v2.2.0 - 5 August, 2026.

**Data Grid on TanStack Table v9:**

- TanStack Table v9 is a foundational rewrite upstream: modular tree-shakeable features, state on TanStack Store, and a much faster core row model - [Release notes](https://tanstack.com/blog/announcing-tanstack-table-v9).
- The Data Grid primitive now runs on v9. Tables are created with `useTable({ features: dataGridFeatures })`, replacing the per-table row-model wiring - [Docs](/docs/components/base/data-grid).
- New public surface: the `dataGridFeatures` bundle, plus the `DataGridFeatures`, `DataGridTableInstance`, `DataGridColumnMeta` and `DataGridLayoutProps` types - [Docs](/docs/components/base/data-grid).
- Installing the grid no longer widens TanStack's `ColumnMeta` for every other table in your app - [Docs](/docs/components/base/data-grid).
- The React Compiler opt-out is no longer the default: `"use no memo"` came out of 362 of 396 registry files - [Docs](/docs/components/base/data-grid).
- All 30 Data Grid examples and all 78 Pro blocks per base were regenerated on v9, in both twins - [Preview](/components/data-grid).

**Breaking changes:**

- Column pinning moved from `left` / `right` to `start` / `end`, covering `initialState.columnPinning`, `column.pin()`, `getIsPinned()` and the emitted `data-pinned` attributes - [Docs](/docs/components/base/data-grid).
- `DataGridProps` takes a leading `TFeatures` generic, `useDataGrid` is generic, and `VisibilityState` is now `ColumnVisibilityState` - [Docs](/docs/components/base/data-grid).
- The grid needs `@tanstack/react-table` v9. A copy-paste migration prompt ships in the docs - [Docs](/docs/components/base/data-grid#prompt-for-tanstack-table-v9-migration).

**Data Grid improvements:**

- Row drag and drop holds the other rows still and marks the destination with an indicator bar. New `dropIndicator` prop, on by default - [Preview](/components/data-grid).
- The drag clone is portalled to the body and measured to its source row, so it stays under the pointer inside fixed-position containers - [Preview](/components/data-grid).
- Columns marked `meta.autoSize` stay resizable, and a hand-dragged width survives the next viewport measurement - [Preview](/components/data-grid).
- Column resizing draws a full-height indicator, exposed as `data-slot="data-grid-table-resize-indicator"` - [Preview](/components/data-grid).

**New Pro Blocks:**

- New Files category under Solutions, opening with Drive Explorer: a full-height file manager with a folder tree rail and switchable list and grid views - [Preview](/blocks/solutions/files).

**New Ultimate Icons:**

- 76 new icons added, 638 in total across 30 categories - [Preview](/icons).

**Fixes & Improvements:**

- The Icon Tile primitive scales its corner radius with the tile, so the softer styles no longer render `xs` and `sm` as full circles - [Preview](/components/icon-tile).
- 4 new twin-parity test suites lock the grid's selection, pinning, sorting, pagination, visibility, resizing and row reordering.
- The MCP search index picked up 10 registry items that shipped but were not discoverable through search - [Docs](/docs/mcp).
- Docs pages paint their article immediately and stream the Copy Page button in behind it - [Docs](/docs).

## v2.1.8 - 2 August, 2026.

**Data Grid tree rows:**

- Tree rows in the Data Grid primitive - recursive `getSubRows` at any depth, with the `DataGridTableRowExpand` toggle supplying per-level indentation - [Preview](/components/data-grid).
- Tree rows work with every existing feature: sorting keeps subtrees attached to their parents, pinned and resizable columns keep the indent intact, and virtualization treats expanded children as ordinary rows - [Docs](/docs/components/base/data-grid).
- Cross-parent row drag and drop in tree grids, with drop indicators and depth guides through `renderRowDecoration` - [Docs](/docs/components/base/data-grid).

**New Free Components:**

- Tree rows example component - [Preview](/components/data-grid).

**New Pro Blocks:**

- 4 grouped and tree Data Grid blocks, including a multi-level bill of materials with rolled-up cost and supply risk - [Preview](/blocks/data-grid/grouping).
- New drag and drop Data Grid block - [Preview](/blocks/data-grid/drag-drop).
- 3 new Event Calendar blocks - [Preview](/blocks/application/event-calendar).
- New Gantt block - [Preview](/blocks/application/gantt).

**Fixes & Improvements:**

- MCP OAuth refresh no longer invalidates a connection when a client re-presents the token it already rotated, so headless agents stay signed in - [Docs](/docs/mcp).
- Connected apps on your account now show a disconnected connection instead of hiding it, with instructions to reconnect - [Preview](/account/mcp).

## v2.1.7 - 29 July, 2026.

**New Ultimate Templates:**

- Atlas - Next.js admin dashboard template - [Preview](/template/atlas-admin).
- Verve - Next.js CRM template - [Preview](/template/verve-crm).
- Overture - Next.js waitlist template - [Preview](/template/overture-waitlist).
- Surge - TanStack Start commerce admin template - [Preview](/template/surge-commerce).
- Tempo - TanStack Start task management template - [Preview](/template/tempo-tasks).
- Manifest - Laravel and Inertia commerce admin template - [Preview](/template/manifest-commerce).

**Primitive improvements:**

- Data Grid - [Preview](/components/data-grid).
- Event Calendar - [Preview](/components/event-calendar).
- Gantt - [Preview](/components/gantt).

**Fixes & Improvements:**

- Templates catalog with per-category pages, search, and light and dark screenshots - [Preview](/templates).

## v2.1.6 - 24 July, 2026.

**New Free Primitives:**

- New Icon Tile primitive with 5 surface variants (outline, elevated, soft, solid, frame) - [Preview](/components/icon-tile).

**New Free Components:**

- 16 Icon Tile example components - [Preview](/components/icon-tile).

## v2.1.5 - 20 July, 2026.

**New Free Primitives:**

- New Event Calendar primitive with 5 views - [Preview](/components/event-calendar).
- New Gantt primitive with day to year scales - [Preview](/components/gantt).

**New Free Components:**

- 5 Event Calendar example components - [Preview](/components/event-calendar).
- 5 Gantt example components - [Preview](/components/gantt).

**New Pro Blocks:**

- New Event Calendar block - [Preview](/blocks/application/event-calendar).
- New Gantt block - [Preview](/blocks/application/gantt).
- New editable Data Grid block - [Preview](/blocks/data-grid/editing).

**Primitive improvements:**

- Data Grid - [Preview](/components/data-grid).
- Filters - [Preview](/components/filters).
- Sortable - [Preview](/components/sortable).
- Kanban - [Preview](/components/kanban).
- Stepper - [Preview](/components/stepper).

**Fixes & Improvements:**

- MCP server authentication reliability and OAuth 2.1 compliance - [Preview](/docs/mcp).
- Simpler installation steps and a cleaner code viewer across the component docs - [Preview](/components).

## v2.1.0 - 30 June, 2026.

**ReUI Pro:**

- 485 Pro blocks across 5 groups: Application, Data Grid, Solutions, eCommerce, and Marketing - [Preview](/blocks).
- 562 Pro icons in 4 styles (Outline, Solid, Duotone, Filled), 2,248 variants in total - [Preview](/icons).

## v2.0.1 - 17 March, 2026.

**Features:**

- 20 new Input Group components added - [Preview](/components/input-group).
- 10 new Button Group components added - [Preview](/components/button-group).
- 5 new Card components added - [Preview](/components/card).
- 5 new Dropdown Menu components added - [Preview](/components/dropdown-menu).
- 6 new Data Grid components added - [Preview](/components/data-grid).
- Data Grid Tanstack Virtualization added - [Preview](/components/data-grid).
- Data Grid Row Pinning added - [Preview](/components/data-grid).

**Fixes & Improvements:**

- Sortable component improvements for Mobile devices - [Preview](/docs/components/base/sortable).
- Kanban component improvements for Mobile devices - [Preview](/docs/components/base/kanban).
- Incorrect Filters component input height in small size.. [Preview](/docs/components/base/filters).

## v1 - Legacy

- Full ReUI v1 changelog - [Preview](https://v1.reui.io/docs/changelog).
