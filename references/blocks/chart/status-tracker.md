# Shadcn Status Tracker blocks

> Per-row status trackers for run history, deploy stages and pipelines, with hover details and filters.

- Type: Pro blocks (Charts)
- Page: https://reui.io/blocks/chart/status-tracker
- Blocks: 4
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## When to use

- A fleet of cron jobs, each row a strip of its last 10 or 20 runs scaled by duration with hover details
- Deploy pipelines and release lanes with per stage meters, promote gates and a version matrix

## When not to use

- One aggregated volume plotted per hour, with no history per row: use the [Bar Chart blocks](https://reui.io/blocks/chart/bar-chart.md)
- Summary tiles that pair a value with a mini trend and no row list: use the [Sparkline blocks](https://reui.io/blocks/chart/sparkline.md)

## Agent notes

- Rows come from constants in the block folder and `Chart` takes no props, so map your job or deploy records onto the same fields

## Third-party libraries

- Sonner v2: [API reference](https://sonner.emilkowal.ski/toast), [docs](https://sonner.emilkowal.ski/getting-started), used by 4 of 4 blocks
- Motion v12: [API reference](https://motion.dev/docs/react-motion-component), [docs](https://motion.dev/docs/react), used by 1 of 4 blocks (the docs follow the latest Motion, with no React API break since v12)

## Blocks

- [Cron Run History](https://reui.io/blocks/chart/status-tracker/chart-34.md): Cron job run history list with capsule duration strips, a fleet summary, filters and CSV export. Best for a cron fleet run history where each job row holds a capsule strip of runs with hover detail, a filter, a sort and a CSV export.
- [Release Lanes](https://reui.io/blocks/chart/status-tracker/chart-38.md): Environment release lanes with live 6-stage meters, Promote gates and a service version matrix. Best for a release board of 3 environment lanes with ticking stage meters, lane to lane Promote dialogs, freeze with Undo and a version matrix.
- [Deploy History](https://reui.io/blocks/chart/status-tracker/chart-39.md): Pipeline runs list with segmented stage meters, an environment filter and a New deploy dialog. Best for a deploy history list with ticking stage meters, an environment filter with counts, a New deploy form dialog and CSV or JSON export.
- [Working Agreements](https://reui.io/blocks/chart/status-tracker/chart-55.md): Team working agreements heatmap with 26 weekly tiles per practice, score ring and area rings. Best for practice habits as a 26 week heatmap grouped by area, with week cards that pause this week or retarget, under a team score and area rings.

Every ReUI item has a twin like this one; the index is https://reui.io/llms.txt. Agents with the ReUI MCP (https://reui.io/docs/mcp) get the same guidance from the getters named above.
