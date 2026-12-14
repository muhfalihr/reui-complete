# Section Tile Rail block

> Section tile rail shell with a 3x3 tile grid, workspace tabs and a status-badged robot network tree

Rail for robot, crew and event workspaces: tabs swap tile grids and trees, the rail folds to a tooltip icon strip or moves into a left Sheet under lg. ReUI Badge; shadcn Tabs, Collapsible, Sheet, DropdownMenu. Admin dashboard, device console.

- Type: Pro block
- Category: [App Shell](https://reui.io/blocks/application/app-shell.md)
- Page: https://reui.io/blocks/application/app-shell/app-shell-29
- MCP: `get_block("app-shell-29")`
- Built with: Avatar, Badge, Button, Card, Collapsible, Dropdown Menu, Input Group, Kbd, Sheet, Skeleton, Tabs, Toggle Group, Tooltip
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

A layout with no header, where Fleet, Team and Events tabs each swap the rail's section tiles and its status badged tree

## Agent notes

- Replace the `WORKSPACES` record in data.tsx, which maps each tab to its tiles, tree, tree label and default picks
- The Add section tile in `SectionTiles` has no click handler, so wire it to your create section flow
- `WorkspaceSearch` has no value or change handler, and the Cmd+F hint beside it has no key listener

## When not to use

- Panes switched inside a single page, with no app navigation around them: use [Tabs](https://reui.io/components/tabs.md) (`get_component("tabs")`)
- Account or admin pages split into members, permissions and billing panes: use the [Profile blocks](https://reui.io/blocks/application/profile.md)

## Third-party libraries

- next-themes: [API reference](https://github.com/pacocoursey/next-themes#api), [docs](https://github.com/pacocoursey/next-themes)

## Install

```bash
npx shadcn@latest add @reui/app-shell-29
```

## About App Shell blocks

### When to use

- The outer layout of a multi page product: the navigation around its content area
- Dashboards and admin consoles that switch between workspaces or projects

### When not to use

- One overview page of stats, charts and tables inside your own layout: use the [Dashboard blocks](https://reui.io/blocks/application/dashboard.md)
- A top bar on its own, above a page layout you already have: use the [Navbar blocks](https://reui.io/blocks/application/navbar.md)

### Agent notes

- Shells that switch themes call `useTheme` from next-themes, so the app must mount the next-themes ThemeProvider

Every ReUI item has a twin like this one; the index is https://reui.io/llms.txt. Agents with the ReUI MCP (https://reui.io/docs/mcp) get the same guidance from the getters named above.
