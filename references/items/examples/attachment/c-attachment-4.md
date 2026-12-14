# Shadcn Three Sizes

> Three sizes carrying three levels of an answer

- Type: example, free and open source (MIT)
- Component: [Attachment](https://reui.io/components/attachment.md)
- Page: https://reui.io/components/attachment/c-attachment-4
- Docs (Base UI): https://ui.shadcn.com/docs/components/base/attachment.md
- Docs (Radix UI): https://ui.shadcn.com/docs/components/radix/attachment.md
- MCP: `get_example("c-attachment-4")`
- Registry item: https://reui.io/r/styles/base-nova/c-attachment-4.json
- Uses: Attachment

## Best for

Default, sm and xs cards stacked under text labels to rank a deliverable, its working files and cited snippets

## Agent notes

- Keep `tabIndex` on the xs `AttachmentGroup` while its chips hold no buttons, or keyboard users cannot scroll it

## When not to use

- A single returned report that the reader downloads from the card: use [Assistant Reply](https://reui.io/components/attachment/c-attachment-1.md) (`get_example("c-attachment-1")`)

## Install

```bash
npx shadcn@latest add @reui/c-attachment-4
```

## About Shadcn Attachment

### When to use

- Files carried by a chat turn, as chips in a composer tray or cards in an assistant reply
- Upload queues and pickers where each file reads as idle, uploading, processing, failed or done
- Rows of image thumbnails or file chips that scroll sideways on one line instead of wrapping

### When not to use

- A drop zone that takes files dragged in from the desktop: use [File Upload](https://reui.io/components/file-upload.md) (`get_component("file-upload")`)
- A colored format badge that labels a document by its extension, such as PDF: use [File Type](https://reui.io/components/file-type.md) (`get_component("file-type")`)
- An upload list where each row needs a bar filling toward 100 percent: use [Progress](https://reui.io/components/progress.md) (`get_component("progress")`)

### Agent notes

- `Attachment` uploads nothing and only styles the `state` you pass, so set `state` from your own transfer code
- The radix `Button` behind `AttachmentAction` sets no `type`, so pass `type` button inside a `form` or it submits

Every ReUI item has a twin like this one; the index is https://reui.io/llms.txt. Agents with the ReUI MCP (https://reui.io/docs/mcp) get the same guidance from the getters named above.
