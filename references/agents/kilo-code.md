---
title: Kilo Code
description: Connect the ReUI MCP server to Kilo Code and build UI from the ReUI registry by chat.
seoDescription: Connect the ReUI MCP server to Kilo Code and build UI from the ReUI registry by chat. Scored search, real component APIs and shadcn CLI installs.
---

Kilo Code speaks MCP over Streamable HTTP, so one config entry connects it to the ReUI registry and you can build UI from ReUI components, examples, and blocks without leaving your editor. The endpoint is the same everywhere, `https://mcp.reui.io`, and for the shared background (the tools, the plan limits, the sign-in flow) see the [MCP server overview](/docs/mcp).

## Connect ReUI

<Steps>

<Step>Add the ReUI MCP server</Step>

Open **Settings → MCP**, click **Add Server**, and choose the **Remote** server type. Or edit the config file directly: `~/.config/kilo/kilo.jsonc` applies to every project, and `kilo.jsonc` in your project root (or `.kilo/kilo.jsonc`) scopes it to one.

```json title="~/.config/kilo/kilo.jsonc"
{
  "mcp": {
    "reui": {
      "type": "remote",
      "url": "https://mcp.reui.io",
      "enabled": true
    }
  }
}
```

Two things here catch people out. The top-level key is `mcp`, not the `mcpServers` most other agents use, and a remote server needs `"type": "remote"` rather than the `http` other clients expect. An entry with either one wrong simply never connects.

<Step>Sign in with ReUI</Step>

Kilo Code handles OAuth 2.0 for remote servers itself and starts the flow automatically when it connects, so the entry above needs no client id, secret, or token. Approve the "Sign in with ReUI" prompt in your browser and you are connected. If you do not have a ReUI account yet, a free one is created in that same flow.

The `oauth` key exists to turn this off (`"oauth": false`) for servers that authenticate some other way. Leave it out for ReUI.

<Step>Confirm the connection</Step>

Back in **Settings → MCP**, `reui` should be listed and enabled. The same panel is where you enable or disable a server without deleting it, edit its entry, or remove it entirely.

</Steps>

## Headless and CI

For runs where no browser prompt is possible, create a personal token at [Account → MCP](/account/mcp) (it looks like `reui_pat_...`) and send it as a Bearer header instead of signing in:

```json title="~/.config/kilo/kilo.jsonc"
{
  "mcp": {
    "reui": {
      "type": "remote",
      "url": "https://mcp.reui.io",
      "headers": {
        "Authorization": "Bearer reui_pat_your_token_here"
      },
      "enabled": true,
      "timeout": 15000
    }
  }
}
```

Kilo Code's docs show literal header values and document no variable substitution for this file, so paste the real token and keep the file out of version control. `timeout` is optional and in milliseconds. This header is an alternative to the browser sign-in, not an addition to it. It is sent on every request and takes precedence over any OAuth credential the client has stored, so leave it out entirely on the sign-in path - otherwise authenticating appears to succeed while every call keeps failing.

Tokens expire after 90 days by default (30, 60, 90 and 180 are offered, plus **No expiry** for pipelines that cannot rotate). Nothing warns you beforehand, so an expired token simply starts returning 401 and has to be replaced, not re-authenticated.

## The ReUI skill

There is nothing to install. The build workflow rides on the MCP: once `reui` is connected, ask Kilo Code to call `get_agent_skill` for the core workflow (the reuse-first rule and the plan, find, install, read the API, adapt, then check order) and a list of topics, then ask for a topic (color, motion, layout, components) to read that reference in full. If a build drifts off-pattern, tell it to "follow the ReUI skill" to reload that workflow.

If you want the workflow on disk too, run the one-line installer used in the other guides from your project root:

```bash title="Terminal"
curl -fsSL https://mcp.reui.io/install | node -
```

Kilo Code's instruction files are `AGENTS.md`, `CLAUDE.md`, and `CONTEXT.md`, discovered at the project root and in parent directories, with `~/.config/kilo/AGENTS.md` for a global one. The installer adds ReUI's short design-rules block to `AGENTS.md`, between `<!-- BEGIN:reui-agent-rules -->` and `<!-- END:reui-agent-rules -->` markers, and that block points Kilo Code at the full skill the same run writes to `.agents/skills/reui`. It never creates `AGENTS.md` beside a `CLAUDE.md`; it prints the block for you to paste instead. It does not touch `kilo.jsonc`, so keep the entry from the first step, and it also writes the files of the other agents it supports, including a `reui` entry in `~/.codex/config.toml` in your home directory. Add `REUI_DRY_RUN=1` before `node` to see every planned write first.

