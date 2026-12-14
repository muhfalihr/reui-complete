---
title: OpenCode
description: Connect the ReUI MCP server to OpenCode and build UI from the ReUI registry by chat.
seoDescription: Connect the ReUI MCP server to OpenCode and build UI from the ReUI registry by chat. Scored search, real component APIs and shadcn CLI installs.
---

Connect OpenCode to ReUI in one step and build UI from the ReUI registry directly in chat. The endpoint is `https://mcp.reui.io` over Streamable HTTP, the same one every agent uses - see [MCP Server](/docs/mcp) for the shared background.

## Connect ReUI

<Steps>

<Step>Add the ReUI MCP server</Step>

Create or update `opencode.json` in your project root:

```json title="opencode.json"
{
  "$schema": "https://opencode.ai/config.json",
  "mcp": {
    "reui": {
      "type": "remote",
      "url": "https://mcp.reui.io",
      "enabled": true
    }
  }
}
```

The ReUI installer writes an equivalent entry, spelling the URL out in full as `https://mcp.reui.io/api/mcp`. The short form above rewrites to it, so use whichever you prefer. OpenCode handles OAuth for remote MCP servers on its own, so if it does not prompt, start the flow with `opencode mcp auth reui`; `opencode mcp list` shows what is registered.

<Step>Sign in with ReUI</Step>

The first time OpenCode calls a ReUI tool, your browser opens a "Sign in with ReUI" prompt. Authorize it and you are connected. If you do not have a ReUI account yet, a free one is created for you right in that flow, so there is no separate signup step.

**Pick one authentication method, not both.** The config above has no `headers` block, and on this path that is deliberate. A `headers.Authorization` entry is sent on every request to the server, including after a browser sign-in, so it takes precedence over the OAuth credential OpenCode just stored. If that header carries anything the server will not accept - an unset environment variable that arrives as literal text, an expired token, a key for a different account - every call keeps failing with a `401` no matter how many times you run `opencode mcp auth reui`, because authenticating does not change the header being sent. If you want the browser flow, leave `headers` out entirely.

For headless or CI setups where no browser is available, take the other path: skip OAuth, create a personal token at [Account → MCP](/account/mcp), and pass it as an `Authorization: Bearer` header instead:

```json title="opencode.json"
{
  "$schema": "https://opencode.ai/config.json",
  "mcp": {
    "reui": {
      "type": "remote",
      "url": "https://mcp.reui.io",
      "enabled": true,
      "headers": {
        "Authorization": "Bearer reui_pat_your_token_here"
      }
    }
  }
}
```

On this token path, prefer OpenCode's own environment syntax, `Bearer {env:REUI_LICENSE_KEY}`, which OpenCode resolves before the request goes out and keeps the secret out of a committed file - that is what the ReUI installer writes when `REUI_LICENSE_KEY` is set in your environment as it runs. A keyless install writes no header at all, which is the correct state for the browser flow above. Pasting the real `reui_pat_...` value works too, in a file you are not committing.

Two ways this header reaches the server as literal text instead of a credential, both answered with a `401` that names the mistake:

- The `${REUI_LICENSE_KEY}` form from `components.json`. That one is expanded by the shadcn CLI, not by OpenCode, so OpenCode passes it through untouched.
- `{env:REUI_LICENSE_KEY}` when `REUI_LICENSE_KEY` is not actually set in the environment OpenCode runs in. The syntax is right, there is simply nothing to substitute. Confirm with `echo $REUI_LICENSE_KEY` (`$env:REUI_LICENSE_KEY` in PowerShell) in the same shell you launch OpenCode from.

</Steps>

## Install the ReUI skill

OpenCode runs locally, so add the ReUI skill with a single command:

```bash title="Terminal"
curl -fsSL https://mcp.reui.io/install | node -
```

For OpenCode it writes the skill to `.opencode/skills/reui`, the `reui` entry to `opencode.json`, and ReUI's design rules (installed components first, semantic color tokens, the spacing ladder, type sizes, motion values, empty, loading and error states, a short UI plan before code, and the skill's self-check before finishing) to `AGENTS.md`, which OpenCode reads as project instructions. With the skill in place, OpenCode follows ReUI's build workflow (discovering components, pulling source, and assembling blocks the way ReUI intends) instead of guessing, and reads the deeper rules for color, theming, motion, and layout as it needs them.

The rules sit between `<!-- BEGIN:reui-agent-rules -->` and `<!-- END:reui-agent-rules -->` markers. Nothing outside the markers changes, so an existing `AGENTS.md` keeps your text and a re-run only refreshes the block. OpenCode reads only `AGENTS.md` when a project has both it and a `CLAUDE.md`, so the installer creates `AGENTS.md` only when there is no `CLAUDE.md`, `.claude/CLAUDE.md` or `CLAUDE.local.md`, and otherwise prints the block for you to paste. `REUI_AGENTS_MD` changes that:

