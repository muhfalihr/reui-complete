# Agent Run Settings block

> Agent run-configuration settings form with picker, validated timeout, and locked policy row

Configure how an agent runs: pick an agent, set reasoning model, concurrency, validated timeout and autonomy, toggle sandbox and retry policies plus one locked PII row. ReUI Frame, Badge; shadcn Select, Button, InputGroup, Switch. Agent settings page

- Type: Pro block
- Category: [Agents](https://reui.io/blocks/solutions/agents.md)
- Page: https://reui.io/blocks/solutions/agents/solution-agents-10
- MCP: `get_block("solution-agents-10")`
- Built with: Badge, Button, Field, Frame, Icon Tile, Input Group, Item, Select, Separator, Switch
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

One agent at a time from a picker that keeps a draft per agent, a 30 to 900 second timeout check and an org locked PII row

## Agent notes

- Replace the sample `AGENTS`, `SAVED_CONFIGS` and `OPERATING_POLICIES`; `lead-enricher` starts with a 20 second timeout that fails validation
- `handleSave` copies the draft into `saved` state and shows a `toast`, and `handleDiscard` only restores that state, so persist through your API
- The `RelatedControls` cards are anchors with a placeholder href, so point each one at a real settings page

## When not to use

- Model provider choice with priority order and fallback routing rows: use [Provider Connections](https://reui.io/blocks/solutions/ai-ops/solution-ai-ops-2.md) (`get_block("solution-ai-ops-2")`)
- Workspace sign in rules with enforced 2FA, a session timeout and plan badges: use [Security Settings](https://reui.io/blocks/application/settings/settings-10.md) (`get_block("settings-10")`)

## Third-party libraries

- Sonner v2: [API reference](https://sonner.emilkowal.ski/toast), [docs](https://sonner.emilkowal.ski/getting-started)

## Install

```bash
npx shadcn@latest add @reui/solution-agents-10
```

## About Agents blocks

### When to use

- Run monitoring for a fleet of agents: a live overview, a run queue and failed run triage
- Human review of agent work: an approval inbox, one run's step trace and a nightly evaluation report
- Control pages for agent behavior: tool access, playbooks, run settings and stored memory

### When not to use

- One run narrated live to the person who started it, inside a chat or task view: use the [Agent Activity blocks](https://reui.io/blocks/ai-agents/agent-activity.md)
- Model provider routing, prompt reviews, token spend and safety policies for LLM features: use the [AI Ops blocks](https://reui.io/blocks/solutions/ai-ops.md)
- An account, workspace, notification or integration page of labeled switches and selects: use the [Settings blocks](https://reui.io/blocks/application/settings.md)

### Agent notes

- Every block sets a `min-h-svh` wrapper with its own padding and max width in page.tsx, its root component or both; drop them inside an app shell
- No block mounts the `sonner` toaster, so every `toast` call stays invisible until your layout renders one
- No handler reaches a backend: actions change local `useState` and fire a `toast`, so wire each one to your agent API

Every ReUI item has a twin like this one; the index is https://reui.io/llms.txt. Agents with the ReUI MCP (https://reui.io/docs/mcp) get the same guidance from the getters named above.
