---
title: Bolt
description: Connect the ReUI MCP server to Bolt and build UI from the ReUI registry by chat.
seoTitle: Connect Bolt to the ReUI MCP Server
seoDescription: Connect the ReUI MCP server to Bolt and build UI from the ReUI registry by chat. Scored search, real component APIs and shadcn CLI installs.
---

Bolt connects to the ReUI registry as a custom connector: add the ReUI MCP server once in your account, turn it on in a project, and you can build UI straight from chat. For the shared background (the tools, the plan limits, the sign-in flow) see the [MCP server overview](/docs/mcp).

## Connect ReUI

<Steps>

<Step>Add the ReUI connector</Step>

Open the Connectors (MCP) page: click the plus icon in the chatbox, choose **Connectors**, then **Manage connectors** (the same page is under Settings → Connectors). Click **Custom MCP server** and fill in the form:

```text title="Connector settings"
Name: ReUI
URL: https://mcp.reui.io
Transport type: HTTP
Authentication: MCP OAuth
```

Then click **Connect**. A "Connected" status in the upper right confirms the server is set up.

<Step>Sign in with ReUI</Step>

Choosing **MCP OAuth** means Bolt runs a sign-in flow rather than asking for a key. Approve the "Sign in with ReUI" prompt in the browser and Bolt is ready to use. If you do not have a ReUI account yet, a free one is created for you during this flow, so there is nothing to set up in advance.

<Step>Turn it on in your project</Step>

Connectors are added at the account level and enabled per project. Open the project, click the plus icon in the chatbox, choose **Connectors**, and toggle **ReUI** on. If you want it on everywhere, select **Auto-enable for all projects** when you add the connector.

</Steps>

<Callout title="Personal tokens are for headless clients">
  ReUI also issues personal tokens (`reui_pat_...`) at [Account →
  MCP](/account/mcp) for CI and other runs with no browser. Bolt has a browser,
  so **MCP OAuth** is the path here. Its form does offer an **API key** option,
  but Bolt does not document which header it sends that key in, so we cannot
  promise a ReUI token works through it - use the sign-in flow instead.
</Callout>

## The ReUI skill

There is nothing to install. Bolt is a hosted builder, so it cannot run a local installer, and it does not need to: the ReUI tools carry their own usage guidance, and Bolt can call `get_agent_skill` for the core workflow (browse the registry, pull real component source, assemble screens) and a list of topics, then ask for a topic (color, motion, layout, components) to read that reference in full. If a build drifts off-pattern, tell it to "follow the ReUI skill".

## Build with ReUI

Describe the interface you want in plain language and Bolt pulls the right ReUI components, examples, and blocks from the registry, then wires them into your project.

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

Free items (the 27 components and every `c-*` example) install with no license. To let Bolt install premium blocks and icons too, grab a [Pro or Ultimate license](/pricing) - one license unlocks the whole premium registry and removes the daily MCP request limit. Then add your key to the project - two quick steps:

Apply both steps inside the Bolt project itself, so the files live in the workspace Bolt wires your UI into.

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

The shadcn CLI expands `${REUI_LICENSE_KEY}` from `.env.local`, so leave it as a variable here. It belongs in `components.json` only - never paste that placeholder into a connector form, which has no environment to expand it from.

</Steps>

That is it - Bolt can now install any premium item the MCP returns, and free items keep working through the same config. See [License Setup](/docs/license-setup) for the full guide, or compare plans on the [Pricing](/pricing) page.

## Troubleshooting

Almost every hiccup is a connector that is off in this project, or a stale sign-in.

- **Tools missing or "not connected"** - most often the connector is off for this project. To fix it, click the plus icon in the chatbox, choose **Connectors**, and check that **ReUI** is toggled on. If it is, open **Manage connectors** and reconnect `ReUI`.
- **Some ReUI tools are missing but others work** - tools can be deselected per connector. To fix it, open **Manage connectors**, select **ReUI**, click the three-dot menu, choose **Edit**, and re-select the tools you need. That setting applies to every project.
- **401 or "authentication required"** - your ReUI session expired. To fix it, open **Manage connectors**, reconnect `ReUI`, and authorize again.
- **Requests hang or the session drops mid-build** - long sessions can lose the connection. To fix it, reconnect `ReUI` from **Manage connectors** and retry your last prompt.
- **Sign-in appears to work but every call still 401s** - check whether you picked **API key** instead of **MCP OAuth** when adding the server. A pasted credential is sent on every request and takes precedence over an OAuth session, so if it is wrong or expired the calls keep failing. Fix it by re-adding the server with **MCP OAuth** selected, or by replacing the credential with a valid one. The two are alternatives, not layers.
- **"Your free ReUI MCP allowance ... is used up" in a tool result** - the free plan has a daily MCP request allowance and today's is used up. It arrives as a normal tool result Bolt shows you, not an HTTP error, so there is no status code to look for, and it resets at UTC midnight. For unlimited requests use a Pro or Ultimate license key, or a personal token from a licensed account, as your MCP credential, or wait for the reset.
- **Every ReUI call fails and nothing asks you to sign in** - the stored OAuth connection is dead (revoked, expired, or invalidated after a suspicious reuse), and the client is silently retrying a credential that can never work again. [Account → MCP](/account/mcp) shows the connection as Disconnected when this is the case. Reconnect the same way as the 401 fix above; retrying without signing in again cannot recover it.