- `REUI_AGENTS_MD=0` writes no `AGENTS.md` (or `GEMINI.md`).
- `REUI_AGENTS_MD=create` creates `AGENTS.md` even beside a `CLAUDE.md`, after which OpenCode reads `AGENTS.md` instead of your `CLAUDE.md`.
- `REUI_AGENTS_MD=remove` takes the ReUI block out of `AGENTS.md` and `GEMINI.md` and writes nothing else. Every install prints this command for you.

```bash title="Terminal"
curl -fsSL https://mcp.reui.io/install | REUI_AGENTS_MD=remove node -
```

With `REUI_GLOBAL=1` the installer writes OpenCode's MCP entry to `~/.config/opencode/opencode.json` (under `$XDG_CONFIG_HOME` when that is set) instead, so ReUI is available in every project; `.opencode/skills/reui` and `AGENTS.md` are written in project mode only. In either mode the run also writes the files of the other agents it supports, including a `reui` entry in `~/.codex/config.toml` in your home directory. To see every file a run would touch first, add `REUI_DRY_RUN=1`: it prints each planned write and writes nothing.

## Build with ReUI

Describe the interface you want in plain language and OpenCode pulls the right ReUI components, examples, and blocks from the registry, then wires them into your project.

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

Free items (the 27 components and every `c-*` example) install with no license. To let OpenCode install premium blocks and icons too, grab a [Pro or Ultimate license](/pricing) - one license unlocks the whole premium registry and removes the daily MCP request limit. Then add your key to the project - two quick steps:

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

The `${REUI_LICENSE_KEY}` reference belongs in `components.json`, because the shadcn CLI expands it from your environment. OpenCode has its own syntax with different braces, so the MCP entry in `opencode.json` uses `{env:REUI_LICENSE_KEY}` instead. The two are not interchangeable.

</Steps>

That is it - OpenCode can now install any premium item the MCP returns, and free items keep working through the same config. See [License Setup](/docs/license-setup) for the full guide, or compare plans on the [Pricing](/pricing) page.

## Troubleshooting

Most hiccups are a stale browser sign-in, and reconnecting fixes them. The one exception is a personal token, which cannot be re-authenticated - it has to be replaced.

- **Tools missing, greyed out, or "not connected"** - the server did not finish connecting. To fix it, run `opencode mcp auth reui`, then restart OpenCode.
- **401 and you signed in through the browser** - your ReUI session expired. To fix it, run `opencode mcp auth reui` to sign in again. If it keeps failing, clear the stored credential with `opencode mcp logout reui` first.
- **401 and you use a personal token (headless or CI)** - the token has expired or been revoked. `opencode mcp auth` will not help, because it renews the stored OAuth credential, not the `Authorization` header from your `headers` block. Create a new token at [Account → MCP](/account/mcp) and update the header or the environment variable it reads. The 401 body names which of the two it was.
- **`opencode mcp auth reui` keeps failing, or succeeds and the tools still 401** - check whether your `opencode.json` has a `headers.Authorization` entry. If it does, remove it and run the auth command again. That header is sent on every request and overrides the OAuth credential the sign-in just stored, so while it is present the browser flow cannot take effect. The two methods are alternatives; use the header only on the headless path, with no OAuth.
- **`Unexpected status: needs_auth`, often with a `saveDiscoveryState()/discoveryState()` warning above it** - this one is not a ReUI-side failure and re-running the auth command will not clear it. `needs_auth` is OpenCode's own status string, and the warning comes from its MCP SDK, which is mid-upgrade: OpenCode's OAuth provider has not implemented the SDK's newer discovery-state methods yet, so the browser sign-in can succeed while the CLI still reports itself as unauthenticated. Update OpenCode first, since this is actively being fixed upstream. If you are still stuck, skip the browser flow entirely: remove any stored OAuth credential, then use a personal token with the `headers` config shown above - that path does not touch OAuth and works today.
- **Requests hang or the session drops mid-build** - long sessions can lose the connection. To fix it, run `opencode mcp auth reui` and retry your last prompt.
- **"Your free ReUI MCP allowance ... is used up" in a tool result** - the free plan has a daily MCP request allowance and today's is used up. It arrives as a normal tool result OpenCode shows you, not an HTTP error, so there is no status code to look for, and it resets at UTC midnight. For unlimited requests use a Pro or Ultimate license key, or a personal token from a licensed account, as your MCP credential, or wait for the reset.
- **Every ReUI call fails and nothing asks you to sign in** - the stored OAuth connection is dead (revoked, expired, or invalidated after a suspicious reuse), and the client is silently retrying a credential that can never work again. [Account → MCP](/account/mcp) shows the connection as Disconnected when this is the case. Reconnect the same way as the 401 fix above; retrying without signing in again cannot recover it.
