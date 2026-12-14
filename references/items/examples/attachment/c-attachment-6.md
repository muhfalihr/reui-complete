# Shadcn File Picker

> File picker that fills an attachment tray

- Type: example, free and open source (MIT)
- Component: [Attachment](https://reui.io/components/attachment.md)
- Page: https://reui.io/components/attachment/c-attachment-6
- Docs (Base UI): https://ui.shadcn.com/docs/components/base/attachment.md
- Docs (Radix UI): https://ui.shadcn.com/docs/components/radix/attachment.md
- MCP: `get_example("c-attachment-6")`
- Registry item: https://reui.io/r/styles/base-nova/c-attachment-6.json
- Uses: Attachment

## Best for

A dashed idle card that opens the system dialog, then lists picks as sm rows with image previews, sizes and limit errors

## Agent notes

- Nothing sends the picked `files`; hand them to your upload code and move each row off `state` idle as it goes
- The limits are the `maxFiles`, `maxSize` and `accept` options of `useFileUpload`; the `AttachmentDescription` text repeats size and type, so edit both

## When not to use

- Picking by dragging files from the desktop onto a drop zone: use [File Upload](https://reui.io/components/file-upload.md) (`get_component("file-upload")`)
- Files already uploading or failed that need a retry and cancel: use [Upload Queue](https://reui.io/components/attachment/c-attachment-5.md) (`get_example("c-attachment-5")`)

## Install

```bash
npx shadcn@latest add @reui/c-attachment-6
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