## Build with ReUI

Describe the interface you want in plain language and Kilo Code pulls the right ReUI components, examples, and blocks from the registry, then wires them into your project.

```text title="Prompt"
Use ReUI to scaffold an admin app - the app-shell with a collapsible sidebar and top bar, and a dashboard page with stat cards and a chart.
```

```text title="Prompt"
Add a data-grid of orders with sorting, column filters, pagination, and row selection, wired to my /api/orders endpoint.
```

```text title="Prompt"
Build a multi-step "create project" wizard with the ReUI stepper and form components, with validation on each step.
```

```text title="Prompt"
Add a kanban board for support tickets with drag and drop, grouped by status, and a filters bar above it.
```

## Unlock premium items

Free items (the 27 components and every `c-*` example) install with no license. To let Kilo Code install premium blocks and icons too, grab a [Pro or Ultimate license](/pricing) - one license unlocks the whole premium registry and removes the daily MCP request limit. Then add your key to the project - two quick steps:

<Steps>

<Step>Add your license key</Step>

Copy your key from [Account → Licenses](/account/licenses) into `.env.local` at the project root:

```bash title=".env.local"
REUI_LICENSE_KEY=your-license-key-here
```

<Step>Add the @reui registry to components.json</Step>

```json title="components.json"
{
  "registries": {
    "@reui": {
      "url": "https://reui.io/r/{style}/{name}.json",
      "headers": {
        "Authorization": "Bearer ${REUI_LICENSE_KEY}"
      }
    }
  }
}
```

The `${REUI_LICENSE_KEY}` reference belongs here, where the shadcn CLI expands it from `.env.local`. Do not copy it into `kilo.jsonc`: that file takes a literal value, so the placeholder would reach the server as text and fail with a 401.

</Steps>

That is it - Kilo Code can now install any premium item the MCP returns, and free items keep working through the same config. See [License Setup](/docs/license-setup) for the full guide, or compare plans on the [Pricing](/pricing) page.

## Troubleshooting

Most hiccups are the config shape or a stale credential. A browser sign-in can be renewed; a personal token has to be replaced.

- **Tools missing, greyed out, or "not connected"** - the server did not finish connecting. To fix it, confirm the entry sits under the `mcp` key with `"type": "remote"`, check it is toggled on in **Settings → MCP**, then reload the window.
- **401 and you signed in through the browser** - your ReUI session expired. To fix it, disable and re-enable `reui` in **Settings → MCP** so Kilo Code starts the OAuth flow again.
- **401 and you use a personal token** - the token is missing, mistyped, expired, or revoked. Re-authenticating will not help, because the `Authorization` header is not a browser session. Create a new token at [Account → MCP](/account/mcp) and paste it into the header. The 401 body names which of the two it was.
- **Requests hang or the session drops mid-build** - long sessions can lose the connection. To fix it, toggle `reui` off and on in **Settings → MCP** and retry your last prompt. Raising `timeout` helps on a slow network.
- **Sign-in appears to work but every call still 401s** - check whether you have an `Authorization` header on the `reui` server entry. A configured credential is sent on every request and overrides the OAuth credential the sign-in stores, so while it is there disabling and re-enabling `reui` in **Settings → MCP** cannot take effect. The two are alternatives, not layers: use the header only on the headless path, and remove it if you want the browser sign-in.
- **"Your free ReUI MCP allowance ... is used up" in a tool result** - the free plan has a daily MCP request allowance and today's is used up. It arrives as a normal tool result Kilo Code shows you, not an HTTP error, so there is no status code to look for, and it resets at UTC midnight. For unlimited requests use a Pro or Ultimate license key, or a personal token from a licensed account, as your MCP credential, or wait for the reset.
- **Every ReUI call fails and nothing asks you to sign in** - the stored OAuth connection is dead (revoked, expired, or invalidated after a suspicious reuse), and the client is silently retrying a credential that can never work again. [Account → MCP](/account/mcp) shows the connection as Disconnected when this is the case. Reconnect the same way as the 401 fix above; retrying without signing in again cannot recover it.
