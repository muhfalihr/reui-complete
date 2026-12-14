# ReUI catalog: what exists and where it lives here

Counts are what reui.io published when this skill was built (2026-12-12). `node scripts/reui.mjs stats` (commands in this file run from the skill's folder) prints the same numbers; https://reui.io/llms.txt shows what ReUI lists today.

## Totals

| Type | Count | Free? | In this skill |
| ---- | ----- | ----- | ------------- |
| ReUI components | 28 | yes | API docs in both bases, source, category guide |
| Examples (`c-*`) | 1265 | yes (MIT) | guide, source in both bases, search index |
| Blocks | 687 | Pro | name, description, guidance, install command - no source |
| Icons | 667 | Ultimate | name and category only - no artwork |
| Templates | 24 | Ultimate | name, description, FAQ - no source |

## Components (28)

"Examples" counts the `c-*` examples filed under the component's own category; "Used in" counts every example built on it.

| Component | Examples | Used in | API docs | Source | What it is |
| --------- | -------- | ------- | -------- | ------ | ---------- |
| `alert` | 20 | 29 | base + radix | yes | Displays a callout for user attention, such as a success message, warning, or error. |
| `autocomplete` | 12 | 12 | base + radix | yes | An input that suggests options as you type. |
| `badge` | 25 | 198 | base + radix | yes | Badges are used to highlight items, notify users, or display statuses. |
| `cascader` | 21 | 21 | base + radix | yes | A nested multi-level combobox with drill-down navigation, breadcrumbs, search and custom rows. |
| `code-block` | 27 | 37 | base + radix | yes | A shadcn code block with Shiki syntax highlighting, streaming, diffs, code folding and per-line interaction for AI chat and agent UIs. |
| `color-picker` | 15 | 15 | base + radix | yes | A shadcn color picker with a saturation area, hue, opacity and channel sliders, a hue wheel, HEX, RGB, HSL, HSB and OKLCH fields, swatches and an eye dropper. |
| `data-grid` | 34 | 37 | base + radix | yes | A powerful TanStack Table v9 data grid with sorting, filtering, pagination, footer rows, drag-and-drop, row and column virtualization, infinite scroll, row pinning, tree rows, spreadsheet-style cell selection with clipboard and inline editing, and localized labels through one i18n prop. |
| `date-selector` | 4 | 4 | base + radix | yes | A universal date selector component with multiple period types, filter modes, and flexible display options. |
| `emoji-picker` | 8 | 8 | base + radix | yes | A shadcn emoji picker with search, shortcodes, skin tones, frequently used and custom emoji, a category bar, a virtualized grid, 28 data languages and form fields. |
| `event-calendar` | 5 | 5 | base + radix | yes | A headless-first event calendar with month, week, day, N-day and agenda views, drag-and-drop scheduling, recurring events, time zones, and an external CRUD contract. |
| `file-type` | 15 | 15 | base + radix | yes | A shadcn file type icon in brand and family colors, outline, solid, light and mono variants, 6 sizes and resolution from a file name, path, URL or MIME type. |
| `file-upload` | 10 | 10 | base + radix | yes | Open-source shadcn file upload components for drag-and-drop uploads, multi-file flows, and upload progress. |
| `filters` | 12 | 12 | base + radix | yes | A stepped filter builder with nested attributes, popover value editors and a boolean query tree. |
| `frame` | 19 | 71 | base + radix | yes | Displays related content in a structured frame. |
| `gantt` | 8 | 8 | base + radix | yes | A headless-first gantt with split tree and timeline panes, day to year scales, zoom, drag and resize scheduling, progress, summary rollups, and an external CRUD contract. |
| `icon-stack` | 6 | 7 | base + radix | yes | Shadcn Icon Stack for isometric icons, layered icon illustrations, and empty-state visuals. |
| `icon-tile` | 17 | 28 | base + radix | yes | Shadcn Icon Tile that wraps an icon in a consistent square surface for list rows, feature cards, and empty states. |
| `kanban` | 6 | 6 | base + radix | yes | A drag-and-drop kanban component designed for seamless item organization across customizable columns. |
| `number-field` | 6 | 6 | base + radix | yes | A numeric input element with increment and decrement buttons, and a scrub area. |
| `phone-input` | 8 | 8 | base + radix | yes | A phone number input component with country selection and validation. |
| `rating` | 9 | 9 | base + radix | yes | A customizable star rating component that supports read-only display and interactive input modes. |
| `scrollspy` | 2 | 2 | base + radix | yes | Dynamically highlights navigation to indicate current visible section in viewport during page scroll |
| `signature-pad` | 12 | 12 | base + radix | yes | A shadcn signature pad with pressure and speed sized ink, touch and stylus input, undo and redo, native form fields and PNG, JPEG, SVG or JSON export. |
| `sortable` | 8 | 9 | base + radix | yes | A drag-and-drop sortable component designed for seamless item reordering with vertical, grid, and nested layouts. |
| `stepper` | 44 | 44 | base + radix | yes | A step-by-step process for users to navigate through a series of steps. |
| `time-picker` | 13 | 13 | base + radix | yes | A shadcn time picker with hour, minute, second and AM/PM columns in a popover or inline, text entry, steps, time bounds, form fields and i18n labels. |
| `timeline` | 12 | 12 | base + radix | yes | A visual representation of events in chronological order. |
| `tree` | 7 | 9 | base + radix | yes | A customizable tree component for React. |

The first-try contract of each one (required props, shape, the one gotcha) is in [../rules/components.md](../rules/components.md); the full reference is the file under `references/api/`, best read through `node scripts/reui.mjs api <component>`.

## Example categories (87)

| Category | Examples | Category | Examples |
| -------- | -------- | -------- | -------- |
| [accordion](categories/accordion.md) | 11 | [item](categories/item.md) | 12 |
| [alert](categories/alert.md) | 20 | [kanban](categories/kanban.md) | 6 |
| [alert-dialog](categories/alert-dialog.md) | 14 | [kbd](categories/kbd.md) | 6 |
| [aspect-ratio](categories/aspect-ratio.md) | 8 | [label](categories/label.md) | 13 |
| [attachment](categories/attachment.md) | 6 | [marker](categories/marker.md) | 6 |
| [autocomplete](categories/autocomplete.md) | 12 | [menubar](categories/menubar.md) | 5 |
| [avatar](categories/avatar.md) | 35 | [message](categories/message.md) | 7 |
| [badge](categories/badge.md) | 25 | [message-scroller](categories/message-scroller.md) | 6 |
| [breadcrumb](categories/breadcrumb.md) | 15 | [native-select](categories/native-select.md) | 6 |
| [bubble](categories/bubble.md) | 7 | [navigation-menu](categories/navigation-menu.md) | 4 |
| [button](categories/button.md) | 61 | [number-field](categories/number-field.md) | 6 |
| [button-group](categories/button-group.md) | 57 | [pagination](categories/pagination.md) | 15 |
| [calendar](categories/calendar.md) | 30 | [phone-input](categories/phone-input.md) | 8 |
| [card](categories/card.md) | 18 | [popover](categories/popover.md) | 11 |
| [carousel](categories/carousel.md) | 11 | [progress](categories/progress.md) | 8 |
| [cascader](categories/cascader.md) | 21 | [questionnaire](categories/questionnaire.md) | 7 |
| [chart](categories/chart.md) | 25 | [radio-group](categories/radio-group.md) | 17 |
| [checkbox](categories/checkbox.md) | 22 | [rating](categories/rating.md) | 9 |
| [code-block](categories/code-block.md) | 27 | [resizable](categories/resizable.md) | 10 |
| [collapsible](categories/collapsible.md) | 10 | [scroll-area](categories/scroll-area.md) | 5 |
| [color-picker](categories/color-picker.md) | 15 | [scrollspy](categories/scrollspy.md) | 2 |
| [combobox](categories/combobox.md) | 28 | [select](categories/select.md) | 33 |
| [command](categories/command.md) | 8 | [separator](categories/separator.md) | 6 |
| [context-menu](categories/context-menu.md) | 10 | [sheet](categories/sheet.md) | 4 |
| [data-grid](categories/data-grid.md) | 34 | [sidebar](categories/sidebar.md) | 5 |
| [date-selector](categories/date-selector.md) | 4 | [signature-pad](categories/signature-pad.md) | 12 |
| [dialog](categories/dialog.md) | 10 | [skeleton](categories/skeleton.md) | 10 |
| [drawer](categories/drawer.md) | 5 | [slider](categories/slider.md) | 12 |
| [dropdown-menu](categories/dropdown-menu.md) | 18 | [sonner](categories/sonner.md) | 21 |
| [emoji-picker](categories/emoji-picker.md) | 8 | [sortable](categories/sortable.md) | 8 |
| [empty](categories/empty.md) | 20 | [spinner](categories/spinner.md) | 12 |
| [event-calendar](categories/event-calendar.md) | 5 | [stepper](categories/stepper.md) | 44 |
| [field](categories/field.md) | 11 | [switch](categories/switch.md) | 14 |
| [file-type](categories/file-type.md) | 15 | [table](categories/table.md) | 17 |
| [file-upload](categories/file-upload.md) | 10 | [tabs](categories/tabs.md) | 9 |
| [filters](categories/filters.md) | 12 | [textarea](categories/textarea.md) | 6 |
| [frame](categories/frame.md) | 19 | [time-picker](categories/time-picker.md) | 13 |
| [gantt](categories/gantt.md) | 8 | [timeline](categories/timeline.md) | 12 |
| [hover-card](categories/hover-card.md) | 8 | [toggle](categories/toggle.md) | 14 |
| [icon-stack](categories/icon-stack.md) | 6 | [toggle-group](categories/toggle-group.md) | 16 |
| [icon-tile](categories/icon-tile.md) | 17 | [tooltip](categories/tooltip.md) | 16 |
| [input](categories/input.md) | 31 | [trace](categories/trace.md) | 22 |
| [input-group](categories/input-group.md) | 40 | [tree](categories/tree.md) | 7 |
| [input-otp](categories/input-otp.md) | 6 |  |  |

## Block groups (687 blocks in 79 categories)

| Group | Categories | Blocks |
| ------ | ---------- | ------ |
| application | 23 | 305 |
| ecommerce | 13 | 87 |
| solutions | 13 | 82 |
| chart | 10 | 54 |
| data-grid | 9 | 70 |
| marketing | 8 | 67 |
| ai-agents | 3 | 22 |

| Category | Blocks | Category | Blocks |
| -------- | ------ | -------- | ------ |
| [ai-agents/agent-activity](blocks/ai-agents/agent-activity.md) | 5 | [data-grid/editing](blocks/data-grid/editing.md) | 6 |
| [ai-agents/ai-chat](blocks/ai-agents/ai-chat.md) | 13 | [data-grid/expansion](blocks/data-grid/expansion.md) | 3 |
| [ai-agents/ai-usage](blocks/ai-agents/ai-usage.md) | 4 | [data-grid/filtering](blocks/data-grid/filtering.md) | 4 |
| [application/app-shell](blocks/application/app-shell.md) | 36 | [data-grid/grouping](blocks/data-grid/grouping.md) | 7 |
| [application/auth](blocks/application/auth.md) | 20 | [data-grid/virtualization](blocks/data-grid/virtualization.md) | 2 |
| [application/card](blocks/application/card.md) | 43 | [ecommerce/category-card](blocks/ecommerce/category-card.md) | 6 |
| [application/dashboard](blocks/application/dashboard.md) | 8 | [ecommerce/checkout](blocks/ecommerce/checkout.md) | 7 |
| [application/dialog](blocks/application/dialog.md) | 15 | [ecommerce/comparison](blocks/ecommerce/comparison.md) | 6 |
| [application/empty-state](blocks/application/empty-state.md) | 14 | [ecommerce/coupon](blocks/ecommerce/coupon.md) | 6 |
| [application/event-calendar](blocks/application/event-calendar.md) | 6 | [ecommerce/filter-sidebar](blocks/ecommerce/filter-sidebar.md) | 7 |
| [application/flow](blocks/application/flow.md) | 4 | [ecommerce/product-card](blocks/ecommerce/product-card.md) | 10 |
| [application/form](blocks/application/form.md) | 12 | [ecommerce/product-detail](blocks/ecommerce/product-detail.md) | 6 |
| [application/gantt](blocks/application/gantt.md) | 4 | [ecommerce/product-grid](blocks/ecommerce/product-grid.md) | 6 |
| [application/kanban-board](blocks/application/kanban-board.md) | 10 | [ecommerce/receipt](blocks/ecommerce/receipt.md) | 6 |
| [application/list](blocks/application/list.md) | 11 | [ecommerce/review](blocks/ecommerce/review.md) | 6 |
| [application/navbar](blocks/application/navbar.md) | 13 | [ecommerce/shop-hero](blocks/ecommerce/shop-hero.md) | 8 |
| [application/onboarding](blocks/application/onboarding.md) | 9 | [ecommerce/shopping-cart](blocks/ecommerce/shopping-cart.md) | 7 |
| [application/profile](blocks/application/profile.md) | 10 | [ecommerce/wishlist](blocks/ecommerce/wishlist.md) | 6 |
| [application/rich-text-editor](blocks/application/rich-text-editor.md) | 5 | [marketing/blog](blocks/marketing/blog.md) | 6 |
| [application/schedule](blocks/application/schedule.md) | 10 | [marketing/compare](blocks/marketing/compare.md) | 3 |
| [application/settings](blocks/application/settings.md) | 16 | [marketing/contact](blocks/marketing/contact.md) | 6 |
| [application/sheet](blocks/application/sheet.md) | 24 | [marketing/cta](blocks/marketing/cta.md) | 17 |
| [application/stats](blocks/application/stats.md) | 17 | [marketing/faq](blocks/marketing/faq.md) | 6 |
| [application/timeline](blocks/application/timeline.md) | 9 | [marketing/hero](blocks/marketing/hero.md) | 16 |
| [application/whiteboard](blocks/application/whiteboard.md) | 2 | [marketing/how-it-works](blocks/marketing/how-it-works.md) | 5 |
| [application/wizard](blocks/application/wizard.md) | 7 | [marketing/pricing](blocks/marketing/pricing.md) | 8 |
| [chart/area-chart](blocks/chart/area-chart.md) | 4 | [solutions/agents](blocks/solutions/agents.md) | 10 |
| [chart/bar-chart](blocks/chart/bar-chart.md) | 12 | [solutions/ai-ops](blocks/solutions/ai-ops.md) | 9 |
| [chart/composed-chart](blocks/chart/composed-chart.md) | 6 | [solutions/analytics](blocks/solutions/analytics.md) | 9 |
| [chart/line-chart](blocks/chart/line-chart.md) | 6 | [solutions/billing](blocks/solutions/billing.md) | 10 |
| [chart/pie-chart](blocks/chart/pie-chart.md) | 3 | [solutions/bookings](blocks/solutions/bookings.md) | 4 |
| [chart/radial-chart](blocks/chart/radial-chart.md) | 3 | [solutions/crm](blocks/solutions/crm.md) | 9 |
| [chart/sankey-chart](blocks/chart/sankey-chart.md) | 3 | [solutions/dev-ops](blocks/solutions/dev-ops.md) | 6 |
| [chart/slope-chart](blocks/chart/slope-chart.md) | 2 | [solutions/digital-twin](blocks/solutions/digital-twin.md) | 2 |
| [chart/sparkline](blocks/chart/sparkline.md) | 11 | [solutions/files](blocks/solutions/files.md) | 1 |
| [chart/status-tracker](blocks/chart/status-tracker.md) | 4 | [solutions/inventory](blocks/solutions/inventory.md) | 11 |
| [data-grid/advanced](blocks/data-grid/advanced.md) | 30 | [solutions/map](blocks/solutions/map.md) | 1 |
| [data-grid/base](blocks/data-grid/base.md) | 9 | [solutions/travel](blocks/solutions/travel.md) | 2 |
| [data-grid/columns](blocks/data-grid/columns.md) | 5 | [solutions/users](blocks/solutions/users.md) | 8 |
| [data-grid/drag-drop](blocks/data-grid/drag-drop.md) | 4 |  |  |

## Icon categories (32 categories, 667 icons)

- **arrows** (58)
- **actions** (54)
- **brands** (49)
- **layout** (47)
- **files** (45)
- **shapes** (38)
- **hotel-hospitality** (29)
- **charts** (25)
- **security** (20)
- **alerts** (18)
- **communication** (18)
- **devices** (18)
- **text** (17)
- **time** (16)
- **crypto** (15)
- **emoji** (15)
- **network** (15)
- **commerce** (14)
- **design** (14)
- **maps** (14)
- **media** (14)
- **shipping** (14)
- **finance** (13)
- **controls** (12)
- **education** (11)
- **health** (11)
- **transport** (10)
- **development** (9)
- **users** (9)
- **weather** (9)
- **business** (8)
- **nature** (8)

Icons come in 4 styles (outline, solid, duotone, filled); some also have a hover-animated variant. `node scripts/reui.mjs search "<concept>" --type icon` finds names.

## Templates (24)

| Template | Category | Stack | What it is |
| -------- | -------- | ----- | ---------- |
| [Atlas](https://reui.io/template/atlas-admin) | Dashboard | Base UI, Next.js, React, Recharts, Tailwind CSS, TanStack Table, TypeScript | Next.js 16 admin dashboard template: user directory, roles matrix, access requests, audit log, billing, deals and reports. 18 screens, frontend only. |
| [Cohort](https://reui.io/template/cohort-hr) | SaaS | Base UI, Inertia.js, Laravel, Pest, React, Recharts, SQLite, Tailwind CSS, TanStack Table, TypeScript, Vite | Laravel 13 and Inertia HR template with a real Eloquent backend: directory, leave calendar, timesheets, hiring board and approvals. Sample company seeded. |
| [Echo](https://reui.io/template/echo-chat) | SaaS | Base UI, Next.js, React, React Hook Form, Shiki, Tailwind CSS, TypeScript, Vitest, Zod, pdf.js | A Next.js 16 AI chat template: addressable conversations, a file panel that docks beside the transcript, projects and scheduled tasks. No API keys. |
| [Filebox](https://reui.io/template/filebox-drive) | SaaS | Base UI, Inertia.js, Laravel, Pest, React, SQLite, Tailwind CSS, TanStack Table, TypeScript, Vite, pdf.js | Laravel 13 and Inertia cloud storage template: folders, uploads, inherited sharing, revisions and a bin that survive a reload, behind Fortify sign-in. |
| [Filespace](https://reui.io/template/filespace-drive) | SaaS | Base UI, Next.js, React, Tailwind CSS, TanStack Table, TypeScript, Vitest, pdf.js | A Next.js 16 cloud storage and file manager template: folder tree, upload, inherited sharing, and previews that parse the real file. No backend needed. |
| [Flowly](https://reui.io/template/flowly-app) | Dashboard | Base UI, Motion, Next.js, React, React Flow, React Hook Form, Recharts, Tailwind CSS, TanStack Table, TypeScript, Vitest, Zod | Next.js 16 workflow automation template: a drag and drop step canvas, an AI agent builder, a run dashboard and ten settings sections. No API keys. |
| [Flux](https://reui.io/template/flux-agentops) | Dashboard | Base UI, Next.js, React, React Hook Form, Recharts, Tailwind CSS, TanStack Query, TanStack Table, TypeScript, Vitest, Zod | Next.js 16 AI agent console template: run queue, step traces, approvals, a tool matrix, evals and token spend. Base UI, typed fixtures, no keys. |
| [Golf Robot Fleet](https://reui.io/template/golf-robot-fleet) | Dashboard | Base UI, Hugeicons, Next.js, React, Tailwind CSS, TypeScript, shadcn/ui | Next.js golf club management template: tee sheet, members and handicaps, events, pro shop, robot deliveries and a course painted in code. Dark only, mock data. |
| [Limelight](https://reui.io/template/limelight-landing) | Landing | Base UI, Motion, Next.js, React, Tailwind CSS, TypeScript, Zod, shadcn/ui | Next.js 16 SaaS marketing site template on Base UI: a themed console drawn in markup, a four-cue product tour, and a bot-screened contact API route. |
| [Lucent](https://reui.io/template/lucent-devops) | Dashboard | Base UI, Heroicons, React, Recharts, Tailwind CSS, TanStack Router, TanStack Start, TanStack Table, TypeScript, Vite, shadcn/ui | TanStack Start DevOps console template with 18 pages: deployments, pipelines, traces, alerts, incidents and an on-call rota. No backend, no API keys. |
| [Manifest](https://reui.io/template/manifest-commerce) | E-commerce | Base UI, Inertia.js, Laravel, Pest, React, SQLite, Tailwind CSS, TanStack Table, TypeScript, Vite | Laravel 13 and Inertia commerce admin template: orders, catalog, inventory, promotions and analytics on real Eloquent tables, with SQLite and a Pest suite. |
| [Margin](https://reui.io/template/margin-finance) | Dashboard | Base UI, Next.js, React, React Hook Form, Recharts, Shiki, Tailwind CSS, TanStack Table, TypeScript, Vitest, Zod, dnd-kit, shadcn/ui | Next.js finance dashboard template: P&L, budgets, scenarios, cash flow, receivables, a ledger and approval rules, on seeded demo data. No backend or API keys. |
| [Merchant](https://reui.io/template/merchant-retail) | Dashboard | Base UI, React, Recharts, Tailwind CSS, TanStack Router, TanStack Start, TanStack Table, TypeScript, Vite, Vitest, dnd-kit, shadcn/ui | Retail planning template on TanStack Start: stock by SKU, sales and margin, forecast, open-to-buy, supplier orders, store P&L, promos. Sample data, no API keys. |
| [Mesh](https://reui.io/template/mesh-whiteboard) | SaaS | Base UI, Excalidraw, Motion, React, Recharts, Tailwind CSS, TanStack Router, TanStack Start, Tiptap, TypeScript, Vite, Vitest, dnd-kit, shadcn/ui | React whiteboard template on TanStack Start: an Excalidraw canvas with AI actions, Tiptap docs, a kanban board and templates. No backend, no keys. |
| [Miro](https://reui.io/template/miro-clinic) | SaaS | Base UI, React, React Hook Form, React Router, Recharts, Tailwind CSS, TanStack Table, TypeScript, Vite, Vitest, Zod, dnd-kit | React dental practice management template: chair board, week planner, patient directory, and invoices derived from the diary. Vite 8 SPA, no backend. |
| [Overture](https://reui.io/template/overture-waitlist) | Landing | Motion, Next.js, Radix UI, React, Tailwind CSS, TypeScript, Zod | Next.js 16 waitlist template: a dark one-page landing, an animated screenshot marquee, and a signup API that validates, screens bots and rate limits. |
| [Pulse](https://reui.io/template/pulse-helpdesk) | SaaS | Base UI, Motion, React, Recharts, Tailwind CSS, TanStack Router, TanStack Start, TanStack Table, TypeScript, Vite, dnd-kit, shadcn/ui | TanStack Start help desk template: a six column SLA ticket board, escalation queue, contacts, knowledge base and agent scorecard. No backend, no keys. |
| [Robot Fleet](https://reui.io/template/robot-fleet) | Dashboard | Base UI, Hugeicons, MapLibre GL, Next.js, PMTiles, React, Tailwind CSS, TypeScript, shadcn/ui | Next.js robot fleet management template: robots you can pause or recall, missions, a 3D MapLibre map and maintenance. Fixture data, no API keys or tile server. |
| [Roster](https://reui.io/template/roster-hr) | SaaS | Base UI, React, React Router, Recharts, Tailwind CSS, TanStack Table, TypeScript, Vite | React HR template on Vite: employee directory, time off calendar, timesheets, hiring board and approvals. No backend, changes stay in the browser. |
| [Signal](https://reui.io/template/signal-analytics) | Dashboard | Base UI, React, React Flow, React Hook Form, Recharts, Tailwind CSS, TanStack Router, TanStack Start, TanStack Table, TypeScript, Vite, Vitest, Zod, shadcn/ui | TanStack Start product analytics template: funnels, retention, feature adoption, a North Star map and KPI scorecard. In-memory demo data, no API keys. |
| [Strata](https://reui.io/template/strata-observability) | Dashboard | Base UI, Motion, Next.js, React, React Hook Form, Recharts, Shiki, Tailwind CSS, TanStack Query, TanStack Table, TypeScript, Vitest, Zod, shadcn/ui | Next.js observability dashboard template: SLO error budgets, monitors, logs, releases, a deploy board and on-call. Mock data layer, no API keys. |
| [Surge](https://reui.io/template/surge-commerce) | E-commerce | Base UI, React, Recharts, Tailwind CSS, TanStack Query, TanStack Router, TanStack Start, TanStack Table, TypeScript, Vite, shadcn/ui | TanStack Start commerce admin template. Orders, inventory and purchase orders with real stock movements, on a typed data layer you point at your own API. |
| [Tempo](https://reui.io/template/tempo-tasks) | Dashboard | Base UI, React, React Hook Form, Recharts, Tailwind CSS, TanStack Start, TanStack Table, TypeScript, Vite, Vitest, Zod, dnd-kit | TanStack Start task management template: kanban board, gantt timeline, event calendar and a sub-issue task grid. Nine pages, 1,370 tests, frontend only. |
| [Verve](https://reui.io/template/verve-crm) | SaaS | Base UI, Next.js, React, Recharts, Tailwind CSS, TanStack Table, TypeScript, shadcn/ui | Next.js 16 CRM template with a drag-and-drop deal board, a forecast computed from it, quotes priced from the catalog, and 30 routes. No backend needed. |
