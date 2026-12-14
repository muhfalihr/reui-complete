# New Product Form block

> Ecommerce product creation form with image upload, pricing, inventory, and collections combobox

Create product form in a Card with label-control rows: multi-image thumbnail dropzone, Select status and category, currency InputGroup pricing, SKU and stock, Switch toggles, multi-select Combobox collections. Product catalog, add product, admin.

- Type: Pro block
- Category: [Form](https://reui.io/blocks/application/form.md)
- Page: https://reui.io/blocks/application/form/form-12
- Docs (Base UI): https://ui.shadcn.com/docs/components/base/field.md
- Docs (Radix UI): https://ui.shadcn.com/docs/components/radix/field.md
- MCP: `get_block("form-12")`
- Built with: Alert, Badge, Button, Card, Combobox, Field, Input, Input Group, Item, Radio Group, Select, Separator, Spinner, Switch, Textarea, Tooltip
- Installs with a ReUI Pro or Ultimate license; setup: https://reui.io/docs/license-setup

## Best for

A catalog product with a 5 image thumbnail dropzone, price and compare at price, SKU, stock and collection chips

## Agent notes

- Replace `DEFAULT_PRODUCT_VALUES`, `CATEGORY_OPTIONS`, `COLLECTION_OPTIONS` and the Unsplash `PRODUCT_THUMBNAIL_FILES` in data.ts with your catalog
- Picked images stay in the browser: `onFilesChange` only sets `thumbnailCount`, so upload the `useFileUpload` files to your storage
- `handleSubmit` toasts the `DEFAULT_PRODUCT_VALUES` name, not the typed one, and `handleSaveDraft` only shows a `toast.message`

## When not to use

- A product sold in sizes or colors, where each combination needs its own SKU row: use [Product Setup Wizard](https://reui.io/blocks/application/wizard/wizard-6.md) (`get_block("wizard-6")`)
- A meeting booked for several members on one day, with an image drop zone: use [Create Schedule](https://reui.io/blocks/application/schedule/schedule-6.md) (`get_block("schedule-6")`)

## Third-party libraries

- Sonner v2: [API reference](https://sonner.emilkowal.ski/toast), [docs](https://sonner.emilkowal.ski/getting-started)

## Install

```bash
npx shadcn@latest add @reui/form-12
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
