---
title: Alert
description: Displays a callout for user attention, such as a success message, warning, or error.
component: true
base: radix
---

## When to use

- Inline status messages in the page for success, info, warning and error outcomes
- Notices that offer a next step, such as a security update, a renewal reminder or a plan upgrade
- Status rows set inside a Frame panel, such as service health, deploy results and message notifications

## When not to use

- A yes or no decision that must be answered before the page goes on: use [Alert Dialog](https://reui.io/components/alert-dialog.md) (`get_component("alert-dialog")`)
- A brief confirmation that floats in a corner and disappears by itself: use [Sonner](https://reui.io/components/sonner.md) (`get_component("sonner")`)
- A complete modal task, such as a plan cancellation form that holds a warning banner: use the [Dialog blocks](https://reui.io/blocks/application/dialog.md)

## Agent notes

- Every `Alert` sets `role` alert, an assertive live region; pass `role` status for a notice that is not urgent
- `AlertTitle` carries a 1 line clamp by default, so copy longer than a heading goes in `AlertDescription`
- `Alert` has no open state or close part, so a Dismiss button must unmount it from state you own

<ComponentPreview styleName="radix-nova" name="c-alert-1" />

## Installation

```bash component
npx shadcn@latest add @reui/alert
```

## Usage

```tsx
import {
  Alert,
  AlertAction,
  AlertDescription,
  AlertTitle,
} from "@/components/reui/alert"
```

```tsx
<Alert>
  <ShieldCheckIcon />
  <AlertTitle>Security Update</AlertTitle>
  <AlertDescription>Update your password and enable 2FA.</AlertDescription>
  <AlertAction>
    <Button variant="outline" size="xs">
      Dismiss
    </Button>
    <Button size="xs">Update</Button>
  </AlertAction>
</Alert>
```

## Examples

### With Icon

<ComponentPreview styleName="radix-nova" name="c-alert-2" />

### With Action Buttons

<ComponentPreview styleName="radix-nova" name="c-alert-3" />

### With Extended Message

<ComponentPreview styleName="radix-nova" name="c-alert-4" />

### With Title and Action Buttons

<ComponentPreview styleName="radix-nova" name="c-alert-10" />

### With Description and Action Buttons

<ComponentPreview styleName="radix-nova" name="c-alert-11" />

### Info Alert

<ComponentPreview styleName="radix-nova" name="c-alert-5" />

### Success Alert

<ComponentPreview styleName="radix-nova" name="c-alert-6" />

### Warning Alert

<ComponentPreview styleName="radix-nova" name="c-alert-7" />

### Destructive Alert

<ComponentPreview styleName="radix-nova" name="c-alert-8" />

### Invert Alert

<ComponentPreview styleName="radix-nova" name="c-alert-9" />

## API Reference

This component follows the same API design as the [Alert Component](https://ui.shadcn.com/docs/components/alert) from shadcn/ui.
The key difference is that it uses extended color tokens such as `--success`, `--info`, `--warning` and `--invert`
for alert variants instead of utility classes.

This approach enables consistent, reusable state variants across the project without relying on custom Tailwind color utilities.

```tsx
<Alert variant="success">
  <AlertTitle>Success</AlertTitle>
  <AlertDescription>This is a success alert</AlertDescription>
</Alert>
```

### Props

| Prop      | Type                                                                         |
| --------- | ---------------------------------------------------------------------------- |
| `variant` | `"default" \| "destructive" \| "info" \| "success" \| "warning" \| "invert"` |
