# Shadcn Avatar Group

> Basic avatar group

- Type: example, free and open source (MIT)
- Component: [Avatar](https://reui.io/components/avatar.md)
- Page: https://reui.io/components/avatar/c-avatar-10
- Docs (Base UI): https://ui.shadcn.com/docs/components/base/avatar.md
- Docs (Radix UI): https://ui.shadcn.com/docs/components/radix/avatar.md
- MCP: `get_example("c-avatar-10")`
- Registry item: https://reui.io/r/styles/base-nova/c-avatar-10.json
- Uses: Avatar

## Best for

A stack of 3 overlapping photos with a background ring and no count chip at the end

## When not to use

- More people than fit in the row, so the hidden rest needs a +N tally: use [Group With Count](https://reui.io/components/avatar/c-avatar-11.md) (`get_example("c-avatar-11")`)

## Install

```bash
npx shadcn@latest add @reui/c-avatar-10
```

## About Shadcn Avatar

### When to use

- Profile photos with initials or a user icon that stand in when the picture is missing or fails
- Presence dots, verified marks and number badges pinned to the corners of a person's photo
- Overlapping team stacks, social proof rows and user chips inside buttons or account triggers

### When not to use

- An account panel opened from a trigger, with the name, email and grouped actions: use [Dropdown Menu](https://reui.io/components/dropdown-menu.md) (`get_component("dropdown-menu")`)
- A full account settings page where a person edits photo, name and details: use the [Profile blocks](https://reui.io/blocks/application/profile.md)
- A workspace members directory with roles, invites and access status: use the [Users blocks](https://reui.io/blocks/solutions/users.md)

### Agent notes

- Initials inside `AvatarFallback` are typed by hand in every example; derive them from each person's name rather than copying the sample letters
- A square `Avatar` needs the same radius on `AvatarImage`, `AvatarFallback` and its after pseudo element border, since all 3 default to round

Every ReUI item has a twin like this one; the index is https://reui.io/llms.txt. Agents with the ReUI MCP (https://reui.io/docs/mcp) get the same guidance from the getters named above.
