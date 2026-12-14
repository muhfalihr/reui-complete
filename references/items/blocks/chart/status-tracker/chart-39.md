# Deploy History block

> Pipeline runs list with segmented stage meters, an environment filter and a New deploy dialog

A deploy history list in a Frame where each run shows its service, version, environment and status Badge beside a 6-segment stage meter. A filter, a New deploy Dialog and CSV or JSON export sit in the header. HoverCard stage breakdowns. CI/CD.

- Type: Pro block
- Category: [Status Tracker](https://reui.io/blocks/chart/status-tracker.md)
- Page: https://reui.io/blocks/chart/status-tracker/chart-39
- MCP: `get_block("chart-39")`
- Built with: Badge, Button, Dialog, Dropdown Menu, Empty, Field, Frame, Hover Card, Icon Tile, Item, Select, Separator, Spinner, Switch, Toggle Group
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

A deploy history list with ticking stage meters, an environment filter with counts, a New deploy form dialog and CSV or JSON export

## Agent notes

- Replace `SEEDS`, `VERSION_ORDER` and `BASELINE_VERSIONS` in data.ts; `FAILURE_SCRIPTS` makes 2 releases fail on purpose when New deploy ships them
- `createDeploy` only adds a local record that the `tick` clock advances, plus a `toast`; call your deploy API there
- `deployReducer` handles only `tick` and `create`, so a gated run waits at Promote for good; add a promote action and a control for it

## When not to use

- Environments side by side, promoted lane to lane with freeze and Undo: use [Release Lanes](https://reui.io/blocks/chart/status-tracker/chart-38.md) (`get_block("chart-38")`)
- One failed run opened in a drawer with its full log, pipeline and a retry: use [Failed Deploy](https://reui.io/blocks/application/sheet/sheet-16.md) (`get_block("sheet-16")`)

## Third-party libraries

- Sonner v2: [API reference](https://sonner.emilkowal.ski/toast), [docs](https://sonner.emilkowal.ski/getting-started)

## Install

```bash
npx shadcn@latest add @reui/chart-39
```

## About Status Tracker blocks

### When to use

- A fleet of cron jobs, each row a strip of its last 10 or 20 runs scaled by duration with hover details
- Deploy pipelines and release lanes with per stage meters, promote gates and a version matrix

### When not to use

- One aggregated volume plotted per hour, with no history per row: use the [Bar Chart blocks](https://reui.io/blocks/chart/bar-chart.md)
- Summary tiles that pair a value with a mini trend and no row list: use the [Sparkline blocks](https://reui.io/blocks/chart/sparkline.md)

### Agent notes

- Rows come from constants in the block folder and `Chart` takes no props, so map your job or deploy records onto the same fields

Every ReUI item has a twin like this one; the index is https://reui.io/llms.txt. Agents with the ReUI MCP (https://reui.io/docs/mcp) get the same guidance from the getters named above.
