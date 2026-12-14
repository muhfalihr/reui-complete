# Shadcn Undo & Redo

> Undo and redo toolbar

- Type: example, free and open source (MIT)
- Component: [Signature Pad](https://reui.io/components/signature-pad.md)
- Page: https://reui.io/components/signature-pad/c-signature-pad-2
- Docs (Base UI): https://reui.io/docs/components/base/signature-pad.md
- Docs (Radix UI): https://reui.io/docs/components/radix/signature-pad.md
- MCP: `get_example("c-signature-pad-2")`
- Registry item: https://reui.io/r/styles/base-nova/c-signature-pad-2.json
- Uses: Button Group, Kbd, Signature Pad

## Best for

History buttons in a row above the pad, a Ctrl Z hint on wider screens and a labelled Clear at the far end

## Agent notes

- Nothing reads the strokes `SignaturePad` holds; pass it `onValueChange` or `apiRef` to keep the signature

## When not to use

- A signing card that also picks ink color and line weight and downloads the result: use [Signing Workspace](https://reui.io/components/signature-pad/c-signature-pad-4.md) (`get_example("c-signature-pad-4")`)

## Install

```bash
npx shadcn@latest add @reui/c-signature-pad-2
```

## About Shadcn Signature Pad

### When to use

- Contracts, agreements and statements of work signed in place, down to initials per clause
- Required form fields, proof of delivery on a phone and a profile signature reused on documents
- Mouse, finger or stylus ink exported as PNG, JPEG, SVG or JSON, or uploaded as an image Blob

### When not to use

- A sign in or sign up page where people type an email and a password: use the [Auth blocks](https://reui.io/blocks/application/auth.md)
- A scanned or photographed mark the signer already has as an image: use [File Upload](https://reui.io/components/file-upload.md) (`get_component("file-upload")`)
- A whole data entry page of typed fields with nothing drawn by hand: use the [Form blocks](https://reui.io/blocks/application/form.md)

### Agent notes

- Image exports draw ink with no `color` of its own in black, on a transparent background except `jpeg`; pass `background` for paper white
- `readOnly` locks a signed pad at full ink strength while `disabled` dims it; both stop input and drop the area from the tab order
- With `name` set, keep `format` as `svg` or `json`; `png` and `jpeg` rasterize the hidden form field after every stroke

Every ReUI item has a twin like this one; the index is https://reui.io/llms.txt. Agents with the ReUI MCP (https://reui.io/docs/mcp) get the same guidance from the getters named above.
