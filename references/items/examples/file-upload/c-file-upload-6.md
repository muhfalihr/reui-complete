# Shadcn Table

> Table file upload

- Type: example, free and open source (MIT)
- Component: [File Upload](https://reui.io/components/file-upload.md)
- Page: https://reui.io/components/file-upload/c-file-upload-6
- Docs (Base UI): https://reui.io/docs/components/base/file-upload.md
- Docs (Radix UI): https://reui.io/docs/components/radix/file-upload.md
- MCP: `get_example("c-file-upload-6")`
- Registry item: https://reui.io/r/styles/base-nova/c-file-upload-6.json
- Uses: Alert, Badge, Button, Table

## Best for

Rows in a Table with type and size columns, a ring around each icon while sending, and per row download, delete or retry

## Agent notes

- The download `Button` in each row has no `onClick`; point it at the file's `preview` URL or your storage link
- `defaultFiles` seeds 4 finished rows whose /media/files URLs are placeholders; replace them with the user's stored files
- `simulateUpload` fakes progress on a timer and marks about 1 in 10 finished files as failed; wire real upload events instead

## When not to use

- A lighter list of cards with a bar under each name and no columns: use [Progress List](https://reui.io/components/file-upload/c-file-upload-5.md) (`get_example("c-file-upload-5")`)

## Install

```bash
npx shadcn@latest add @reui/c-file-upload-6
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
