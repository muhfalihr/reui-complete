# Shadcn Assistant Reply

> Single file attachment in an assistant reply

- Type: example, free and open source (MIT)
- Component: [Attachment](https://reui.io/components/attachment.md)
- Page: https://reui.io/components/attachment/c-attachment-1
- Docs (Base UI): https://ui.shadcn.com/docs/components/base/attachment.md
- Docs (Radix UI): https://ui.shadcn.com/docs/components/radix/attachment.md
- MCP: `get_example("c-attachment-1")`
- Registry item: https://reui.io/r/styles/base-nova/c-attachment-1.json
- Uses: Attachment

## Best for

A full width report card under a reply paragraph, with type and size and a secondary download button

## Agent notes

- The download `AttachmentAction` has no handler yet, so wire it to the file it names

## When not to use

- Files the user still has to pick from their own device: use [File Picker](https://reui.io/components/attachment/c-attachment-6.md) (`get_example("c-attachment-6")`)
- A file still in flight or failed that needs a retry or cancel: use [Upload Queue](https://reui.io/components/attachment/c-attachment-5.md) (`get_example("c-attachment-5")`)

## Install

```bash
npx shadcn@latest add @reui/c-attachment-1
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
