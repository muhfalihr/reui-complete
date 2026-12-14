# Provenance, licensing and refresh

Built 2026-12-12 from reui.io. Everything in this folder is in one of two groups.

## Bundled in full: what ReUI publishes for free

| What | Source | Terms | Count |
| ---- | ------ | ----- | ----- |
| Design rules (`rules/`) | the official ReUI agent skill, `https://mcp.reui.io/api/skills/download`, version `68f0e6fa91` | ReUI publishes it as free for every agent | 16 files |
| Component API docs | `https://reui.io/docs/components/{base,radix}/<name>.md` | public documentation | 28 components |
| Examples: guide + source | `https://reui.io/components/<category>/<name>.md` and `https://reui.io/r/styles/<style>/<name>.json` | each page states "free and open source (MIT)" | 1265 examples |
| Component source | the same registry: `@reui/<component>` and the shared files examples depend on | public: the registry docs say these stay publicly accessible so free installs keep working | 83 items |
| Docs and agent guides | `https://reui.io/docs/<page>.md` | public documentation | 25 pages |
| MCP tools, prompts, checklist, samples | `https://mcp.reui.io`, read with a free ReUI account | free with an account | 19 tools |

ReUI is the work of the ReUI team (https://reui.io); their license terms are at https://reui.io/legal/license. Keep that attribution when you pass this folder on.

## Catalogued by name only: what ReUI sells

Blocks (687), Motion Icons (667) and templates (24) are paid products. This skill keeps what their public pages say about them - name, description, "best for", agent notes, install command - because that is enough to choose one and to tell a user what a license would unlock. It keeps no source, no SVG and no template code. Installing them needs `REUI_LICENSE_KEY`: Pro for blocks, Ultimate for icons and templates (https://reui.io/pricing).

## Refresh

```bash
node scripts/sync/sync.mjs            # read the site again, download what is missing, rebuild data/ and references/
node scripts/reui.mjs stats           # what is bundled now
node scripts/sync/validate.mjs .      # check a built folder: counts, no premium files, links, every command
```

The sync needs no token. It reads the site's index pages for the list of categories, so items ReUI adds later are picked up. The registry route answers `429` when it is hit too fast, so the sync fetches registry items one at a time with a pause; leave that pacing in place. That makes a first full download slow (the better part of an hour). To keep the downloads for later runs, point `REUI_SYNC_WORK` at a folder of your own: pages are read again on every run, and registry items already in that folder are reused unless you pass `--force`.

The MCP snapshot in `data/mcp/` (tool schemas, prompts, checklists and three sample answers) is the one part the sync leaves alone. Reading it again needs a ReUI account: with `MCP_TOKEN_REUI` set, run `node --env-file=.env scripts/mcp.mjs snapshot --force`, then the sync again to rebuild `references/mcp.md` from it. Each such run costs a handful of requests against the account's daily allowance.
