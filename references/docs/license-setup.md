---
title: License Setup
description: Configure your ReUI license key for premium registry installs.
seoDescription: Configure your ReUI license key for premium registry installs, so the shadcn CLI can install Pro blocks and icons in your project.
---

Use this guide when you want to install premium ReUI registry items with the shadcn CLI. Free components do not require a license key, but premium blocks and icons do. Templates are not registry items: download each one from its page in [Templates](/templates).

## Your License Key

Use the license key from your ReUI account:

<div className="mt-4">
  <LicenseKeyDisplay />
</div>

## CLI Installation

This is the recommended setup for premium registry installs.

### Prerequisites

- A React project with shadcn/ui initialized
- Node.js 18 or newer
- A `components.json` file in your project root

<Steps>

<Step>Add your license key</Step>

Put it in `.env.local` in the root of your project:

```bash
REUI_LICENSE_KEY=your-license-key-here
```

<Step>Point components.json at the @reui registry</Step>

Update `components.json` to use the authenticated `@reui` registry config:

```json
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

The shadcn CLI expands `${REUI_LICENSE_KEY}` from your environment, so leave it as a variable here. A ReUI [MCP server](/docs/mcp) entry is a separate config with its own rules, and they differ by client: Claude Code expands `${VAR}` in `.mcp.json`, Cursor and VS Code only understand the `env:` prefix (`${env:NAME}`, and VS Code also takes an `${input:...}` prompt), OpenCode uses single braces with no dollar sign (`{env:NAME}`), Codex reads the value from `bearer_token_env_var`, and Antigravity's `mcp_config.json` documents no substitution at all, so there the real token gets pasted in. Check your agent's guide before copying this line across, and create a token at [Account → MCP](/account/mcp).

<Step>Install registry items</Step>

Install from the same namespace:

```bash
npx shadcn@latest add @reui/c-data-grid-1
```

Free components continue to work with the authenticated config, so you do not need a second registry namespace.

</Steps>

## Monorepo (Turborepo)

Installing into a shared package such as `packages/ui` works the same way, with three things to get right. All three follow from one rule: the CLI reads `components.json` and `.env.local` from the directory it runs in, and looks nowhere else.

<Steps>

<Step>Put components.json in the package, not the repo root</Step>

Every workspace needs its own `components.json`, and the `@reui` registry block belongs in the one you install from:

```json title="packages/ui/components.json"
{
  "aliases": {
    "components": "@workspace/ui/components",
    "ui": "@workspace/ui/components",
    "lib": "@workspace/ui/lib",
    "hooks": "@workspace/ui/hooks",
    "utils": "@workspace/ui/lib/utils"
  },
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

The aliases are what land the files in `packages/ui` instead of in an app.

<Step>Keep the key next to it</Step>

The CLI loads `.env.local` from the directory it runs in and does not walk up to parent folders, so a key kept only in the repo root's `.env.local` is never seen. That is the `Registry "@reui" requires the following environment variables` error, and it stops before any request is made:

```bash title="packages/ui/.env.local"
REUI_LICENSE_KEY=your-license-key-here
```

<Step>Run the install from the package</Step>

```bash
cd packages/ui
npx shadcn@latest add @reui/c-data-grid-1
```

Or stay at the repo root and point the CLI at the package, which is what it suggests itself when run from there:

```bash
npx shadcn@latest add -c packages/ui @reui/c-data-grid-1
```

Running from a directory whose `components.json` has no `@reui` block (the root, or an app) is the other way this fails: the CLI falls back to shadcn's public directory entry for `@reui`, which carries no license header, so reui.io answers `You are not authorized to access the item` even though the key is set.

</Steps>

Consuming apps then import as usual, and need no license key of their own:

```tsx
import { DataGrid } from "@workspace/ui/components/reui/data-grid/data-grid"
```

Prefer shadcn's own monorepo layout, where installs run from `apps/web`? That works too: put the same `registries` block and `.env.local` in `apps/web` instead. The `ui` alias still lands the files in `packages/ui`.

<Callout>
  Passing the key from your shell or CI environment instead of the env file,
  through a `turbo` task? Turborepo 2 defaults to strict environment mode, which
  hands a task only the variables declared in `turbo.json`, so add
  `REUI_LICENSE_KEY` to `globalEnv` there. With the key in
  `packages/ui/.env.local` this does not apply: the CLI reads that file itself,
  inside the task.
</Callout>

## Manual Copy & Paste

Prefer to browse and copy code directly instead of using the CLI?

- Browse premium sections in [Blocks](/blocks)
- Browse premium icon packs in [Icons](/icons)
- See plan details in [Pricing](/pricing)

## Related Guides

- [Get Started](/docs/get-started)
- [Registry](/docs/registry)
