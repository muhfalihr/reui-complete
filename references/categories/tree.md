# Shadcn Tree

> Open-source shadcn tree components for file explorers, nested navigation, and hierarchical data.

- Type: ReUI component, free
- Page: https://reui.io/components/tree
- Docs (Base UI): https://reui.io/docs/components/base/tree.md
- Docs (Radix UI): https://reui.io/docs/components/radix/tree.md
- MCP: `get_component("tree")`, then `get_examples("tree")`
- Examples: 7

## When to use

- Folder and file explorers for a code project, a workspace or a document store
- Record hierarchies such as CRM accounts and contacts, or an org chart of who reports to whom
- Role permission editors grouped by area, where each action is ticked on or off

## When not to use

- A whole drive page with a folder rail beside a listing of the open folder: use the [Files blocks](https://reui.io/blocks/solutions/files.md)
- Folder rows with size and item count columns that move into other folders by pointer: use the [Drag & Drop blocks](https://reui.io/blocks/data-grid/drag-drop.md)
- A pick of one value from a nested list, made inside a popup: use [Cascader](https://reui.io/components/cascader.md) (`get_component("cascader")`)

## Agent notes

- `syncDataLoaderFeature` throws when `getItem` returns nothing or a promise, so children fetched from a server need the async data loader feature
- The `rootItemId` record is never drawn, so its children form the top level and its own name stays hidden
- After adding, moving or removing records behind `dataLoader`, call rebuildTree on `tree`, or the rows keep the old structure

## Third-party libraries

- Headless Tree v1: [API reference](https://headless-tree.lukasbach.com/api/core/), [docs](https://headless-tree.lukasbach.com/getstarted/)
- Base UI v1: [API reference](https://base-ui.com/react/components), [docs](https://base-ui.com/react/overview/quick-start), [llms.txt](https://base-ui.com/llms.txt), through the Base UI twin
- Radix UI v1: [docs](https://www.radix-ui.com/primitives/docs/overview/getting-started), through the Radix UI twin

## Examples

- [Basic](https://reui.io/components/tree/c-tree-1.md): Basic tree.. Best for the bare pattern with nothing added: chevron toggles and text only rows over a CRM outline of leads and accounts.
- [Indent Lines](https://reui.io/components/tree/c-tree-2.md): Tree with indented lines.. Best for thin vertical guide lines at each indent step behind plain text rows, painted by one gradient on the root.
- [Folder File Icons](https://reui.io/components/tree/c-tree-3.md): Tree with custom indent.. Best for guide lines with a folder glyph that turns into an open folder on expand and a file glyph on every leaf.
- [Plus Minus Toggles](https://reui.io/components/tree/c-tree-4.md): Tree with custom indent.. Best for plus and minus marks on folders in place of chevrons, over guide lines and open or closed folder glyphs.
- [File Explorer](https://reui.io/components/tree/c-tree-5.md): File explorer tree with type icons. Best for a code project outline with a colored glyph per file type: amber folders, blue code files, purple stylesheets and yellow JSON.
- [Org Chart](https://reui.io/components/tree/c-tree-6.md): Organization chart tree with avatars. Best for people rows with a photo, name and job title under their manager, nested at a wider 24px step.
- [Permissions](https://reui.io/components/tree/c-tree-7.md): Permissions tree with checkboxes. Best for role access grouped by area with a checkbox on each action row, plus and minus toggles and 5 grants on load.

Every ReUI item has a twin like this one; the index is https://reui.io/llms.txt. Agents with the ReUI MCP (https://reui.io/docs/mcp) get the same guidance from the getters named above.
