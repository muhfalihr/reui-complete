# Access Review block

> Access review kanban board with risk badges, star confidence rating, and reviewer avatars

IAM access certification board with draggable cards and columns across Intake, Owner Review, Risk, Exception, Removal, Certified. Risk-tiered cards show request IDs and avatars. ReUI Kanban, Badge, Rating with shadcn Card. Access governance, audit.

- Type: Pro block
- Category: [Kanban Board](https://reui.io/blocks/application/kanban-board.md)
- Page: https://reui.io/blocks/application/kanban-board/kanban-board-10
- Docs (Base UI): https://reui.io/docs/components/base/kanban.md
- Docs (Radix UI): https://reui.io/docs/components/radix/kanban.md
- MCP: `get_block("kanban-board-10")`
- Built with: Avatar, Badge, Button, Card, Item, Kanban, Rating
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

Access requests with a risk tier mark, a star rating derived from that tier, a request ID, last seen time and evidence counts

## Agent notes

- Replace `INITIAL_ACCESS_REVIEWS` and `ACCESS_REVIEW_COLUMNS` in data.tsx with your certification requests
- The star rating comes from `reviewConfidenceRating`, which maps each risk tier to 2 to 5 stars, not from a stored score
- The Filters and New review buttons in `AccessReviewToolbar`, each column add button and `AddStageButton` have no click handler

## When not to use

- Escalated tickets racing a response deadline, not access to certify: use [Support Escalations](https://reui.io/blocks/application/kanban-board/kanban-board-6.md) (`get_block("kanban-board-6")`)

## Third-party libraries

- dnd kit v6: [API reference](https://dndkit.com/legacy/api-documentation/context-provider/dnd-context/), [docs](https://dndkit.com/legacy/introduction/getting-started/) (these are the Legacy docs; dndkit.com's default docs cover the newer @dnd-kit/react, a different API)
- Base UI v1: [API reference](https://base-ui.com/react/components), [docs](https://base-ui.com/react/overview/quick-start), [llms.txt](https://base-ui.com/llms.txt)

## Install

```bash
npx shadcn@latest add @reui/kanban-board-10
```

## About Kanban Board blocks

### When to use

- A full page drag and drop board with a toolbar above stage columns that show their card counts
- A board written for one workflow: bugs, deals, roadmap, support, renewals, releases, hiring or access reviews
- Stage triage where each card shows a due, risk, priority, score or progress signal without opening it

### When not to use

- A bare drag and drop board to build your own columns and cards on: use [Kanban](https://reui.io/components/kanban.md) (`get_component("kanban")`)
- A sales workspace where the deal board shares records with a table, sheet or calendar: use the [CRM blocks](https://reui.io/blocks/solutions/crm.md)
- The same work items as rows to sort, filter and page, with no stage columns: use the [Base blocks](https://reui.io/blocks/data-grid/base.md)

### Agent notes

- Board order lives in `useState` seeded from data.tsx and `onValueChange` only writes it back, so every move is lost on reload
- Filters, the create button and every other toolbar or column add button render without an `onClick` handler
- A `KanbanColumnHandle` in the column header lets users reorder stages by drag; remove it where stage order is fixed

Every ReUI item has a twin like this one; the index is https://reui.io/llms.txt. Agents with the ReUI MCP (https://reui.io/docs/mcp) get the same guidance from the getters named above.
