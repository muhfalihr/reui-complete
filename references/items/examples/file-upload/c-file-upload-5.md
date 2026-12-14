# Shadcn Progress List

> Progress file upload

- Type: example, free and open source (MIT)
- Component: [File Upload](https://reui.io/components/file-upload.md)
- Page: https://reui.io/components/file-upload/c-file-upload-5
- Docs (Base UI): https://reui.io/docs/components/base/file-upload.md
- Docs (Radix UI): https://reui.io/docs/components/radix/file-upload.md
- MCP: `get_example("c-file-upload-5")`
- Registry item: https://reui.io/r/styles/base-nova/c-file-upload-5.json
- Uses: Alert, Badge, Button, Progress

## Best for

A stacked list of cards, each with a thin bar while sending and an inline retry alert, under completed, failed and uploading counts

## Agent notes

- `simulateUpload` runs a 500ms timer that advances progress and fails files at random; replace that effect with your upload's progress events
- `defaultImages` adds 2 finished grayscale picsum.photos rows; remove them or map the user's stored files

## When not to use

- Documents laid out in columns for name, type, size and actions: use [Table](https://reui.io/components/file-upload/c-file-upload-6.md) (`get_example("c-file-upload-6")`)

## Install

```bash
npx shadcn@latest add @reui/c-file-upload-5
```

## About Shadcn File Upload

### When to use

- Profile pictures and cover banners replaced by one pick or drop, with an instant local preview
- Multi file drop zones that check type, size and count, then list picks as thumbnails, cards or table rows
- Upload queues with per file progress and retry, and photo grids put in order by drag before saving

### When not to use

- Chips for files sent with a chat message, in the composer or the reply: use [Attachment](https://reui.io/components/attachment.md) (`get_component("attachment")`)
- A colored document icon labeled with its format, such as PDF or XLSX: use [File Type](https://reui.io/components/file-type.md) (`get_component("file-type")`)
- A meeting or booking form where an image drop is one field among many: use the [Schedule blocks](https://reui.io/blocks/application/schedule.md)

### Agent notes

- No example sends a picked `File` to a server; picks stay in React state until you add the upload request

Every ReUI item has a twin like this one; the index is https://reui.io/llms.txt. Agents with the ReUI MCP (https://reui.io/docs/mcp) get the same guidance from the getters named above.
