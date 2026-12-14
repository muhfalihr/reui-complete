# Profile Settings block

> Profile settings card form with completion badge and date-plus-time availability picker

Profile settings Card form: avatar upload, birth date and availability date-time Calendar pickers, multi-select specialty Combobox chips, visibility Select, available-to-hire Switch, completion Badge. For account settings, edit profile, preferences.

- Type: Pro block
- Category: [Form](https://reui.io/blocks/application/form.md)
- Page: https://reui.io/blocks/application/form/form-1
- Docs (Base UI): https://ui.shadcn.com/docs/components/base/field.md
- Docs (Radix UI): https://ui.shadcn.com/docs/components/radix/field.md
- MCP: `get_block("form-1")`
- Built with: Avatar, Badge, Button, Calendar, Card, Combobox, Field, Input, Input Group, Popover, Scroll Area, Select, Separator, Switch, Tooltip
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

A single Card profile with a date and half hour slot availability picker, specialty chips and an available to hire switch

## Agent notes

- Replace `DEFAULT_PROFILE_FORM_VALUES`, `SPECIALTY_OPTIONS` and `AVAILABILITY_TIME_SLOTS`, whose open and blocked slots repeat for every date
- `handleSubmit` reads no field, and name, company, phone, specialties and the hire `Switch` stay uncontrolled through `defaultValue` or `defaultChecked`
- Cancel only shows a discarded toast through `showProfileToast` and restores nothing, and the photo stays a local `useFileUpload` preview

## When not to use

- Booking a meeting for invited members with a date, start and end times: use [Create Schedule](https://reui.io/blocks/application/schedule/schedule-6.md) (`get_block("schedule-6")`)
- Personal details in one card with a verified email badge, a phone input and a timezone: use [Personal Profile](https://reui.io/blocks/application/profile/profile-3.md) (`get_block("profile-3")`)

## Third-party libraries

- date-fns v4: [docs](https://date-fns.org/v4.1.0/docs/Getting-Started)
- Sonner v2: [API reference](https://sonner.emilkowal.ski/toast), [docs](https://sonner.emilkowal.ski/getting-started)
- React DayPicker v9: [API reference](https://daypicker.dev/v9/api), [docs](https://daypicker.dev/v9/start), through shadcn Calendar

## Install

```bash
npx shadcn@latest add @reui/form-1
```

## About Form blocks

### When to use

- New record entry: an invoice with line items, a product, an app launch, an onboarding plan or a member invite
- Editing a record already on file, such as a user profile, a support ticket or a business verification
- Admin configuration pages for hosted checkout, sign-in methods and lockout rules, or API keys

### When not to use

- An account area that swaps team, notification and billing panels from a side rail or tabs: use the [Profile blocks](https://reui.io/blocks/application/profile.md)
- A list of toggles for notification channels, app integrations or workspace options: use the [Settings blocks](https://reui.io/blocks/application/settings.md)
- A create, invite or connect flow that opens over the current page in a modal: use the [Dialog blocks](https://reui.io/blocks/application/dialog.md)

### Agent notes

- Each submit handler calls `preventDefault` and sends no request; post the values to your API from it
- Save feedback calls `toast` from `sonner`; mount the sonner Toaster once in your layout or no message shows
- Each block sets its own `min-h-svh` wrapper, padding and max width in page.tsx or its root component; drop them inside an app shell

Every ReUI item has a twin like this one; the index is https://reui.io/llms.txt. Agents with the ReUI MCP (https://reui.io/docs/mcp) get the same guidance from the getters named above.
