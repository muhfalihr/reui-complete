---
title: Get Started
description: A quick guide to adding ReUI components to your application.
seoDescription: "A quick guide to adding ReUI components to your application: set up the ReUI registry for the shadcn CLI, add a license key and install items."
---

This guide walks you through the essential steps to seamlessly integrate ReUI into your shadcn project.

## Prerequisites

ReUI is built on the latest **React 19** and [Tailwind CSS v4](https://tailwindcss.com). Ensure your project is set up with these technologies before proceeding.
We recommend following the [Official shadcn/ui Installation Guide](https://ui.shadcn.com/docs/installation)
and [shadcn/create](https://ui.shadcn.com/create) setup to prepare your environment.

## Setup ReUI Registry

Add the ReUI registry namespace to your `components.json` and set your component library and style.
Learn more about registry config from [shadcn registry docs](https://ui.shadcn.com/docs/registry).

```json
{
  ...
  "style": "base-nova",
  ...
  "registries": {
    "@reui": "https://reui.io/r/{style}/{name}.json"
  }
}
```

Free `c-*` components can be installed with this config as-is. If you want to install paid blocks or icons, switch the registry entry to the authenticated object form shown in the [Registry Guide](/docs/registry) and send your `REUI_LICENSE_KEY` as a Bearer header.

ReUI items install as `@reui/<name>`. Stock shadcn/ui components are not ReUI items and keep their bare name, for example `npx shadcn@latest add button`. Templates are not registry items at all: download each one from its page in [Templates](/templates).

Some free `c-*` installs also pull shared `@reui/*` primitives as dependencies. Those supporting registry items remain publicly accessible so the free component flow keeps working without a license.

## License Key for Premium Items

If you plan to install premium blocks or icons with the shadcn CLI, add your license key once and keep using the same `@reui` namespace.

For the full dedicated walkthrough, see [License Setup](/docs/license-setup).

### Your License Key

Use the license key from your ReUI account:

<LicenseKeyDisplay />

### 1. Add your license key for paid installs

Create or update `.env.local` in the root of your project:

<CodeBlock
  code="REUI_LICENSE_KEY=your-license-key-here"
  filename=".env.local"
/>

### 2. Switch the registry to the authenticated form

Keep the same namespace, but add the authorization header to `components.json`:

<CodeBlock
  code={`{
  "registries": {
    "@reui": {
      "url": "https://reui.io/r/{style}/{name}.json",
      "headers": {
        "Authorization": "Bearer \${REUI_LICENSE_KEY}"
      }
    }
  }
}`}
  filename="components.json"
/>

### 3. Install premium registry items

You can now install premium entries from the same namespace:

<CodeBlock
  code={`npx shadcn@latest add @reui/cta-1
npx shadcn@latest add @reui/icons/default/solid/all`}
  badge="Examples"
/>

Free `c-*` components keep working with the authenticated config, so you do not need a second registry namespace. For more registry details, see the [Registry Guide](/docs/registry).

## Components

You can integrate ReUI components using the [**shadcn CLI**](https://ui.shadcn.com/docs/cli) for automation or by manual installation for full control.
Both methods support our entire collection of [Component Docs](/docs) and [Components](/components).

## Styling

ReUI extends the official shadcn/ui theming system with additional semantic tokens that enable precise, context-aware UI states:

- `--destructive-foreground`: Used for high-contrast destructive actions and error states.
- `--info` & `--info-foreground`: Semantic colors for informational alerts and badges.
- `--success` & `--success-foreground`: Semantic colors for success indicators and positive states.
- `--warning` & `--warning-foreground`: Semantic colors for cautionary callouts and warnings.
- `--invert` & `--invert-foreground`: Semantic colors for inverse states.

This setup our custom color tokens, see the [Styling Guide](/docs/styling).

## Base UI and Radix UI Support

We understand that different projects have different needs. ReUI is built to be primitive-agnostic, offering both [Base UI](https://base-ui.com) and [Radix UI](https://www.radix-ui.com)
versions for each entry in our registry. This allows you to maintain consistency while choosing the library that best fits your technical requirements.

## AI-Enhanced Workflow

ReUI is designed from the ground up to be **AI-friendly**, making it easier for language models to understand and modify your UI.

- **llms.txt**: Access our [llms.txt](/llms.txt) file for a structured map of our documentation and architecture optimized for AI agents.
- **Copy Markdown**: Every page includes a **Copy Markdown** feature, allowing you to instantly feed documentation or code into your AI-driven development workflows.

## Build with Your Agent

Everything above can also be done by your coding agent. The [MCP server](/docs/mcp) connects it to the live registry, so it searches the real catalog, reads the real component APIs, and runs the exact shadcn install command instead of guessing. The [Agent Skills](/docs/agent-skills) teach it the workflow around those tools: find the right item, install it, read the API, and adapt by reuse. Both are free and need only a ReUI account, and a license adds the premium blocks and icons on top.
