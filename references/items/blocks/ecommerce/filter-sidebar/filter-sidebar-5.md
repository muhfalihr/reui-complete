# Slide-Out Filters block

> Slide-Out Ecommerce Product Filter Panel with Active Filter Chips

Slide-out filter panel for ecommerce catalogs: departments, categories, materials, brands, colors, sizes, price slider, rating tiers, in-stock toggle, facet counts, removable chips, clear-all. ReUI Badge, Rating; shadcn Sheet, Slider. Faceted search.

- Type: Pro block
- Category: [Filter Sidebar](https://reui.io/blocks/ecommerce/filter-sidebar.md)
- Page: https://reui.io/blocks/ecommerce/filter-sidebar/filter-sidebar-5
- MCP: `get_block("filter-sidebar-5")`
- Built with: Badge, Button, Checkbox, Label, Radio Group, Rating, Scroll Area, Separator, Sheet, Slider, Switch
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

A right side Sheet behind a Filters button that shows the active count, with a scrolling body between pinned header and footer

## Agent notes

- `open` starts `true` so the Sheet renders on first paint; start it `false` and let the Filters `SheetTrigger` open it
- The Apply filters `Button` has no `onClick`, so it neither queries nor closes the Sheet; call `setOpen` there
- Sample facets sit in `DEPARTMENTS`, `CATEGORIES`, `MATERIALS`, `BRANDS`, `COLORS`, `SIZES` and `RATINGS`; only 3 checkbox lists show a fixed `count`

## When not to use

- Rules built as field, operator and value chips above a table of results: use [Filters](https://reui.io/components/filters.md) (`get_component("filters")`)
- A side panel that edits one record or form rather than catalog facets: use [Sheet](https://reui.io/components/sheet.md) (`get_component("sheet")`)

## Install

```bash
npx shadcn@latest add @reui/filter-sidebar-5
```

## About Filter Sidebar blocks

### When to use

- A shop listing facet panel: category and brand counts, a price range, color swatches and size buttons
- Apparel catalogs narrowed further by department, material, star rating, stock or sale status
- Long facet lists folded into accordion sections, or moved into a side Sheet behind a Filters button

### When not to use

- A navigation sidebar of page links and a user menu around every screen of a product: use the [App Shell blocks](https://reui.io/blocks/application/app-shell.md)
- A chip row of field, operator and value rules over results you already render: use [Filters](https://reui.io/components/filters.md) (`get_component("filters")`)
- A back office records table that staff narrow by column, status or search: use the [Filtering blocks](https://reui.io/blocks/data-grid/filtering.md)

### Agent notes

- Replace `CATEGORIES`, `BRANDS`, `COLORS`, `SIZES` and `PRICE_MAX` with your catalog; each facet `count` is a fixed number that never recounts
- `FilterSidebar` takes no props and the Apply filters `Button` has no `onClick`; lift its `useState` facets out to query your products
- Each block opens with demo picks such as `outerwear`, `northline`, `black` and a 40 to 180 `priceRange` already set; start them empty

Every ReUI item has a twin like this one; the index is https://reui.io/llms.txt. Agents with the ReUI MCP (https://reui.io/docs/mcp) get the same guidance from the getters named above.
