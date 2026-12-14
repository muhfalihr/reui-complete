# Component map: which ReUI component owns which job

One entry per ReUI component, generated from its category page and its API docs: what it is for, when another component fits better, the notes to read before coding, every worked example, and the parts its API is documented under. Read the entry, then go to the API for the part you need (`node scripts/reui.mjs api <component> --section "<part>"`).

## alert

Displays a callout for user attention, such as a success message, warning, or error.

Use it for:
- Inline status messages in the page for success, info, warning and error outcomes
- Notices that offer a next step, such as a security update, a renewal reminder or a plan upgrade
- Status rows set inside a Frame panel, such as service health, deploy results and message notifications

Reach for something else when:
- A yes or no decision that must be answered before the page goes on -> [Alert Dialog](categories/alert-dialog.md) (component)
- A brief confirmation that floats in a corner and disappears by itself -> [Sonner](categories/sonner.md) (component)
- A complete modal task, such as a plan cancellation form that holds a warning banner -> [Dialog blocks](blocks/application/dialog.md) (page)

Read before coding:
- Every `Alert` sets `role` alert, an assertive live region; pass `role` status for a notice that is not urgent
- `AlertTitle` carries a 1 line clamp by default, so copy longer than a heading goes in `AlertDescription`
- `Alert` has no open state or close part, so a Dismiss button must unmount it from state you own

Examples (20), each with its source under `data/registry/`:
- [Title & Description](items/examples/alert/c-alert-1.md) (`c-alert-1`) - The plain default tone with just a title and a description line, no icon, color or buttons
- [Leading Icon](items/examples/alert/c-alert-2.md) (`c-alert-2`) - A check mark in the leading column of a neutral card toned notice, with no color or actions
- [Icon & Actions](items/examples/alert/c-alert-3.md) (`c-alert-3`) - The full row: shield icon, title, description and an outline Dismiss beside a solid Update button
- [Payment Failure](items/examples/alert/c-alert-4.md) (`c-alert-4`) - A destructive payment failure whose description holds a bulleted checklist of details to fix
- [Info Variant](items/examples/alert/c-alert-5.md) (`c-alert-5`) - The info variant with a tinted border, fill and circle icon for a notice worth reading closely
- [Success Variant](items/examples/alert/c-alert-6.md) (`c-alert-6`) - The success variant with a check icon, confirming everything works and the user can carry on
- [Warning Variant](items/examples/alert/c-alert-7.md) (`c-alert-7`) - The warning variant with a triangle icon, pointing the user to settings or support
- [Error Variant](items/examples/alert/c-alert-8.md) (`c-alert-8`) - The destructive variant for a failed action, asking the user to try again or contact support
- [Invert Variant](items/examples/alert/c-alert-9.md) (`c-alert-9`) - The invert variant: a dark solid bar with light text and a success colored icon for contrast
- [Title & Actions](items/examples/alert/c-alert-10.md) (`c-alert-10`) - A single title line paired with Dismiss and Update, leaving the description out entirely
- [Description & Actions](items/examples/alert/c-alert-11.md) (`c-alert-11`) - Muted body copy beside Dismiss and Update with no title above it, for one sentence prompts
- [Frame Reset Borders](items/examples/alert/c-alert-12.md) (`c-alert-12`) - A system update notice filling a Frame panel edge to edge, with a destructive tinted info icon and no actions
- [Stacked in Frame](items/examples/alert/c-alert-13.md) (`c-alert-13`) - A stacked Frame pair: a deploy success above a resource limit warning with a Verify button
- [Frame With Actions](items/examples/alert/c-alert-14.md) (`c-alert-14`) - A borderless default notice in a Frame panel with an emerald shield, a longer security message and 2 buttons
- [Pro Upsell](items/examples/alert/c-alert-15.md) (`c-alert-15`) - A Pro upsell on the dark invert variant, with a yellow bolt and a blue Upgrade button beside Dismiss
- [Urgent Billing](items/examples/alert/c-alert-16.md) (`c-alert-16`) - An expiring subscription notice in the destructive tint, with a credit card icon and a Renew Now button
- [Service Status](items/examples/alert/c-alert-17.md) (`c-alert-17`) - A 2 row service health summary, a connected database over an API latency warning with Retry, on clear fills
- [Feature Discovery](items/examples/alert/c-alert-18.md) (`c-alert-18`) - A feature announcement on the info tint, with an icon only close button and an Explore features link below the copy
- [Direct Message](items/examples/alert/c-alert-19.md) (`c-alert-19`) - A direct message notice with the sender's avatar, a one line quoted preview and View and Reply buttons
- [Comment Mention](items/examples/alert/c-alert-20.md) (`c-alert-20`) - A comment mention on the dark invert surface, with avatar, dimmed action text and a blue View button

API parts in `references/api/base/alert.md`: Props
Commands: `node scripts/reui.mjs api alert`, `props alert`, `check alert <prop>`

## autocomplete

An input that suggests options as you type.

Use it for:
- Search and filter fields that suggest matching options while the user types
- People and record lookups, grouped by team or fetched from a server as the query changes
- Form fields whose typed or picked text is validated with the rest of the form on submit

Reach for something else when:
- A selection that stores the chosen option rather than typed text, or several as chips -> [Combobox](categories/combobox.md) (component)
- Options nested in levels that the user drills into one level at a time -> [Cascader](categories/cascader.md) (component)
- A palette of app actions and keyboard shortcuts, often opened in a dialog -> [Command](categories/command.md) (component)

Read before coding:
- `value` and `onValueChange` carry the input text as a string; picking an item only fills that text and stores no item object
- Both twins are built on `@base-ui/react`, so installing it in a radix project adds Base UI as a dependency
- A Server Component cannot create the function child of `AutocompleteList`, so the file that renders it needs a use client directive

Examples (12), each with its source under `data/registry/`:
- [Basic](items/examples/autocomplete/c-autocomplete-1.md) (`c-autocomplete-1`) - The minimal uncontrolled setup, with 41 tag and component names matched by the built in filter
- [Disabled](items/examples/autocomplete/c-autocomplete-2.md) (`c-autocomplete-2`) - A field locked from the root, so the input takes no focus and its list never opens
- [Auto Highlight](items/examples/autocomplete/c-autocomplete-3.md) (`c-autocomplete-3`) - The first match highlighted as soon as the user types, so Enter fills the input without arrow keys
- [Labeled](items/examples/autocomplete/c-autocomplete-4.md) (`c-autocomplete-4`) - A shadcn Label stacked above the input and tied to it by a shared id, with auto highlight on
- [Clear Button](items/examples/autocomplete/c-autocomplete-5.md) (`c-autocomplete-5`) - A query held in React state, with an X inside the input that appears once text is typed and empties it
- [Trigger Button](items/examples/autocomplete/c-autocomplete-6.md) (`c-autocomplete-6`) - A chevron button at the end of the input that opens the full list before anything is typed
- [Clear & Trigger](items/examples/autocomplete/c-autocomplete-7.md) (`c-autocomplete-7`) - Both end buttons at the default h-8 size in one spot: the chevron opens the list while empty, the X takes over once text is typed
- [Groups & Labels](items/examples/autocomplete/c-autocomplete-8.md) (`c-autocomplete-8`) - A people directory of 26 users in 6 teams under sticky labels, matched on name, team or job title
- [Search Results](items/examples/autocomplete/c-autocomplete-9.md) (`c-autocomplete-9`) - A debounced lookup of 25 developers with a spinner, error text and result count in a status line
- [Small](items/examples/autocomplete/c-autocomplete-10.md) (`c-autocomplete-10`) - The sm size at h-7 with the clear X and chevron, for dense filter bars and toolbars
- [Large](items/examples/autocomplete/c-autocomplete-11.md) (`c-autocomplete-11`) - The lg size at h-9, keeping the chevron and clear X, for a search bar that leads a page
- [Form Integration](items/examples/autocomplete/c-autocomplete-12.md) (`c-autocomplete-12`) - A React Hook Form field checked by zod that rejects text matching no item, with the error shown on submit

API parts in `references/api/base/autocomplete.md`: (no sub-headings)
Commands: `node scripts/reui.mjs api autocomplete`, `props autocomplete`, `check autocomplete <prop>`

## badge

Badges are used to highlight items, notify users, or display statuses.

Use it for:
- Status and severity labels in solid, light and outline tones for success, warning, info and errors
- Counts and short tags such as an unread number or a New marker, sized to the text around them
- Compact chips pairing a label with an icon, a dot, an avatar, a flag or a remove control, or acting as a link

Reach for something else when:
- An action that saves, opens or submits a form when pressed -> [Button](categories/button.md) (component)
- Helper text revealed when a control is hovered or focused -> [Tooltip](categories/tooltip.md) (component)
- A finished KPI or profile tile with a trend or status chip as one detail -> [Card blocks](blocks/application/card.md) (page)

Read before coding:
- Import `Badge` from `@/components/reui/badge`; the shadcn `Badge` of the same name lacks `size`, `radius` and the success, info and warning variants
- The default `radius` follows the style, square in lyra and sera and a pill in maia, luma and rhea; `radius` full gives a pill in every style

Examples (25), each with its source under `data/registry/`:
- [Default](items/examples/badge/c-badge-1.md) (`c-badge-1`) - The plain call with no variant prop, filled with the theme primary and its foreground text
- [Secondary](items/examples/badge/c-badge-2.md) (`c-badge-2`) - A lower emphasis fill from the secondary token, for metadata that sits beside a primary label
- [Destructive](items/examples/badge/c-badge-3.md) (`c-badge-3`) - The loudest error state, a solid destructive fill with white text for failed or blocked records
- [Success](items/examples/badge/c-badge-4.md) (`c-badge-4`) - A solid success fill with white text for paid, passing or live records at full emphasis
- [Info](items/examples/badge/c-badge-5.md) (`c-badge-5`) - A solid info fill with white text for neutral notices such as Beta, Syncing or Preview
- [Warning](items/examples/badge/c-badge-6.md) (`c-badge-6`) - A solid warning fill with white text for pending, expiring or degraded states
- [Outline](items/examples/badge/c-badge-7.md) (`c-badge-7`) - A neutral border around inherited text color, transparent in light mode and lightly filled in dark
- [Primary Outline](items/examples/badge/c-badge-8.md) (`c-badge-8`) - A neutral border with only the label text in the primary color and no tinted fill
- [Destructive Outline](items/examples/badge/c-badge-9.md) (`c-badge-9`) - An error flagged by destructive foreground text alone, inside a neutral border with no tint
- [Info Outline](items/examples/badge/c-badge-10.md) (`c-badge-10`) - Info foreground text in a neutral outline, for notices that need no colored fill in dense tables
- [Success Outline](items/examples/badge/c-badge-11.md) (`c-badge-11`) - A low emphasis done or paid status, success foreground text set inside the neutral border
- [Warning Outline](items/examples/badge/c-badge-12.md) (`c-badge-12`) - The quietest pending or expiring flag, warning foreground text with a neutral border and no tint
- [Primary Light](items/examples/badge/c-badge-13.md) (`c-badge-13`) - A faint primary tint with primary text and border, softer than the solid primary fill
- [Destructive Light](items/examples/badge/c-badge-14.md) (`c-badge-14`) - A pale destructive tint behind destructive text, for errors that sit in dense rows
- [Success Light](items/examples/badge/c-badge-15.md) (`c-badge-15`) - Success text on a faint success tint, a soft chip for active, paid or approved
- [Info Light](items/examples/badge/c-badge-16.md) (`c-badge-16`) - An info tint with info text and a matching faint border, for feature or release markers
- [Warning Light](items/examples/badge/c-badge-17.md) (`c-badge-17`) - A faint warning tint behind warning text, which keeps pending or trial states readable at small sizes
- [Sizes](items/examples/badge/c-badge-18.md) (`c-badge-18`) - The sm, default and lg sizes in one row, 18, 20 and 22px tall, to match a label to nearby text
- [Full Radius](items/examples/badge/c-badge-19.md) (`c-badge-19`) - Pill counts and New tags at 3 sizes, then the pill on outline, secondary and success light
- [With Icon](items/examples/badge/c-badge-20.md) (`c-badge-20`) - An outline label led by a check glyph that the primitive sizes to 12px with no class of its own
- [Dismiss Button](items/examples/badge/c-badge-21.md) (`c-badge-21`) - An outline tag ending in an X inside a ghost icon button shrunk to 12px, for removable filters
- [Status Dot](items/examples/badge/c-badge-22.md) (`c-badge-22`) - A 5px round dot in the current text color ahead of the label, on an info light chip for live states
- [As Link](items/examples/badge/c-badge-23.md) (`c-badge-23`) - An outline label rendered as an anchor, so the whole chip navigates and takes keyboard focus
- [With Avatar](items/examples/badge/c-badge-24.md) (`c-badge-24`) - A person chip with a 14px avatar photo, a first name and a trailing remove X in one outline label
- [With Flag](items/examples/badge/c-badge-25.md) (`c-badge-25`) - A country chip with an 18px flag image ahead of the name, for locale, region or shipping tags

API parts in `references/api/base/badge.md`: Props
Commands: `node scripts/reui.mjs api badge`, `props badge`, `check badge <prop>`

## cascader

A nested multi-level combobox with drill-down navigation, breadcrumbs, search and custom rows.

Use it for:
- Form fields that commit one value from a nested tree, such as a category, region, file or department
- Picking several nodes at once, such as permissions, report columns or shipping zones with cascading checks
- Deep or large hierarchies as Miller columns, an expanding tree, an inline panel or levels fetched on demand

Reach for something else when:
- A short flat list of options with no nesting -> [Select](categories/select.md) (component)
- A folder hierarchy browsed on the page rather than picked into a form field -> [Tree](categories/tree.md) (component)
- A table of records whose cells are edited in place and saved together -> [Editing blocks](blocks/data-grid/editing.md) (page)

Read before coding:
- Parts live in separate files with no index: `CascaderItems` comes from `cascader-item`, while `CascaderInput` and `CascaderValue` come from `cascader-nav`
- Give every node a `value` that is unique across the whole tree, not only within its level; a repeated `value` silently drops the later row

Examples (21), each with its source under `data/registry/`:
- [Attribute Picker](items/examples/cascader/c-cascader-1.md) (`c-cascader-1`) - Person, company and workspace fields with a type icon per row, counts on branches and a trigger path capped at 3 segments
- [Multi-Select Cap](items/examples/cascader/c-cascader-2.md) (`c-cascader-2`) - Product area permissions like billing and deployments, capped at 5, with one disabled row and a clear X over the trigger and in the footer
- [Deep Search](items/examples/cascader/c-cascader-3.md) (`c-cascader-3`) - A source file tree whose search reaches files below the open folder, with folder paths telling repeated names like page.tsx apart
- [Footer Flyout](items/examples/cascader/c-cascader-4.md) (`c-cascader-4`) - A property picker whose footer opens a flyout of 7 app and data source logos in 2 named groups
- [Avatar Rows](items/examples/cascader/c-cascader-5.md) (`c-cascader-5`) - An assignee picker by team, each member row with a photo, an online or away dot and a seniority chip, and the face repeated in the trigger
- [Path Formatting](items/examples/cascader/c-cascader-6.md) (`c-cascader-6`) - A connected app tree with a toggle that switches the trigger between collapsed, full, tail, leaf and a custom 2 line readout
- [Embedded Panel](items/examples/cascader/c-cascader-7.md) (`c-cascader-7`) - A docs table of contents searched and drilled right on the page inside a Card, with the list height capped at 240px
- [Flat Data](items/examples/cascader/c-cascader-8.md) (`c-cascader-8`) - Region and department rows as a database returns them, unsorted with a parent id each, plus a footer command that resets the pick
- [Controlled State](items/examples/cascader/c-cascader-9.md) (`c-cascader-9`) - A restaurant menu where outside code drives the open level and search text, and each commit reports its reason and full path
- [Translated Labels](items/examples/cascader/c-cascader-10.md) (`c-cascader-10`) - Data and chrome both in German, down to plural forms like 1 Land and 2 Länder and the arrow key hint read to screen readers
- [Two-Line Rows](items/examples/cascader/c-cascader-11.md) (`c-cascader-11`) - Data center locations from country to city, each row a tile plus a second line of counts or region codes, with China locked
- [Native Form Field](items/examples/cascader/c-cascader-12.md) (`c-cascader-12`) - An uncontrolled support topic field in a labelled form, its popup matched to the trigger width and its pick read back from FormData
- [Columns Mode](items/examples/cascader/c-cascader-13.md) (`c-cascader-13`) - Video, audio and article items grouped by library and collection, with a hued tile per library and a runtime chip on items and the trigger
- [Tree Mode](items/examples/cascader/c-cascader-14.md) (`c-cascader-14`) - A move to destination picker whose root level splits into Recently used and All spaces, reordering each time a folder is picked
- [Async Loading](items/examples/cascader/c-cascader-15.md) (`c-cascader-15`) - Repositories, releases and paged release assets fetched on demand, with a toned badge per row and a button that fails the next request
- [Virtualized List](items/examples/cascader/c-cascader-16.md) (`c-cascader-16`) - Nearly 3,000 generated sales markets with flags, a territory name and a reach badge toned by subscriber tier
- [Removable Chips](items/examples/cascader/c-cascader-17.md) (`c-cascader-17`) - A report builder that adds table columns several at a time, counting them in the trigger and listing each as a removable chip below
- [Tree Multi-Select](items/examples/cascader/c-cascader-18.md) (`c-cascader-18`) - Shipping zones by continent, region and country, where 1 press takes a whole region and the trigger names top picks plus a country total
- [Color Dots](items/examples/cascader/c-cascader-19.md) (`c-cascader-19`) - Workflow fields such as status, priority, severity and effort, each value marked by a colored dot that the trigger repeats beside its group
- [Inherited Colors](items/examples/cascader/c-cascader-20.md) (`c-cascader-20`) - A chart of accounts where any level can be booked, each row with its ledger code and spend, and the picked tile filled in place of a check
- [Global Search](items/examples/cascader/c-cascader-21.md) (`c-cascader-21`) - A labelled store taxonomy preset to Headphones, with 2 Chargers rows under different branches told apart by their trail

API parts in `references/api/base/cascader.md`: Cascader, Parts, Optional parts, Types, Hooks, Guides, Advanced, Internal exports
Commands: `node scripts/reui.mjs api cascader`, `props cascader`, `check cascader <prop>`

## code-block

A shadcn code block with Shiki syntax highlighting, streaming, diffs, code folding and per-line interaction for AI chat and agent UIs.

Use it for:
- Assistant replies and agent output that stream code, or lines a reader picks to ask about
- Code review of diffs, git patches and diagnostics, with accept, reject and fix actions
- Docs snippets and terminal or test logs with line numbers, copy, wrap, folding and search

Reach for something else when:
- A full assistant conversation screen with thread list, transcript and composer -> [AI Chat blocks](blocks/ai-agents/ai-chat.md) (page)
- A discount or promo code shown for a shopper to copy at checkout -> [Coupon blocks](blocks/ecommerce/coupon.md) (page)
- A release console with environment lanes, a deploy history grid and streaming logs -> [Dev Ops blocks](blocks/solutions/dev-ops.md) (page)

Read before coding:
- Line specs such as `highlightedLines`, `diff` and `folded` count source lines from 1, whatever `startLine` prints in the gutter
- `maxLines` caps height only on the built-in surface; with `CodeBlockContent` inside your own `ScrollArea`, cap that viewport yourself
- Hoist `transformers` to module scope; a new array on every render re-tokenizes the whole file

Examples (27), each with its source under `data/registry/`:
- [Basic](items/examples/code-block/c-code-block-1.md) (`c-code-block-1`) - A static TypeScript snippet with line numbers, the resolved language label and a header copy button
- [Pinned Copy](items/examples/code-block/c-code-block-2.md) (`c-code-block-2`) - A headerless snippet whose outlined copy button floats over the code, with both axes scrolled by a capped shadcn ScrollArea
- [Streaming Agent](items/examples/code-block/c-code-block-3.md) (`c-code-block-3`) - A route handler typed out 3 characters per tick, with a Generating badge, a Replay button and a ScrollArea that follows the caret
- [AI Chat](items/examples/code-block/c-code-block-4.md) (`c-code-block-4`) - A 2 turn Frame transcript with avatars, where the streamed reply splits into prose paragraphs and a fenced snippet with copy
- [Diff Summary](items/examples/code-block/c-code-block-5.md) (`c-code-block-5`) - Removed and added lines of a single file marked by number through the diff prop, under a header holding only filename and copy
- [Transformer Diff](items/examples/code-block/c-code-block-6.md) (`c-code-block-6`) - A hand written shiki transformer that tags lines 2 and 3 as removed and added, hoisted to module scope so renders skip re-tokenizing
- [Highlights](items/examples/code-block/c-code-block-7.md) (`c-code-block-7`) - A connection config with lines 2 to 4 tinted from a range string and 2 identifiers marked wherever they appear
- [Focus Walkthrough](items/examples/code-block/c-code-block-8.md) (`c-code-block-8`) - A 3 step tour of a checkout function, chosen with pressed buttons in the header, with a step counter and the other lines dimmed
- [Terminal Output](items/examples/code-block/c-code-block-9.md) (`c-code-block-9`) - Build output with highlighting turned off so shiki never loads, under a Terminal header with wrap and copy controls
- [Long File](items/examples/code-block/c-code-block-10.md) (`c-code-block-10`) - A generated file excerpt numbered from 120 and held near 8 rows by a ScrollArea that reads expanded state until Show more
- [Diagnostics & Actions](items/examples/code-block/c-code-block-11.md) (`c-code-block-11`) - A function with an error line and a warning line, tallied in header badges, where a Fix line button appears on hover over either
- [Line Selection](items/examples/code-block/c-code-block-12.md) (`c-code-block-12`) - Controlled click and shift click line picking that feeds a selected count badge, an Ask about button and a Clear button
- [Search In File](items/examples/code-block/c-code-block-13.md) (`c-code-block-13`) - A header search field that marks each case sensitive match, a badge counting matches in the source, and a floating copy button
- [File Tabs](items/examples/code-block/c-code-block-14.md) (`c-code-block-14`) - Snippets in tsx, Python, SQL and bash behind file tabs in a dense Frame header, each a ghost block with floating copy
- [Pre-Highlighted Lines](items/examples/code-block/c-code-block-15.md) (`c-code-block-15`) - Hand built tokens that color 4 Python keywords in light and dark, passed as lines so the client loads no highlighter
- [Before & After](items/examples/code-block/c-code-block-16.md) (`c-code-block-16`) - A loop refactored into a reduce, as 2 ghost blocks with Before and After headers in separate panels of one Frame
- [Soft Wrap](items/examples/code-block/c-code-block-17.md) (`c-code-block-17`) - A single line CSP string that starts wrapped, with wrap state lifted to the page so a badge reads Wrapped or Scrolling
- [Unified Patch](items/examples/code-block/c-code-block-18.md) (`c-code-block-18`) - A 2 file patch split into one block per file, each with plus and minus count badges and a download named after that file
- [Design Token Theme](items/examples/code-block/c-code-block-19.md) (`c-code-block-19`) - A rose, violet, emerald, sky and amber palette set as class variables on the block, stepping to lighter shades in dark mode
- [Always Dark](items/examples/code-block/c-code-block-20.md) (`c-code-block-20`) - A dark scoped hero snippet behind 3 window dots, carrying a highlight, a word mark, a diff pair and all 3 diagnostic levels
- [Dark Terminal](items/examples/code-block/c-code-block-21.md) (`c-code-block-21`) - A forced dark vitest log assembled span by span with light and dark hex colors, pass and fail marks and a summary row
- [Accept & Reject](items/examples/code-block/c-code-block-22.md) (`c-code-block-22`) - An agent fix in a ghost block inside a Card, with Reject and Accept in the footer that flip to a status line and Undo
- [Code Folding](items/examples/code-block/c-code-block-23.md) (`c-code-block-23`) - A sync function with 5 indentation regions, opening with its inner branch folded, plus Fold all and Unfold all in the header
- [Fix With AI](items/examples/code-block/c-code-block-24.md) (`c-code-block-24`) - A reduce missing its initial value flagged on line 3, where a Fix with AI button on that line swaps in patched source with Undo
- [Reference Lines](items/examples/code-block/c-code-block-25.md) (`c-code-block-25`) - A gutter plus button that adds the hovered line or the whole selection to a Card composer, where pressing a chip highlights its line
- [External Scroll](items/examples/code-block/c-code-block-26.md) (`c-code-block-26`) - A Card with 3 changed files that size to their content, scrolled together by one fixed height ScrollArea, each with count badges
- [ANSI Terminal](items/examples/code-block/c-code-block-27.md) (`c-code-block-27`) - Vitest stdout with raw SGR escapes turned into colored tokens by ansiToLines, forced dark, with escape free text for copy

API parts in `references/api/base/code-block.md`: CodeBlock, CodeBlockContent, CodeBlockCopyButton, CodeBlockDownloadButton, CodeBlockLineActions, CodeBlockExpandButton, useCodeBlockConfig, useCodeBlockFolding, useCodeBlockSelection, Helpers
Commands: `node scripts/reui.mjs api code-block`, `props code-block`, `check code-block <prop>`

## color-picker

A shadcn color picker with a saturation area, hue, opacity and channel sliders, a hue wheel, HEX, RGB, HSL, HSB and OKLCH fields, swatches and an eye dropper.

Use it for:
- Brand, accent and theme token settings kept as a hex, rgb or oklch string
- Label, text and highlight colors chosen from a fixed palette of named presets
- Design and drawing tools: fill and stroke inspectors, brush pickers, contrast checks and shade scales

Reach for something else when:
- A whole settings, profile or data entry screen with many fields and a save bar -> [Form blocks](blocks/application/form.md) (page)
- A full document writing surface with a formatting toolbar, lists and links -> [Rich Text Editor blocks](blocks/application/rich-text-editor.md) (page)

Read before coding:
- `ColorPicker` renders no wrapper element, so its children lay out in the parent; `className` on it styles only the trigger it draws when given no children
- A value passed in any syntax `parseColor` reads is accepted, but the next change comes back written in the root `format`
- Without `alpha`, opacity in a passed value is ignored on screen and every value the picker emits is opaque

Examples (15), each with its source under `data/registry/`:
- [Inline Panel](items/examples/color-picker/c-color-picker-1.md) (`c-color-picker-1`) - The default panel left open in a card, with opacity and 8 presets switched on through 2 root props
- [Popover](items/examples/color-picker/c-color-picker-2.md) (`c-color-picker-2`) - A root with no children, so it draws its own trigger and popover, uncontrolled from a default value in a Field
- [Color Input](items/examples/color-picker/c-color-picker-3.md) (`c-color-picker-3`) - Typed color codes in an uncontrolled ColorPickerInput, whose swatch button opens the default popover
- [Opacity](items/examples/color-picker/c-color-picker-4.md) (`c-color-picker-4`) - A translucent scrim laid over a gradient banner and previewed live through an inline style
- [Preset Swatches](items/examples/color-picker/c-color-picker-5.md) (`c-color-picker-5`) - An issue label editor with 9 named preset chips, a custom color fallback and Badge ink chosen for contrast
- [OKLCH Token](items/examples/color-picker/c-color-picker-6.md) (`c-color-picker-6`) - A theme token editor in OKLCH that flags colors outside sRGB and prints the CSS line, its copy button taking the bare value
- [Format Converter](items/examples/color-picker/c-color-picker-7.md) (`c-color-picker-7`) - A custom readout built on useColorPicker and formatColor that moves beside the area once its card is wide enough
- [Hue Wheel](items/examples/color-picker/c-color-picker-8.md) (`c-color-picker-8`) - A ring layout for a brush, with the area filling the wheel's hole and the format menu cut to 3 entries
- [Recent Colors](items/examples/color-picker/c-color-picker-9.md) (`c-color-picker-9`) - A hand composed popover whose history row dedupes picks and keeps the latest 8, newest first
- [Text & Highlight](items/examples/color-picker/c-color-picker-10.md) (`c-color-picker-10`) - A pair of ghost icon triggers whose underline bar mirrors the choice, each palette closing on a pick via controlled open state
- [Channel Sliders](items/examples/color-picker/c-color-picker-11.md) (`c-color-picker-11`) - Channel by channel RGB mixing headed by a round preview chip and the live rgb string in monospace
- [Design Inspector](items/examples/color-picker/c-color-picker-12.md) (`c-color-picker-12`) - A card of 3 independent, uncontrolled pickers whose triggers print the hex apart from its opacity percent
- [Contrast Checker](items/examples/color-picker/c-color-picker-13.md) (`c-color-picker-13`) - A swappable pair of default pickers scored by getContrastRatio against 3 WCAG thresholds for body and large text
- [Brand Scale](items/examples/color-picker/c-color-picker-14.md) (`c-color-picker-14`) - One typed base color expanded into a palette of standalone ColorPickerSwatch chips, each named for screen readers
- [Form Validation](items/examples/color-picker/c-color-picker-15.md) (`c-color-picker-15`) - A plain HTML form read through FormData, where the picker posts under name and Field swaps its hint for the error

API parts in `references/api/base/color-picker.md`: Value, i18n, ColorPicker, ColorPickerTrigger, ColorPickerValue, ColorPickerInput, ColorPickerContent, ColorPickerPanel, ColorPickerArea, ColorPickerSlider, ColorPickerWheel, ColorPickerFields, ColorPickerChannelInput, ColorPickerSwatches, ColorPickerSwatchItem, ColorPickerSwatch, ColorPickerEyeDropper, ColorPickerCopy, ColorPickerClear, useColorPicker, Helpers, Forms, Data Attributes, Keyboard, Accessibility
Commands: `node scripts/reui.mjs api color-picker`, `props color-picker`, `check color-picker <prop>`

## data-grid

A powerful TanStack Table v9 data grid with sorting, filtering, pagination, footer rows, drag-and-drop, row and column virtualization, infinite scroll, row pinning, tree rows, spreadsheet-style cell selection with clipboard and inline editing, and localized labels through one i18n prop.

Use it for:
- Admin and back office tables that sort, filter, paginate and select rows
- Spreadsheet style editing with cell selection, clipboard and inline edits
- Large record sets that need virtualized rows, columns or infinite scroll

Reach for something else when:
- A short static list of rows with no sorting or paging -> [Table](categories/table.md) (component)
- Records moved as cards between status columns -> [Kanban](categories/kanban.md) (component)
- A folder or category hierarchy with no columns of data -> [Tree](categories/tree.md) (component)

Read before coding:
- With `manualPagination`, pass the server total to `useTable` as `rowCount` as well as `recordCount`, or the page buttons never render
- Give `useTable` a stable `getRowId` whenever rows can be pinned, reordered or virtualized
- Swap `DataGridTable` for `DataGridTableVirtual` when rows need virtualization or infinite scroll

Examples (34), each with its source under `data/registry/`:
- [Pagination](items/examples/data-grid/c-data-grid-1.md) (`c-data-grid-1`) - A starting point for client side paging over an in-memory list of users
- [Cell Borders](items/examples/data-grid/c-data-grid-2.md) (`c-data-grid-2`) - Vertical lines between columns as well as rows, with the table set in a Card and the pager below it
- [Dense Layout](items/examples/data-grid/c-data-grid-3.md) (`c-data-grid-3`) - Shorter rows and tighter cell padding that fit more records into the same height
- [Borderless](items/examples/data-grid/c-data-grid-4.md) (`c-data-grid-4`) - Rows with no divider lines, rounded row ends and a colored presence dot on each avatar
- [Striped Rows](items/examples/data-grid/c-data-grid-5.md) (`c-data-grid-5`) - Alternating shaded rows with rounded ends that help the eye follow a record across columns
- [Auto Width](items/examples/data-grid/c-data-grid-6.md) (`c-data-grid-6`) - Columns that size to their content under an auto table layout, leaving each column size unused
- [Row Selection](items/examples/data-grid/c-data-grid-7.md) (`c-data-grid-7`) - A checkbox per row plus a header checkbox that selects the current page, held in controlled state
- [Expandable Rows](items/examples/data-grid/c-data-grid-8.md) (`c-data-grid-8`) - A chevron toggle that opens a short text note under each row, drawn by the column expanded content
- [Sub Table](items/examples/data-grid/c-data-grid-9.md) (`c-data-grid-9`) - Order rows that expand into a nested grid of line items, each with its own sorting and paging
- [Column Icons](items/examples/data-grid/c-data-grid-10.md) (`c-data-grid-10`) - An icon beside each header title, with sorting switched off so every header is a static label
- [Sortable Columns](items/examples/data-grid/c-data-grid-11.md) (`c-data-grid-11`) - Header buttons that step each column through ascending, descending and unsorted, with an arrow
- [Movable Columns](items/examples/data-grid/c-data-grid-12.md) (`c-data-grid-12`) - A header menu with sort entries plus Move to left and Move to right for reordering columns
- [Draggable Columns](items/examples/data-grid/c-data-grid-13.md) (`c-data-grid-13`) - Headers dragged sideways to reorder columns, with the new order applied by an arrayMove handler
- [Draggable Rows](items/examples/data-grid/c-data-grid-14.md) (`c-data-grid-14`) - A grip handle on each row for dragging it to a new position, with the carried row free to drift sideways
- [Column Resizing](items/examples/data-grid/c-data-grid-15.md) (`c-data-grid-15`) - Drag handles on header edges, with Staff stretching into spare width and the Status column locked
- [Pinnable Columns](items/examples/data-grid/c-data-grid-16.md) (`c-data-grid-16`) - An 8 column grid that scrolls sideways under a Name column pinned at the start, pinnable from each header
- [Sticky Header](items/examples/data-grid/c-data-grid-17.md) (`c-data-grid-17`) - A header that stays put while a page of 10 rows scrolls inside a fixed height area
- [Column Controls](items/examples/data-grid/c-data-grid-18.md) (`c-data-grid-18`) - Header menus that combine sort, pin, move and a column visibility list, plus resize handles
- [Card Container](items/examples/data-grid/c-data-grid-19.md) (`c-data-grid-19`) - A Card with a Users title, an Add User action and the pager in its footer around the rows
- [Column Visibility](items/examples/data-grid/c-data-grid-20.md) (`c-data-grid-20`) - A Columns button in the card header that opens checkboxes to show or hide each hideable column
- [Loading Skeleton](items/examples/data-grid/c-data-grid-21.md) (`c-data-grid-21`) - Skeleton rows drawn from markup set on each column, with an avatar and two text bars standing in for the User cell
- [CRUD Admin](items/examples/data-grid/c-data-grid-22.md) (`c-data-grid-22`) - A user admin list with search, a status filter popover showing counts, row checkboxes and a row actions menu
- [CRUD in Frame](items/examples/data-grid/c-data-grid-23.md) (`c-data-grid-23`) - Search, a status filter and row actions in a dense stacked Frame titled Team members, with no column resizing
- [Totals Footer](items/examples/data-grid/c-data-grid-24.md) (`c-data-grid-24`) - One footer row that sums every balance, with its label spanning the columns to the left
- [Summary Stats Footer](items/examples/data-grid/c-data-grid-25.md) (`c-data-grid-25`) - Two footer rows of statistics: lowest and highest balance, then the average and an active member count
- [Aggregate Footer](items/examples/data-grid/c-data-grid-26.md) (`c-data-grid-26`) - Footer cells under Balance and Transactions that each show the average over a min to max range
- [Local Infinite Scroll](items/examples/data-grid/c-data-grid-27.md) (`c-data-grid-27`) - A list of 200 in-memory rows windowed by a row virtualizer in a 480px box, with a sticky header and no pager
- [Remote Infinite Scroll](items/examples/data-grid/c-data-grid-28.md) (`c-data-grid-28`) - Feeds that append the next server page as the reader scrolls to the end
- [Row Pinning](items/examples/data-grid/c-data-grid-29.md) (`c-data-grid-29`) - Rows pinned above the rest from a pin column or row menu, kept across pages with a count and Unpin all
- [Tree Rows](items/examples/data-grid/c-data-grid-30.md) (`c-data-grid-30`) - A department, team and member hierarchy with expand toggles, where each page counts top level rows only
- [Spreadsheet Editing](items/examples/data-grid/c-data-grid-31.md) (`c-data-grid-31`) - A product sheet with range selection, a fill handle, paste, built-in and custom cell editors and a right-click menu
- [Column Virtualization](items/examples/data-grid/c-data-grid-32.md) (`c-data-grid-32`) - A matrix of 1000 rows by 36 metric columns, virtualized both ways, with edge columns pinned and 8 column jumps
- [Localized Labels](items/examples/data-grid/c-data-grid-33.md) (`c-data-grid-33`) - A language switch for English, German and Japanese that swaps the built-in menu, pager and selection strings
- [Server-Side Pagination](items/examples/data-grid/c-data-grid-34.md) (`c-data-grid-34`) - Records paged on the server, with sorting, search and a status filter sent to the API

API parts in `references/api/base/data-grid.md`: DataGrid, DataGridTableLayout, DataGridTableClassNames, DataGridContainer, DataGridScrollArea, DataGridTable, Grouped Headers, DataGridPagination, DataGridColumnHeader, DataGridColumnFilter, DataGridColumnVisibility, DataGridTableDnd, DataGridTableDndRows, Internationalization, DataGridTableVirtual, DataGridCellSelection, DataGridSelectionBar, DataGridTableRowPin, DataGridTableRowExpand, DataGridTableFoot, DataGridTableFootRow, DataGridTableFootRowCell, DOM Attributes
Commands: `node scripts/reui.mjs api data-grid`, `props data-grid`, `check data-grid <prop>`

## date-selector

A universal date selector component with multiple period types, filter modes, and flexible display options.

Use it for:
- Report and list filters on a day, month, quarter, half year or year with is, before, after or between
- Due date fields opened from a button into a popover or dialog and committed on Apply
- Localized pickers with translated months, a regional date format and a Monday first week

Reach for something else when:
- One day or a from and to span with no period tabs or operators -> [Calendar](categories/calendar.md) (component)
- A date condition sitting beside other field conditions in one query bar -> [Filters](categories/filters.md) (component)
- A booking flow that pairs a day with time slots and a confirm step -> [Schedule blocks](blocks/application/schedule.md) (page)

Read before coding:
- Period lists run from `minYear` 2015 to `maxYear` 2026 by default, so pass a later `maxYear` to offer next year; `yearRange` alone changes nothing
- `onChange` runs on mount and again whenever its identity changes, so pass a stable state setter, never an inline API call
- The text field takes typed input such as 2025, Q4 or a full date only when `inputHint` is set; without it the field is read only

Examples (4), each with its source under `data/registry/`:
- [Basic Inline](items/examples/date-selector/c-date-selector-1.md) (`c-date-selector-1`) - The whole selector laid inline in a Card with typed entry, and a JSON readout of the value under it
- [Popover](items/examples/date-selector/c-date-selector-2.md) (`c-date-selector-2`) - A popover anchored under an outline trigger, with typed shortcuts and Apply and Cancel below the selector
- [Dialog](items/examples/date-selector/c-date-selector-3.md) (`c-date-selector-3`) - A modal titled Select Due Date with a read only field, closing on Cancel or committing on Apply
- [Language Menu](items/examples/date-selector/c-date-selector-4.md) (`c-date-selector-4`) - A language menu switching English, Spanish, French and German labels, date format and first weekday

API parts in `references/api/base/date-selector.md`: DateSelector, Interfaces
Commands: `node scripts/reui.mjs api date-selector`, `props date-selector`, `check date-selector <prop>`

## emoji-picker

A shadcn emoji picker with search, shortcodes, skin tones, frequently used and custom emoji, a category bar, a virtualized grid, 28 data languages and form fields.

Use it for:
- Message composers, replies and notes that insert emoji at the caret of a text field
- Reactions on posts and messages, added from a popover beside the reaction pills
- A single stored emoji such as a page icon or a profile status, kept inline or behind a trigger

Reach for something else when:
- A finished assistant conversation screen around a composer -> [AI Chat blocks](blocks/ai-agents/ai-chat.md) (page)
- Rendering a conversation as bubbles with avatars, names and times -> [Message](categories/message.md) (component)
- A hue chosen from swatches, a spectrum or a typed hex value -> [Color Picker](categories/color-picker.md) (component)

Read before coding:
- Left unset, `value` keeps each pick as the picker's value and `EmojiPickerTrigger` draws it in place of its default smiley; insert-only pickers pass null
- By default every picker on the origin shares recent emoji and skin tone through localStorage; scope them with `recentStorageKey` and `skinToneStorageKey`

Examples (8), each with its source under `data/registry/`:
- [Inline](items/examples/emoji-picker/c-emoji-picker-1.md) (`c-emoji-picker-1`) - The default panel with no composed parts, always open in a card and holding one controlled value with no trigger
- [Chat Composer](items/examples/emoji-picker/c-emoji-picker-2.md) (`c-emoji-picker-2`) - A bubble thread that scrolls to each send, where your follow-ups join your last bubble group
- [Message Reactions](items/examples/emoji-picker/c-emoji-picker-3.md) (`c-emoji-picker-3`) - Reaction pills split by skin tone with counts, plus a row of 6 one click reactions composed above the search
- [Page Icon](items/examples/emoji-picker/c-emoji-picker-4.md) (`c-emoji-picker-4`) - A large stored glyph that is its own trigger, swapping to an Add icon button once removed, echoed in the breadcrumb
- [Custom Team Emoji](items/examples/emoji-picker/c-emoji-picker-5.md) (`c-emoji-picker-5`) - Image tiles under a logo tab ordered ahead of Frequently used, stored as colon codes and drawn back as images in posts
- [Shortcode Suggestions](items/examples/emoji-picker/c-emoji-picker-6.md) (`c-emoji-picker-6`) - A combobox list of 5 ranked matches driven by arrow keys, Tab or Enter, plus an instant swap of a closed colon code
- [Workplace-Safe Set](items/examples/emoji-picker/c-emoji-picker-7.md) (`c-emoji-picker-7`) - Browse tabs without nature, food, travel or flags for a textarea that spaces each pick off its neighbors, with Undo after posting
- [Localized Labels](items/examples/emoji-picker/c-emoji-picker-8.md) (`c-emoji-picker-8`) - A language select that swaps the emoji data and the picker's labels and clears the search, in a panel fitted to the card inset

API parts in `references/api/base/emoji-picker.md`: Data, Value, i18n, EmojiPicker, EmojiPickerTrigger, EmojiPickerContent, EmojiPickerPanel, EmojiPickerHeader, EmojiPickerFooter, EmojiPickerSearch, EmojiPickerSkinTone, EmojiPickerCategories, EmojiPickerList, EmojiPickerPreview, EmojiPickerValue, useEmojiPicker, useEmojiPickerData and helpers, Keyboard, Accessibility
Commands: `node scripts/reui.mjs api emoji-picker`, `props emoji-picker`, `check emoji-picker <prop>`

## event-calendar

A headless-first event calendar with month, week, day, N-day and agenda views, drag-and-drop scheduling, recurring events, time zones, and an external CRUD contract.

Use it for:
- Team calendars in month, week, day and agenda views where events are added, edited and dragged
- Room and appointment bookings laid out as one column per resource or as a single day of open slots
- Project and campaign plans drawn as color coded bars spanning several days of a month

Reach for something else when:
- A finished full page scheduling workspace, such as a hotel desk, shift roster or clinic -> [Event Calendar blocks](blocks/application/event-calendar.md) (page)
- A compact booking card where someone picks a day, then a free time slot, and confirms -> [Schedule blocks](blocks/application/schedule.md) (page)
- A plain date or date range input in a form, with no hours, events or dragging -> [Calendar](categories/calendar.md) (component)

Read before coding:
- No example passes `onEventsChange`, so drags, resizes and `apiRef` edits stay in calendar state and are lost on reload
- New event ids come from a `useRef` counter that restarts at 0 on every mount, so take ids from your store once events persist

Examples (5), each with its source under `data/registry/`:
- [All Views](items/examples/event-calendar/c-event-calendar-1.md) (`c-event-calendar-1`) - A feature tour whose tabbed Settings popover drives view options, time grid, drag behavior, 6 languages and 5 time zones
- [Room Bookings](items/examples/event-calendar/c-event-calendar-2.md) (`c-event-calendar-2`) - Hotel rooms as columns from 8:00 to 20:00, holding stays, check-outs and housekeeping colored by a status legend
- [Event Form Dialog](items/examples/event-calendar/c-event-calendar-3.md) (`c-event-calendar-3`) - A single form dialog that opens blank on an empty day or the toolbar, and edits or deletes whatever you click
- [Custom Event Chips](items/examples/event-calendar/c-event-calendar-4.md) (`c-event-calendar-4`) - Project bars spanning several days in a Monday first month, led by a track icon, with hover tooltips and a legend
- [Drag-to-Book](items/examples/event-calendar/c-event-calendar-5.md) (`c-event-calendar-5`) - A consultant's day from 9:00 to 18:00 where dragging over free time books a slot and overlapping draws are refused

API parts in `references/api/base/event-calendar.md`: EventCalendar, EventCalendarNav, EventCalendarNavToday, EventCalendarNavPrev, EventCalendarNavNext, EventCalendarTitle, EventCalendarViewSwitcher, EventCalendarDatePicker, EventCalendarToolbar, EventCalendarContent, EventCalendarMonthView, EventCalendarTimeGrid, EventCalendarWeekView, EventCalendarDayView, EventCalendarDaysView, EventCalendarAgendaView, EventCalendarResourceView, EventCalendarApi, CalendarEvent, EventCalendarResource, EventCalendarRecurrenceRule, EventCalendarOccurrence, EventCalendarSegment, EventCalendarProposedUpdate, EventCalendarSlotInfo, EventCalendarSlotDraft, EventCalendarState
Commands: `node scripts/reui.mjs api event-calendar`, `props event-calendar`, `check event-calendar <prop>`

## file-type

A shadcn file type icon in brand and family colors, outline, solid, light and mono variants, 6 sizes and resolution from a file name, path, URL or MIME type.

Use it for:
- Attachment lists, upload queues and file browser rows, each icon resolved from a name or MIME type
- Export format pickers and legends of the formats a product accepts or produces
- Version tags, document codes and marks such as a lock or star drawn on a document

Reach for something else when:
- A drop zone or picker that collects documents before they are sent -> [File Upload](categories/file-upload.md) (component)
- Documents carried by a chat message as chips with idle, uploading and error states -> [Attachment](categories/attachment.md) (component)
- A complete drive page with a folder tree, list and grid views and bulk actions -> [Files blocks](blocks/solutions/files.md) (page)

Read before coding:
- `type` takes an extension, not a file name: report.pdf passed straight in draws a neutral page labeled REPORT.PDF, so run names through `getFileType`
- `FileType` is not focusable and has no keyboard behavior, so an action goes on a wrapping `Button` or link with its own accessible name

Examples (15), each with its source under `data/registry/`:
- [Common Formats](items/examples/file-type/c-file-type-1.md) (`c-file-type-1`) - A 5 column grid of 10 everyday formats in the default outline at 40px, uncaptioned because each icon names itself
- [Variants](items/examples/file-type/c-file-type-2.md) (`c-file-type-2`) - One row per variant over the same 5 types, PDF, DOCX, XLSX, JPG and ZIP, so only the paint changes between rows
- [Sizes](items/examples/file-type/c-file-type-3.md) (`c-file-type-3`) - A PDF at each size preset from mini to xl, captioned with the prop value and its pixel box, bottoms aligned
- [Family Glyphs](items/examples/file-type/c-file-type-4.md) (`c-file-type-4`) - All 13 family types from the exported category list, captioned by name, with the blank empty page placed last
- [All Formats](items/examples/file-type/c-file-type-5.md) (`c-file-type-5`) - The full extension table split into 11 family rows with counts, painted in whichever of 4 variant tabs is active
- [File Browser](items/examples/file-type/c-file-type-6.md) (`c-file-type-6`) - Folders sorted ahead of files, a Type column filled from each family, and item counts in place of sizes for folders
- [Attachment List](items/examples/file-type/c-file-type-7.md) (`c-file-type-7`) - Static rows pairing a light page with the name, size and a dated time element, ending in a ghost download button
- [Upload Queue](items/examples/file-type/c-file-type-8.md) (`c-file-type-8`) - A live count of uploaded and failed items above rows that swap a named bar for a size line, with retry and cancel
- [Resolve From Name](items/examples/file-type/c-file-type-9.md) (`c-file-type-9`) - Sample chips under one input with a clear button, the result in all 4 variants and a live Type and Family readout
- [Custom Labels](items/examples/file-type/c-file-type-10.md) (`c-file-type-10`) - A revision history newest first, rows tagged SIGNED or V1 to V3, under a large blank page carrying a CA-1042 code
- [Custom Colors](items/examples/file-type/c-file-type-11.md) (`c-file-type-11`) - The same 4 CAD and 3D formats twice, on the default neutral page and then recolored teal, indigo, orange and rose
- [Format Picker](items/examples/file-type/c-file-type-12.md) (`c-file-type-12`) - A preselected PDF choice among 5, a button labeled with the picked extension, and a status line naming the result
- [Locked & Starred](items/examples/file-type/c-file-type-13.md) (`c-file-type-13`) - Pairs of outline and solid pages for 6 states, from verified and hidden to uploading, captioned with state and format
- [Restyled Labels](items/examples/file-type/c-file-type-14.md) (`c-file-type-14`) - Each badge recipe printed beside its class string, from a pill and an inverted band to a DRAFT tag in amber
- [Dotfiles & Build Names](items/examples/file-type/c-file-type-15.md) (`c-file-type-15`) - A 2 column list of 12 repository entries, dotfiles and extensionless build scripts among them, each icon read from the name

API parts in `references/api/base/file-type.md`: Types and colors, FileType, Variants, Sizing, Label and glyph, getFileType, getFileTypeCategory, Customization, Data Attributes, Accessibility
Commands: `node scripts/reui.mjs api file-type`, `props file-type`, `check file-type <prop>`

## file-upload

Open-source shadcn file upload components for drag-and-drop uploads, multi-file flows, and upload progress.

Use it for:
- Profile pictures and cover banners replaced by one pick or drop, with an instant local preview
- Multi file drop zones that check type, size and count, then list picks as thumbnails, cards or table rows
- Upload queues with per file progress and retry, and photo grids put in order by drag before saving

Reach for something else when:
- Chips for files sent with a chat message, in the composer or the reply -> [Attachment](categories/attachment.md) (component)
- A colored document icon labeled with its format, such as PDF or XLSX -> [File Type](categories/file-type.md) (component)
- A meeting or booking form where an image drop is one field among many -> [Schedule blocks](blocks/application/schedule.md) (page)

Read before coding:
- No example sends a picked `File` to a server; picks stay in React state until you add the upload request

Examples (10), each with its source under `data/registry/`:
- [Basic](items/examples/file-upload/c-file-upload-1.md) (`c-file-upload-1`) - A button beside a small square avatar slot that fills with the picked image, with its name and a Remove link below
- [Avatar](items/examples/file-upload/c-file-upload-2.md) (`c-file-upload-2`) - A round dashed avatar that is itself the click and drop target, with a corner X, a size hint and an error alert below
- [Drag & Drop](items/examples/file-upload/c-file-upload-3.md) (`c-file-upload-3`) - A single row dashed strip holding an Add files button, 48px thumbnails in line and a count against the limit
- [Gallery](items/examples/file-upload/c-file-upload-4.md) (`c-file-upload-4`) - A square image grid under a large drop zone, where a zoom button opens the full picture in a Dialog, with a total size and Clear all
- [Progress List](items/examples/file-upload/c-file-upload-5.md) (`c-file-upload-5`) - A stacked list of cards, each with a thin bar while sending and an inline retry alert, under completed, failed and uploading counts
- [Table](items/examples/file-upload/c-file-upload-6.md) (`c-file-upload-6`) - Rows in a Table with type and size columns, a ring around each icon while sending, and per row download, delete or retry
- [Product Images](items/examples/file-upload/c-file-upload-7.md) (`c-file-upload-7`) - Product shots in a 4 column grid above a dashed Card drop area, with a progress card per new image that counts up its percent
- [Sortable Images](items/examples/file-upload/c-file-upload-8.md) (`c-file-upload-8`) - A 5 column grid reordered by a grip handle on hover, where new images join the same order as the sample shots
- [Preview Cards](items/examples/file-upload/c-file-upload-9.md) (`c-file-upload-9`) - Square preview cards in a grid of up to 6 columns, a ring over each while sending and a tooltip retry on failure
- [Cover Image](items/examples/file-upload/c-file-upload-10.md) (`c-file-upload-10`) - A wide 21:9 banner with Change Cover and Remove on hover, a percent ring while sending and an image guidelines box below

API parts in `references/api/base/file-upload.md`: useFileUpload, Types
Commands: `node scripts/reui.mjs api file-upload`, `props file-upload`, `check file-upload <prop>`

## filters

A stepped filter builder with nested attributes, popover value editors and a boolean query tree.

Use it for:
- Toolbars of removable filter chips over a table or list, one field, condition and value per chip
- Nested AND and OR condition builders, hung off a trigger over a report or laid out inline
- Attribute catalogs too large or deep to list at once, and option lists paged from a server

Reach for something else when:
- A finished record table with its chip bar, paging and row actions already built -> [Filtering blocks](blocks/data-grid/filtering.md) (page)
- Storefront product facets with price sliders, color swatches and department pills -> [Filter Sidebar blocks](blocks/ecommerce/filter-sidebar.md) (page)
- One day or span of days picked on its own, with no attribute or condition -> [Date Selector](categories/date-selector.md) (component)

Read before coding:
- `renderValue`, `icon` and a component `editor` count toward the schema index by presence only, so swapping one alone keeps serving the old one
- A rule reaches `onQueryChange` unfinished: an empty `operator`, or a `value` still undefined or empty where its `arity` is not none; skip it when compiling
- Negate swaps to an operator's `inverse` where one exists and otherwise sets `negated`, as on `starts_with`, so a compiler must read `negated`

Examples (12), each with its source under `data/registry/`:
- [Full Filter Bar](items/examples/filters/c-filters-1.md) (`c-filters-1`) - Nine fields on one bar with picks pinned atop every option list, an exclusive Unassigned row and the query printed as JSON
- [Nested Attributes](items/examples/filters/c-filters-2.md) (`c-filters-2`) - A 2,000 attribute branch generated across eight record types, with search synonyms such as zip for postcode and type icons on nested leaves
- [Status Badges](items/examples/filters/c-filters-3.md) (`c-filters-3`) - Picks shown as tinted badges until a third one folds them into a swatch stack with a count, plus a chip that takes no value
- [Avatars & Paging](items/examples/filters/c-filters-4.md) (`c-filters-4`) - A stored query of bare ids restored by a button, with contact names fetched for ids no search has loaded yet, and a Reset to the seed
- [Date Editors](items/examples/filters/c-filters-5.md) (`c-filters-5`) - Typed phrases like next friday or a calendar click for one day, and a two month calendar with last 7 and 30 day presets for a range
- [Slider Editor](items/examples/filters/c-filters-6.md) (`c-filters-6`) - Health score and monthly spend bounds dragged on a thumb, with the closed chip drawing a mini rail of the span and its maximum
- [Table Filtering](items/examples/filters/c-filters-7.md) (`c-filters-7`) - A chip bar in a Card over a 12 person staff grid that sorts, pages, returns to page 1 on every edit and shows an empty message
- [Choice Controls](items/examples/filters/c-filters-8.md) (`c-filters-8`) - Shadcn form controls as editors that commit per press, staying open for multi picks and closing after a single plan or region pick
- [Typed Inputs](items/examples/filters/c-filters-9.md) (`c-filters-9`) - Dollar amounts with a per month unit, pasted keywords one per line, a 6 character code that commits when full and a domain check
- [Popover Builder](items/examples/filters/c-filters-10.md) (`c-filters-10`) - A deal pipeline card whose header trigger opens a reorderable builder seeded with an OR group, with short operator words such as at least
- [Inline Builder](items/examples/filters/c-filters-11.md) (`c-filters-11`) - Fields mapped to storage columns such as story_points, with a button that loads a group nested two deep and a live rule count
- [Controlled & Translated](items/examples/filters/c-filters-12.md) (`c-filters-12`) - English, German and Japanese copy over one query, a small or default size switch, read only and disabled states and a log of change reasons

API parts in `references/api/base/filters.md`: Filters, The query model, FilterChangeDetails, Query helpers, FilterField, FilterOperator, FilterOption, Value editors, FilterEditorProps, FilterOptionsState, FilterLoadContext and FilterLoadResult, FilterValueDisplayContext, FiltersRow, FiltersBuilder, FiltersAdvanced, FiltersAdvancedPanel, FilterAdvancedRow, FilterChip, FilterFieldPicker, FilterOperatorPopover, FilterValuePopover, FilterRuleMenuItems, FilterMenu, FilterLabels, Hooks, Right to left, Development warnings
Commands: `node scripts/reui.mjs api filters`, `props filters`, `check filters <prop>`

## frame

Displays related content in a structured frame.

Use it for:
- Dashboard, settings and status sections with a title bar, card panels and a footer line
- Lists of services, records or log entries joined into one stacked column of bordered panels
- A titled shell around other parts, such as a collapsible run step that opens to its instructions

Reach for something else when:
- Several sections that each expand and collapse, one or many open at a time -> [Accordion](categories/accordion.md) (component)
- Ready made KPI tiles, profile summaries or promo offers laid out across a page -> [Card blocks](blocks/application/card.md) (page)
- A storefront page of items with photos, prices, swatches and wishlist toggles -> [Product Grid blocks](blocks/ecommerce/product-grid.md) (page)

Read before coding:
- `dense` strips the padding and gap of `Frame` itself and pulls each `FramePanel` onto the outer border; the panels keep their own padding
- `stacked` joins only `FramePanel` elements that are adjacent direct children of `Frame`; a wrapper around one leaves both fully rounded and bordered
- `FramePanel` grows into any spare height of `Frame`; pass `fit` when a panel should keep the height of its own content

Examples (19), each with its source under `data/registry/`:
- [Basic](items/examples/frame/c-frame-1.md) (`c-frame-1`) - The full anatomy in placeholder copy, a title bar over one panel and a footer line, at full container width
- [Separated Panels](items/examples/frame/c-frame-2.md) (`c-frame-2`) - Two panels under one title bar, each keeping its own rounded border with a small gap between them
- [Stacked Panels](items/examples/frame/c-frame-3.md) (`c-frame-3`) - Two placeholder panels under a title bar, fused into one column where a single border marks the seam
- [Stacked Dense](items/examples/frame/c-frame-4.md) (`c-frame-4`) - Two fused panels pulled flush onto the outer border, with no inset padding left around them
- [Collapsible Panels](items/examples/frame/c-frame-5.md) (`c-frame-5`) - One run step whose chevron title bar opens and closes its instructions panel, open on load
- [Ghost Variant](items/examples/frame/c-frame-6.md) (`c-frame-6`) - A shell with no outer border, where only the muted fill and the bordered panel inside mark its edge
- [Dense Layout](items/examples/frame/c-frame-7.md) (`c-frame-7`) - One panel flush with the outer border under a title bar, shown as a warehouse stock check in a narrow column
- [Stacked Rows](items/examples/frame/c-frame-8.md) (`c-frame-8`) - Three service rows for auth, database and storage, fused into one column under a server logs title bar
- [Extra Small Spacing](items/examples/frame/c-frame-9.md) (`c-frame-9`) - The tightest padding preset, 8px panel sides and the thinnest title and footer bars, in a 320px wide column
- [Small Spacing](items/examples/frame/c-frame-10.md) (`c-frame-10`) - The small padding preset, 12px panel sides, on a database health widget with a status footer
- [Default Spacing](items/examples/frame/c-frame-11.md) (`c-frame-11`) - The padding a Frame gets with no preset passed, 16px panel sides, around account security and a last login footer
- [Large Spacing](items/examples/frame/c-frame-12.md) (`c-frame-12`) - The roomiest padding preset, 20px panel sides and the tallest bars, for a sparse analytics summary
- [Small Radius](items/examples/frame/c-frame-13.md) (`c-frame-13`) - Corners pinned to the small radius token, the smallest override here, on a network diagnostics panel
- [Medium Radius](items/examples/frame/c-frame-14.md) (`c-frame-14`) - Corners pinned to the medium radius token, a step rounder than small, on a media storage panel
- [Large Radius](items/examples/frame/c-frame-15.md) (`c-frame-15`) - Corners pinned to the large radius token on a team panel showing members online
- [Default Radius](items/examples/frame/c-frame-16.md) (`c-frame-16`) - No radius override, so the corner follows the active style and matches a shadcn Card beside it
- [Extra Large Radius](items/examples/frame/c-frame-17.md) (`c-frame-17`) - The roundest override in the set, the 2xl radius token, softening a creative portfolio gallery panel
- [Content-Only Panels](items/examples/frame/c-frame-18.md) (`c-frame-18`) - Two panels with no title bar or footer, kept apart by a small gap, as account and team summaries
- [Stacked Content-Only](items/examples/frame/c-frame-19.md) (`c-frame-19`) - Two summary panels with no title bar or footer, joined by one shared border into a single block

API parts in `references/api/base/frame.md`: Frame, CSS Variables, FramePanel, FrameHeader, FrameTitle, FrameDescription, FrameFooter
Commands: `node scripts/reui.mjs api frame`, `props frame`, `check frame <prop>`

## gantt

A headless-first gantt with split tree and timeline panes, day to year scales, zoom, drag and resize scheduling, progress, summary rollups, and an external CRUD contract.

Use it for:
- Project plans where a tree of phases and tasks owns bars dragged and resized along a time axis
- Roadmaps, status reports and team capacity views read anywhere from a single day to a whole year
- Delivery tracked against a frozen plan, or work chained by dependency arrows and milestone diamonds

Reach for something else when:
- A finished planner page with an edit dialog, dispatch rows and rules checked on drop -> [Gantt blocks](blocks/application/gantt.md) (page)
- A quarter of sales deals grouped by account, beside board, table and calendar views -> [CRM blocks](blocks/solutions/crm.md) (page)
- A list of dated steps or updates read in order, with no bars to drag or resize -> [Timeline](categories/timeline.md) (component)

Read before coding:
- Replace `buildBars`, which dates its sample bars from the start of the current week, with your own records
- Every example seeds bars through `defaultEvents` alone; pass `events` with `onEventsChange` to keep edits in your store

Examples (8), each with its source under `data/registry/`:
- [Settings Menu](items/examples/gantt/c-gantt-1.md) (`c-gantt-1`) - A tabbed Settings popover with 12 display and behavior switches, 6 languages and 5 time zones, over empty rows waiting to be scheduled
- [Drag Reorder](items/examples/gantt/c-gantt-2.md) (`c-gantt-2`) - The leanest setup, where one callback adds a drag grip to every tree row and a single setState keeps the new order
- [Quarter Roadmap](items/examples/gantt/c-gantt-3.md) (`c-gantt-3`) - Multi month initiatives grouped by workstream, with a toolbar button that drops the next backlog item onto its empty row
- [Capacity Board](items/examples/gantt/c-gantt-4.md) (`c-gantt-4`) - Teammates grouped by squad with avatar row labels and shaded weekends, where added assignments stack into extra lanes
- [Task Table](items/examples/gantt/c-gantt-5.md) (`c-gantt-5`) - A read only status report whose tree panel adds Owner avatars and Status badges as columns, with rows added from the toolbar
- [Baseline Tracking](items/examples/gantt/c-gantt-6.md) (`c-gantt-6`) - Frozen plan dates ghosted behind actual bars, showing early, late and on time work plus a planned band on a whole group
- [Dependencies & Milestones](items/examples/gantt/c-gantt-7.md) (`c-gantt-7`) - A rollout chain where QA waits on 2 build tracks and a zero length sign off gate opens the go live step
- [Working Days](items/examples/gantt/c-gantt-8.md) (`c-gantt-8`) - Moves that land on a weekend or a holiday and settle on the next working day, keeping each task's working-day length

API parts in `references/api/base/gantt.md`: Gantt, GanttNav, GanttNavToday, GanttNavPrev, GanttNavNext, GanttTitle, GanttScaleSwitcher, GanttDatePicker, GanttToolbar, GanttView, GanttBar, GanttEvent, GanttResource, GanttOccurrence, GanttSegment, GanttRecurrenceRule, GanttProposedUpdate, GanttUpdateResult, GanttSlotInfo, GanttSlotDraft, GanttSelection, GanttResourceReorder, GanttRangeInfo, GanttState, GanttDragState, GanttDataAdapter, GanttRenderEventProps, GanttColumnContext, GanttDragIndicatorProps, GanttScheduleHintProps, GanttSummaryProps, GanttBaseline, GanttBaselineProps, GanttRowBaselineProps, GanttApi
Commands: `node scripts/reui.mjs api gantt`, `props gantt`, `check gantt <prop>`

## icon-stack

Shadcn Icon Stack for isometric icons, layered icon illustrations, and empty-state visuals.

Use it for:
- Artwork for first run and no data screens, set in the media slot above the message
- Compact media for list rows, such as a package entry in an outlined row
- Decorative marks with more depth than a flat glyph, tinted by a theme color or topped with a badge

Reach for something else when:
- A flat square surface that keeps one glyph the same size across rows and toolbars -> [Icon Tile](categories/icon-tile.md) (component)
- A no data message that needs a title, description and actions laid out together -> [Empty](categories/empty.md) (component)
- A ready made first run or zero results page, with copy, art and buttons in place -> [Empty State blocks](blocks/application/empty-state.md) (page)

Read before coding:
- A text color class on `IconStack` reaches only the layer outlines and shadow; `icon-stack-content` gives the child `text-muted-foreground`
- Keep `IconStack` near its 72 wide by 81 tall `viewBox` ratio when resizing; the child is placed by percent of the box, not of the drawing
- The child sits in `icon-stack-content`, which is skewed and `pointer-events-none`, so a button or link placed there gets no clicks

Examples (6), each with its source under `data/registry/`:
- [Isometric](items/examples/icon-stack/c-icon-stack-1.md) (`c-icon-stack-1`) - The minimal pattern with no classes on the stack: default size, neutral tones and one small layers glyph
- [Sizes](items/examples/icon-stack/c-icon-stack-2.md) (`c-icon-stack-2`) - Small, Default and Large stacks side by side with captions, the glyph growing from size-3.5 to size-6
- [Colors](items/examples/icon-stack/c-icon-stack-3.md) (`c-icon-stack-3`) - Neutral, primary, success and warning tints in a captioned row, set on the stack and the glyph separately
- [Badge Overlay](items/examples/icon-stack/c-icon-stack-4.md) (`c-icon-stack-4`) - A round bordered chip with a check mark in place of a bare glyph, on a larger primary stack
- [Empty State](items/examples/icon-stack/c-icon-stack-5.md) (`c-icon-stack-5`) - A first run workspace screen with the stack above a title, description and Invite team and Connect source buttons
- [Item Media](items/examples/icon-stack/c-icon-stack-6.md) (`c-icon-stack-6`) - The smallest stack in the set, 44 by 48 pixels, as media in an outlined row with a title and description

API parts in `references/api/base/icon-stack.md`: IconStack
Commands: `node scripts/reui.mjs api icon-stack`, `props icon-stack`, `check icon-stack <prop>`

## icon-tile

Shadcn Icon Tile that wraps an icon in a consistent square surface for list rows, feature cards, and empty states.

Use it for:
- Square media for list rows, feature cards and empty states, held to one size and radius
- Status and brand markers in a soft tint, a solid fill or a theme or Tailwind palette color
- Compact links, initials or counts, and glyphs with a status dot pinned to one corner

Reach for something else when:
- A finished first run screen with heading, message and actions around the glyph -> [Empty State blocks](blocks/application/empty-state.md) (page)
- A finished KPI or feature tile with a value, a label and a trend beside the glyph -> [Card blocks](blocks/application/card.md) (page)
- Markers for each step of a multi step flow, with active and completed states -> [Stepper](categories/stepper.md) (component)

Read before coding:
- (none listed)

Examples (17), each with its source under `data/registry/`:
- [Default](items/examples/icon-tile/c-icon-tile-1.md) (`c-icon-tile-1`) - Every variant prop left at its default, giving an outline surface at style radius around a folder glyph
- [Elevated](items/examples/icon-tile/c-icon-tile-2.md) (`c-icon-tile-2`) - A lone raised chip with a muted fill, a page colored ring and a soft shadow, around a package glyph
- [Framed](items/examples/icon-tile/c-icon-tile-3.md) (`c-icon-tile-3`) - A muted outer ring around an inset card, the double surface that echoes the Frame primitive, around a dashboard glyph
- [All Variants](items/examples/icon-tile/c-icon-tile-4.md) (`c-icon-tile-4`) - The 5 surface treatments in one row around the same package glyph, for comparing them before picking one
- [Sizes](items/examples/icon-tile/c-icon-tile-5.md) (`c-icon-tile-5`) - Elevated tiles at xs, sm, default, lg and xl, bottom aligned so box and glyph growth compare step by step
- [Circular](items/examples/icon-tile/c-icon-tile-6.md) (`c-icon-tile-6`) - Large round tiles in the outline, elevated and nested card surfaces, with globe, star and check glyphs
- [Custom Sizing](items/examples/icon-tile/c-icon-tile-7.md) (`c-icon-tile-7`) - Resizing outside the size prop 2 ways, size classes on tile and glyph or both size variables in one class
- [Color Tones](items/examples/icon-tile/c-icon-tile-8.md) (`c-icon-tile-8`) - Outline tiles tinted by hand with fill, border and glyph classes for primary, success, warning and destructive
- [Text Content](items/examples/icon-tile/c-icon-tile-9.md) (`c-icon-tile-9`) - Initials and a count in place of a glyph, the first on a raised tile and the second in a round outline with muted text
- [List Row](items/examples/icon-tile/c-icon-tile-10.md) (`c-icon-tile-10`) - A small raised tile in the media slot of an outlined Item row, beside a file title and an updated by line
- [Feature Card](items/examples/icon-tile/c-icon-tile-11.md) (`c-icon-tile-11`) - A large raised tile heading a Frame panel, stacked over a feature title and one sentence of copy
- [Empty State](items/examples/icon-tile/c-icon-tile-12.md) (`c-icon-tile-12`) - The largest tile in its nested card surface as the media of an Empty header, above a no files title and hint
- [Interactive](items/examples/icon-tile/c-icon-tile-13.md) (`c-icon-tile-13`) - A raised tile rendered as a link with its own accessible name, a hover fill and a keyboard focus ring
- [Status Overlay](items/examples/icon-tile/c-icon-tile-14.md) (`c-icon-tile-14`) - A raised globe tile with a green dot pinned to its top end corner, cut out by a page colored ring
- [Soft Tones](items/examples/icon-tile/c-icon-tile-15.md) (`c-icon-tile-15`) - Soft tiles retinted through 1 text color class each, from the primary default to the info and status tones
- [Solid Tones](items/examples/icon-tile/c-icon-tile-16.md) (`c-icon-tile-16`) - Filled tiles that swap the primary fill for an info, success, warning or destructive bg class with a white glyph
- [Brand Colors](items/examples/icon-tile/c-icon-tile-17.md) (`c-icon-tile-17`) - Raised tiles whose fill is swapped for indigo, amber, emerald and rose palette colors while the ring and shadow stay

API parts in `references/api/base/icon-tile.md`: Variants, Sizes, Radius, Composition, Data attributes, CSS Variables, Overriding the size, Props
Commands: `node scripts/reui.mjs api icon-tile`, `props icon-tile`, `check icon-tile <prop>`

## kanban

A drag-and-drop kanban component designed for seamless item organization across customizable columns.

Use it for:
- Boards that move cards between status columns by drag and drop
- Roadmap and workflow views where each column is one stage of the work

Reach for something else when:
- A finished tracker for issues, tickets or releases with rich cards -> [Kanban Board blocks](blocks/application/kanban-board.md) (page)
- A sales deal pipeline with values, owners and stage forecasts -> [CRM blocks](blocks/solutions/crm.md) (page)
- A single flat list reordered by drag, with no columns -> [Sortable](categories/sortable.md) (component)

Read before coding:
- Save moves in `onValueCommit`, which fires once per drop with `previousValue` for rollback; `onValueChange` also fires mid drag
- Drag listeners live on `KanbanItemHandle` and `KanbanColumnHandle`; a card or column without one cannot be dragged
- `KanbanColumnHandle` is hidden until its column is hovered or the handle has keyboard focus, so keep the column title outside it

Examples (6), each with its source under `data/registry/`:
- [Placeholder Overlay](items/examples/kanban/c-kanban-1.md) (`c-kanban-1`) - Task cards with priority, assignee and due date, dragged as a dashed placeholder box between reorderable columns
- [Dynamic Overlay](items/examples/kanban/c-kanban-2.md) (`c-kanban-2`) - A live copy of the dragged card or whole column under the pointer, drawn by an overlay function
- [Frame Columns](items/examples/kanban/c-kanban-3.md) (`c-kanban-3`) - Frame columns with a status icon and count over label cards, where only the cards drag
- [Stacked Frame](items/examples/kanban/c-kanban-4.md) (`c-kanban-4`) - Stacked Frame columns with a one line description each, over cards with a progress bar and assignee
- [Feature Roadmap](items/examples/kanban/c-kanban-5.md) (`c-kanban-5`) - A product roadmap of feature cards with description, progress bar and vote count across color coded stages
- [Persisted Moves](items/examples/kanban/c-kanban-6.md) (`c-kanban-6`) - Drops saved to a simulated API, with a loading toast and a rollback to the previous board on failure

API parts in `references/api/base/kanban.md`: Kanban, KanbanBoard, KanbanColumn, KanbanColumnHandle, KanbanColumnContent, KanbanItem, KanbanItemHandle, KanbanOverlay
Commands: `node scripts/reui.mjs api kanban`, `props kanban`, `check kanban <prop>`

## number-field

A numeric input element with increment and decrement buttons, and a scrub area.

Use it for:
- Quantities, amounts and counts stepped up or down by buttons inside a min and max range
- Compact numeric settings whose label scrubs the value when dragged sideways
- Validated amounts in a React Hook Form form, checked by a zod schema with the error shown below

Reach for something else when:
- Free text such as a name, an email or an order ID, with nothing to step -> [Input](categories/input.md) (component)
- A full plans comparison with tier prices and a seat count to adjust -> [Pricing blocks](blocks/marketing/pricing.md) (page)
- A record entry page with many controls, such as a product with price and stock -> [Form blocks](blocks/application/form.md) (page)

Read before coding:
- `onValueChange` receives null when the input is cleared, so type a controlled `value` as a number or null
- Set `aria-invalid` on `NumberFieldGroup` to turn its border destructive; a shadcn `Field` marked invalid only recolors text
- An outside label must point `htmlFor` at the `id` passed to `NumberField`, which Base UI sets on the input

Examples (6), each with its source under `data/registry/`:
- [Default Size](items/examples/number-field/c-number-field-1.md) (`c-number-field-1`) - The default size with minus at the start, plus at the end and the value centered between them
- [Small Size](items/examples/number-field/c-number-field-2.md) (`c-number-field-2`) - The sm size, a 28px tall group with tighter input padding for dense rows and toolbars
- [Large Size](items/examples/number-field/c-number-field-3.md) (`c-number-field-3`) - The lg size, a 36px tall group with wider buttons and roomier vertical input padding
- [Buttons on Right](items/examples/number-field/c-number-field-4.md) (`c-number-field-4`) - The value aligned left with minus and plus grouped side by side at the end of the field
- [Spinner Buttons](items/examples/number-field/c-number-field-5.md) (`c-number-field-5`) - Up and down chevrons stacked in a small bordered box at the end, with the value aligned to the start
- [Form Validation](items/examples/number-field/c-number-field-6.md) (`c-number-field-6`) - A React Hook Form Controller binding the amount, with zod bounds, an error message and Cancel and Submit buttons

API parts in `references/api/base/number-field.md`: (no sub-headings)
Commands: `node scripts/reui.mjs api number-field`, `props number-field`, `check number-field <prop>`

## phone-input

A phone number input component with country selection and validation.

Use it for:
- Sign up, contact and checkout forms that collect a number together with its country dial code
- Edit and account screens that show a saved number, either editable or read only
- Single market forms that open preset to one country and format the number the local way

Reach for something else when:
- A plain tel field in one fixed national format with no country picker -> [Input](categories/input.md) (component)
- A one time code sent by text message once the number is known -> [Input Otp](categories/input-otp.md) (component)
- A complete personal details page with avatar, name, email and phone in one layout -> [Profile blocks](blocks/application/profile.md) (page)

Read before coding:
- Nothing validates the number; check it yourself and pass `aria-invalid` to `PhoneInput`, which turns the country button and the field red
- `placeholder` is the only text naming the field in every example; tie a label to it by id, or pass an aria label
- Height comes from `variant` set to `sm`, `default` or `lg`, not `size`, which stays the native input attribute

Examples (8), each with its source under `data/registry/`:
- [Basic](items/examples/phone-input/c-phone-input-1.md) (`c-phone-input-1`) - No preset country, so a globe shows until a typed dial code or a pick from the list sets the flag
- [Small](items/examples/phone-input/c-phone-input-2.md) (`c-phone-input-2`) - The compact sm height for dense rows, prefilled with a Dutch mobile number beside the NL flag
- [Large](items/examples/phone-input/c-phone-input-3.md) (`c-phone-input-3`) - The tall lg height for roomy forms, preset to US and filled with a sample New York number
- [Disabled](items/examples/phone-input/c-phone-input-4.md) (`c-phone-input-4`) - An empty field whose country button and number box are both dimmed and closed to focus and clicks
- [Preset Value](items/examples/phone-input/c-phone-input-5.md) (`c-phone-input-5`) - An editable field opened on a stored number, whose US flag comes from the number itself since no country is preset
- [Error State](items/examples/phone-input/c-phone-input-6.md) (`c-phone-input-6`) - The invalid look on an empty field, with the country button border and the number box both turned red
- [Default Country](items/examples/phone-input/c-phone-input-7.md) (`c-phone-input-7`) - A field preset to France, so the French flag shows and a typed national number formats the French way
- [Read-Only](items/examples/phone-input/c-phone-input-8.md) (`c-phone-input-8`) - A stored number the user can focus, select and copy but not retype, for summary and confirmation screens

API parts in `references/api/base/phone-input.md`: PhoneInput, External Props
Commands: `node scripts/reui.mjs api phone-input`, `props phone-input`, `check phone-input <prop>`

## rating

A customizable star rating component that supports read-only display and interactive input modes.

Use it for:
- Read only star scores at 3 sizes, with partial stars for averages such as 3.5 or 4.6
- Star inputs that collect a whole star score in feedback and written review forms
- Review summaries with a count bar per star level, and 5 step emoji scales for quick feedback

Reach for something else when:
- A full product page section of buyer quotes, avatars and a ratings overview -> [Review blocks](blocks/ecommerce/review.md) (page)
- A required score that keyboard and screen reader users must be able to set -> [Radio Group](categories/radio-group.md) (component)
- A score picked in half or finer steps rather than whole stars -> [Slider](categories/slider.md) (component)

Read before coding:
- An `editable` `Rating` takes pointer clicks only: each star is a `div` with an `onClick` and no role, tab stop or key handler
- Clicks send whole numbers from 1 to `maxRating` to `onRatingChange`; a decimal `rating` draws a partial star but cannot be picked
- `starClassName` styles the `showValue` number, not the stars; recolor stars from `className` through the `rating-star-filled` slot

Examples (9), each with its source under `data/registry/`:
- [Basic](items/examples/rating/c-rating-1.md) (`c-rating-1`) - The minimal read only display: a whole score of 4 at the default size with no number shown
- [Decimal Value](items/examples/rating/c-rating-2.md) (`c-rating-2`) - A half star score of 3.5, drawn as 3 full stars and a fourth filled halfway, with no number
- [Show Value](items/examples/rating/c-rating-3.md) (`c-rating-3`) - A 4.5 score with its value printed after the stars to 1 decimal place in muted text
- [Editable](items/examples/rating/c-rating-4.md) (`c-rating-4`) - A click to score input that starts empty, prints the hovered or picked number and confirms each pick with a toast
- [Sizes](items/examples/rating/c-rating-5.md) (`c-rating-5`) - The sm, default and lg sizes stacked at the same score of 4 to compare star size and spacing
- [Review Summary](items/examples/rating/c-rating-6.md) (`c-rating-6`) - A ratings overview: a large average over small stars and a review total, then a yellow count bar per star level
- [Half-Star Input](items/examples/rating/c-rating-7.md) (`c-rating-7`) - A star input preset to 3.5 with a line under it echoing the chosen score out of 5
- [Emoji Reactions](items/examples/rating/c-rating-8.md) (`c-rating-8`) - A 5 face scale from Terrible to Amazing on plain buttons, naming the chosen mood under the row
- [Review Text](items/examples/rating/c-rating-9.md) (`c-rating-9`) - A review card: a star input, a reply line that shifts with the score, a comment box and a Submit locked until a pick

API parts in `references/api/base/rating.md`: Rating
Commands: `node scripts/reui.mjs api rating`, `props rating`, `check rating <prop>`

## scrollspy

Dynamically highlights navigation to indicate current visible section in viewport during page scroll

Use it for:
- A table of contents that marks which section of a long scrolling panel is in view
- Jump links that scroll their content to the chosen section and keep that link highlighted

Reach for something else when:
- A bounded panel that only needs its own scrollbar, with no links following the content -> [Scroll Area](categories/scroll-area.md) (component)
- A chat transcript that opens on the newest turn and follows replies as they stream -> [Message Scroller](categories/message-scroller.md) (component)
- Account pages whose side links swap in one panel at a time, hiding the rest -> [Profile blocks](blocks/application/profile.md) (page)

Read before coding:
- Without `targetRef` the spy tracks nothing and a click only marks its link without scrolling, so always pass one
- `targetRef` can sit on a wrapper around a `ScrollArea`: the spy finds its `scroll-area-viewport` slot and tracks and scrolls that
- `history` is on by default, so mount and every section change rewrite the URL hash with `replaceState`; pass false to leave it alone

Examples (2), each with its source under `data/registry/`:
- [Vertical Nav](items/examples/scrollspy/c-scrollspy-1.md) (`c-scrollspy-1`) - A vertical rail of 5 section buttons in a 150px column to the left of a 500px tall panel
- [Horizontal Nav](items/examples/scrollspy/c-scrollspy-2.md) (`c-scrollspy-2`) - A horizontal row of 5 section buttons above a full width 400px tall panel

API parts in `references/api/base/scrollspy.md`: Scrollspy, Data Attributes
Commands: `node scripts/reui.mjs api scrollspy`, `props scrollspy`, `check scrollspy <prop>`

## signature-pad

A shadcn signature pad with pressure and speed sized ink, touch and stylus input, undo and redo, native form fields and PNG, JPEG, SVG or JSON export.

Use it for:
- Contracts, agreements and statements of work signed in place, down to initials per clause
- Required form fields, proof of delivery on a phone and a profile signature reused on documents
- Mouse, finger or stylus ink exported as PNG, JPEG, SVG or JSON, or uploaded as an image Blob

Reach for something else when:
- A sign in or sign up page where people type an email and a password -> [Auth blocks](blocks/application/auth.md) (page)
- A scanned or photographed mark the signer already has as an image -> [File Upload](categories/file-upload.md) (component)
- A whole data entry page of typed fields with nothing drawn by hand -> [Form blocks](blocks/application/form.md) (page)

Read before coding:
- Image exports draw ink with no `color` of its own in black, on a transparent background except `jpeg`; pass `background` for paper white
- `readOnly` locks a signed pad at full ink strength while `disabled` dims it; both stop input and drop the area from the tab order
- With `name` set, keep `format` as `svg` or `json`; `png` and `jpeg` rasterize the hidden form field after every stroke

Examples (12), each with its source under `data/registry/`:
- [Pinned Actions](items/examples/signature-pad/c-signature-pad-1.md) (`c-signature-pad-1`) - A bottom corner Clear and Save pair, with Save redrawing the kept strokes as a small preview under the pad
- [Undo & Redo](items/examples/signature-pad/c-signature-pad-2.md) (`c-signature-pad-2`) - History buttons in a row above the pad, a Ctrl Z hint on wider screens and a labelled Clear at the far end
- [Form Validation](items/examples/signature-pad/c-signature-pad-3.md) (`c-signature-pad-3`) - A name input and a pad read back from FormData on submit, showing a field error when the pad was left empty
- [Signing Workspace](items/examples/signature-pad/c-signature-pad-4.md) (`c-signature-pad-4`) - Ink and weight picked from ghost icon menus under the pad, an animated replay of the drawing, and Edit to reopen it once signed
- [Export Formats](items/examples/signature-pad/c-signature-pad-5.md) (`c-signature-pad-5`) - One Save button per format in a labelled group, the output shown in a Frame panel as an image or raw JSON text
- [Draw or Type](items/examples/signature-pad/c-signature-pad-6.md) (`c-signature-pad-6`) - A typed name echoed in large serif italics as the other tab, and one Adopt and sign button for whichever tab is open
- [Agreement Card](items/examples/signature-pad/c-signature-pad-7.md) (`c-signature-pad-7`) - A consent checkbox that must be ticked before the full width Sign agreement button enables, and Start over in the header
- [In Dialog](items/examples/signature-pad/c-signature-pad-8.md) (`c-signature-pad-8`) - Edits made on a draft copy so Cancel keeps the stored mark, shown afterwards as a small preview in the row footer
- [Stylus Mode](items/examples/signature-pad/c-signature-pad-9.md) (`c-signature-pad-9`) - A switch that limits drawing to a stylus, and a badge naming which pointer drew the last stroke
- [Clause Initials](items/examples/signature-pad/c-signature-pad-10.md) (`c-signature-pad-10`) - Small pads with a thinner ink range in 4 item rows, holding back Submit until every row has a mark
- [Proof of Delivery](items/examples/signature-pad/c-signature-pad-11.md) (`c-signature-pad-11`) - A narrow order card whose large full width button needs a typed receiver and ink, then locks both
- [File Upload](items/examples/signature-pad/c-signature-pad-12.md) (`c-signature-pad-12`) - A 3x scale PNG Blob wrapped in a File object, with Attach and Clear buttons outside the pad driving it by ref

API parts in `references/api/base/signature-pad.md`: Value, SignaturePad, SignaturePadArea, SignaturePadControls, SignaturePadClear, SignaturePadUndo, SignaturePadRedo, SignaturePadSave, SignaturePadGuide, SignaturePadPlaceholder, SignaturePadPreview, useSignaturePad, SignaturePadExportOptions, Helpers, Forms, Data Attributes, Keyboard, Accessibility
Commands: `node scripts/reui.mjs api signature-pad`, `props signature-pad`, `check signature-pad <prop>`

## sortable

A drag-and-drop sortable component designed for seamless item reordering with vertical, grid, and nested layouts.

Use it for:
- Ranked lists such as a play queue, notification channels or release tasks, put in order by a grip
- Tile grids such as a media library, where cards change places across rows and columns
- Grouped options and menus reordered in place, such as product variants or sidebar menu entries

Reach for something else when:
- Cards that move between several status columns on one board -> [Kanban](categories/kanban.md) (component)
- Ranked table rows that keep several columns of values lined up -> [Drag & Drop blocks](blocks/data-grid/drag-drop.md) (page)
- A whole page layout of sidebar, top bar and content area around the list -> [App Shell blocks](blocks/application/app-shell.md) (page)

Read before coding:
- Drag listeners sit on `SortableItemHandle` only, so a `SortableItem` rendered without one cannot be dragged
- Passing `onMove` skips the built-in reorder, so neither `onValueChange` nor `onValueCommit` fires on drop
- The drag preview clones the child of `Sortable` whose `value` matches the dragged item, so a wrapper around `SortableItem` needs that `value` too

Examples (8), each with its source under `data/registry/`:
- [File List](items/examples/sortable/c-sortable-1.md) (`c-sortable-1`) - Product files such as images, specs, video and audio, each row with a type icon, a colored badge and its size
- [Grid Layout](items/examples/sortable/c-sortable-2.md) (`c-sortable-2`) - Asset cards with a title, a one line description and a colored type badge in an equal height 3 column layout, grips shown on hover
- [Nested Layout](items/examples/sortable/c-sortable-3.md) (`c-sortable-3`) - Option groups such as colors, sizes and materials reordered as cards, with each group's values reordered inside it
- [Playlist](items/examples/sortable/c-sortable-4.md) (`c-sortable-4`) - A music queue in a Frame with a track count, a Playing badge on the current song and the length of every track
- [Settings Priority](items/examples/sortable/c-sortable-5.md) (`c-sortable-5`) - Notification channels ranked by delivery order in a Frame, each row with a Switch that turns the channel on or off
- [Sidebar Navigation](items/examples/sortable/c-sortable-6.md) (`c-sortable-6`) - A narrow navigation menu of icon entries, some with a count badge, whose grips stay hidden until a row is hovered
- [Image Gallery](items/examples/sortable/c-sortable-7.md) (`c-sortable-7`) - Tiles for image files labeled with name, pixel dimensions and size, set in a titled Frame panel
- [Persisted Order](items/examples/sortable/c-sortable-8.md) (`c-sortable-8`) - Numbered release tasks whose new order goes to a mock save on each drop, with the old order restored if it fails

API parts in `references/api/base/sortable.md`: Sortable, SortableItem, SortableItemHandle
Commands: `node scripts/reui.mjs api sortable`, `props sortable`, `check sortable <prop>`

## stepper

A step-by-step process for users to navigate through a series of steps.

Use it for:
- Forms and setup flows split into numbered steps that people move back and forth through
- Shipment, delivery and freight tracking shown as stops with times, ETAs and the leg underway
- Incident, ticket, sales, proposal and review workflows laid out as stages, cards, rows or nested tasks

Reach for something else when:
- A finished screen that runs a billing, invoice or vendor task through numbered steps -> [Wizard blocks](blocks/application/wizard.md) (page)
- A complete first run account setup shown right after signup, with invites and goals -> [Onboarding blocks](blocks/application/onboarding.md) (page)
- A storefront purchase that takes shipping and card details beside the cart total -> [Checkout blocks](blocks/ecommerce/checkout.md) (page)

Read before coding:
- `StepperTrigger` takes another element through `render` on the base twin and `asChild` on the radix twin
- Trigger ids come from `step` alone, so 2 steppers on one page need their own `id` and `aria-controls` on each `StepperTrigger`
- `StepperContent` unmounts every inactive step, so keep field values in parent state or pass `forceMount`

Examples (44), each with its source under `data/registry/`:
- [Basic](items/examples/stepper/c-stepper-1.md) (`c-stepper-1`) - A row of 4 numbered circles, uncontrolled, whose connector takes the primary color after each passed step
- [Completed State](items/examples/stepper/c-stepper-2.md) (`c-stepper-2`) - Passed steps painted green on both the circle and its connector, with later numbers in gray
- [Loading State](items/examples/stepper/c-stepper-3.md) (`c-stepper-3`) - Number free ring markers: a dot marks the current step, a spinner the loading one and a check each passed step
- [Controlled](items/examples/stepper/c-stepper-4.md) (`c-stepper-4`) - The active step kept in React state and moved by Previous and Next buttons that disable at either end
- [Labels Below](items/examples/stepper/c-stepper-5.md) (`c-stepper-5`) - Numbered circles that become checks once passed, each with a short label centered below it
- [Left Aligned Titles](items/examples/stepper/c-stepper-6.md) (`c-stepper-6`) - Left aligned numbers over bold titles from User Details to Preview Form, with no lines between steps
- [Icons & Badges](items/examples/stepper/c-stepper-7.md) (`c-stepper-7`) - Icon circles above a Step N eyebrow, a bold title and an In Progress, Completed or Pending badge
- [Descriptions](items/examples/stepper/c-stepper-8.md) (`c-stepper-8`) - Centered steps stacking a number, a title and a one line description, with connectors between them
- [Inline Titles](items/examples/stepper/c-stepper-9.md) (`c-stepper-9`) - A number or check beside each title in one row, with a connector that fills once the step is passed
- [Title & Caption](items/examples/stepper/c-stepper-10.md) (`c-stepper-10`) - A number or check beside a 2 line title and caption per step, joined by muted connectors that never fill
- [Bar With Titles](items/examples/stepper/c-stepper-11.md) (`c-stepper-11`) - Full width bar segments, one per step, filling with the primary color up to the current one, titles below
- [Segmented Bar](items/examples/stepper/c-stepper-12.md) (`c-stepper-12`) - One thick bar of 4 joined segments, a Back link, a current of total counter and a Next button
- [Vertical Descriptions](items/examples/stepper/c-stepper-13.md) (`c-stepper-13`) - A top to bottom column of numbered markers, each with a title and a description beside it, links greening once done
- [Vertical](items/examples/stepper/c-stepper-14.md) (`c-stepper-14`) - A bare column of 3 numbered circles with green links between finished ones and a spinner on the loading step
- [Vertical Titles](items/examples/stepper/c-stepper-15.md) (`c-stepper-15`) - Vertical numbered steps labelled with one title each and no supporting text, content centered below
- [Delivery Stops](items/examples/stepper/c-stepper-16.md) (`c-stepper-16`) - A route list that moves beside its stop detail in wider containers, a spinner on the current stop, Previous and Next
- [Dotted Progress](items/examples/stepper/c-stepper-17.md) (`c-stepper-17`) - Tiny ring dots joined by dotted links in a box at most 240px wide, each named only by its aria label
- [Stage Details](items/examples/stepper/c-stepper-18.md) (`c-stepper-18`) - A stage row that turns into a draggable carousel with faded edges when it overflows, each stage listing label and value pairs
- [Frame Icon Tiles](items/examples/stepper/c-stepper-19.md) (`c-stepper-19`) - A muted Frame header strip with arrows between steps above an empty placeholder panel and Previous and Next
- [Purchase Orders](items/examples/stepper/c-stepper-20.md) (`c-stepper-20`) - A Tree of orders with Ready or Review badges and an actions menu on the active step row, also opened by Shift+F10
- [Security Checks](items/examples/stepper/c-stepper-21.md) (`c-stepper-21`) - A 3 level Tree of areas, numbered steps and checks, whose row status follows where the active check sits
- [Bottom Color Bars](items/examples/stepper/c-stepper-22.md) (`c-stepper-22`) - Step tabs pinned under the content as a footer strip, each in its own color, shortening to numbers when narrow
- [Top Color Bars](items/examples/stepper/c-stepper-23.md) (`c-stepper-23`) - Colored tabs across the top of a Frame panel over static card artwork, for a card entry flow with no fields yet
- [Icon Tile Rows](items/examples/stepper/c-stepper-24.md) (`c-stepper-24`) - Stacked Frame rows clickable edge to edge, each with an IconTile and a status marker at its end, above a Step N of 4 detail
- [Phase Track](items/examples/stepper/c-stepper-25.md) (`c-stepper-25`) - A pale track where only the current phase's slice fills blue, with a spinning dashed dot and refund case copy below
- [Timestamped Checkpoints](items/examples/stepper/c-stepper-26.md) (`c-stepper-26`) - A muted track whose current slice fills with the foreground color, and times shown only for reached checkpoints
- [Transit Arrow](items/examples/stepper/c-stepper-27.md) (`c-stepper-27`) - Times on passed stops and estimates for the rest, over tick marks with an arrow drawn into the selected stop
- [Breadcrumb Steps](items/examples/stepper/c-stepper-28.md) (`c-stepper-28`) - Text only step names beside an Onboarding label and a step counter, dropping to a row of their own below 48rem
- [Compact Inline](items/examples/stepper/c-stepper-29.md) (`c-stepper-29`) - A row of dashed rings and names that keeps only the current name when narrow, the current ring spinning and done ones blue
- [Truck Route](items/examples/stepper/c-stepper-30.md) (`c-stepper-30`) - Icon stops in rings with short fixed legs for rest breaks and a green destination once it is selected
- [Chevron Icon Tiles](items/examples/stepper/c-stepper-31.md) (`c-stepper-31`) - A row of IconTile steps split by chevron icons, with the focus ring drawn on the tile, folding to bare tiles when narrow
- [Numbered Chevrons](items/examples/stepper/c-stepper-32.md) (`c-stepper-32`) - Clip path chevrons that nest notch into arrow, outlined by a drop shadow on focus because the clip hides the ring
- [Filled Chevrons](items/examples/stepper/c-stepper-33.md) (`c-stepper-33`) - An inverse Frame strip of chevrons that hug their labels with no done count, folding to icons around the current step
- [Outlined Chevrons](items/examples/stepper/c-stepper-34.md) (`c-stepper-34`) - Full width chevrons whose traced SVG edges outline the done and current steps at low opacity, after a Plan count chip
- [Flat Chevrons](items/examples/stepper/c-stepper-35.md) (`c-stepper-35`) - Chevrons clipped on the trigger itself, with an inner pill that draws the focus ring, for a contract plan
- [Shipping Route](items/examples/stepper/c-stepper-36.md) (`c-stepper-36`) - A container query route that sheds rows as it narrows, a skewed segment bar on one leg and an arrow past the last port
- [Horizontal Step Cards](items/examples/stepper/c-stepper-37.md) (`c-stepper-37`) - Cards that are the tabs themselves via a FramePanel render, in a 2 or 4 column grid above the detail
- [Shipment Progress](items/examples/stepper/c-stepper-38.md) (`c-stepper-38`) - Icon labels under a tick track that turns solid green when passed, folding to evenly spaced bare icons when narrow
- [Vertical Step Cards](items/examples/stepper/c-stepper-39.md) (`c-stepper-39`) - Stacked tab cards in a 240px column with useId scoped ids, the detail moving under them below 28rem
- [Side Rail Icons](items/examples/stepper/c-stepper-40.md) (`c-stepper-40`) - A glyph of its own per row that turns blue when selected, and a solid green check only at the end of finished rows
- [Status List](items/examples/stepper/c-stepper-41.md) (`c-stepper-41`) - A 180px rail whose current title turns blue, with a spinning ring that follows the selection and useId scoped ids
- [Vertical Status Bars](items/examples/stepper/c-stepper-42.md) (`c-stepper-42`) - A bar per row that splits into 4 dashes on the current step, with the focus ring moved onto the label clear of it
- [Collapsible Sub-Steps](items/examples/stepper/c-stepper-43.md) (`c-stepper-43`) - Numbered phases with a turning chevron, the open one boxed in a Frame that folds when picked again, its live task on a blue edge bar
- [Right-Aligned Sub-Steps](items/examples/stepper/c-stepper-44.md) (`c-stepper-44`) - End aligned labels on a segmented rail with a nested task rail, and status announced through useStepItem

API parts in `references/api/base/stepper.md`: Stepper, StepperNav, StepperItem, StepperTrigger, StepperIndicator, StepperSeparator, StepperTitle, StepperDescription, StepperPanel, StepperContent, Types
Commands: `node scripts/reui.mjs api stepper`, `props stepper`, `check stepper <prop>`

## time-picker

A shadcn time picker with hour, minute, second and AM/PM columns in a popover or inline, text entry, steps, time bounds, form fields and i18n labels.

Use it for:
- Appointment, pickup and delivery slots kept on minute steps inside opening hours
- Recurring times of day in settings, such as a daily digest, a standup or a shift start
- Meeting start and end times, and a publish time set beside a chosen day

Reach for something else when:
- A booking card with a day, a list of open slots, a duration and a confirm step -> [Schedule blocks](blocks/application/schedule.md) (page)
- A day or a range of days picked with no time of day -> [Calendar](categories/calendar.md) (component)
- A whole data entry page where the time is one field among many -> [Form blocks](blocks/application/form.md) (page)

Read before coding:
- A `value` or `defaultValue` set in code shows as given, never snapped to the steps, `min` or `max`; only picks, typing and Now snap
- On `TimePickerTrigger`, `aria-label` replaces the shown value in the accessible name; point `aria-labelledby` at a visible label
- Inside a right to left `dir` wrapper, pass `dir` to `TimePickerContent` too, because the popover portals out of the wrapper

Examples (13), each with its source under `data/registry/`:
- [Inline Panel](items/examples/time-picker/c-time-picker-1.md) (`c-time-picker-1`) - An always open panel set flush in a Card, where each column pick commits at once with no OK step
- [Popover](items/examples/time-picker/c-time-picker-2.md) (`c-time-picker-2`) - The bare root with no children and no state, drawing its own trigger and popover and starting empty
- [Typable Input](items/examples/time-picker/c-time-picker-3.md) (`c-time-picker-3`) - Keyboard first entry in a text field with a clock button, where typed times snap to 5 minute steps
- [12-Hour Seconds](items/examples/time-picker/c-time-picker-4.md) (`c-time-picker-4`) - Second level precision where the trigger reads 02:45:30 PM while the stored value stays 14:45:30
- [Hour Only](items/examples/time-picker/c-time-picker-5.md) (`c-time-picker-5`) - A small fixed width trigger at the end of a settings Item row, with only hour and AM/PM columns
- [Opening Hours](items/examples/time-picker/c-time-picker-6.md) (`c-time-picker-6`) - An empty picker whose columns open on 08:30, the first allowed time, so an hour pick lands inside the window
- [Unavailable Slots](items/examples/time-picker/c-time-picker-7.md) (`c-time-picker-7`) - A lunch hour and a set of booked slots greyed out by one predicate, so hour 12 is disabled whole
- [Start & End](items/examples/time-picker/c-time-picker-8.md) (`c-time-picker-8`) - Two linked pickers where moving the start shifts the end by the same amount and earlier end slots are disabled
- [Time Zone](items/examples/time-picker/c-time-picker-9.md) (`c-time-picker-9`) - Hand composed trigger content and footer: the value, a fixed zone name and the clock, then only Clear and OK
- [Confirm Before Apply](items/examples/time-picker/c-time-picker-10.md) (`c-time-picker-10`) - Popover picks, Now and Clear held as a draft that closing throws away, with OK drawn as the primary button
- [Localized](items/examples/time-picker/c-time-picker-11.md) (`c-time-picker-11`) - One stored value shown through 4 locale tabs, Chinese leading with the period and Arabic digits from a custom formatter
- [Form Validation](items/examples/time-picker/c-time-picker-12.md) (`c-time-picker-12`) - A native form that reads the time from FormData on submit, swaps in a FieldError when empty and clears it on Reset
- [Date & Time](items/examples/time-picker/c-time-picker-13.md) (`c-time-picker-13`) - A day and a time merged into one summary line, with 7 row columns, no footer and a Schedule button

API parts in `references/api/base/time-picker.md`: Value, i18n, TimePicker, TimePickerTrigger, TimePickerValue, TimePickerInput, TimePickerContent, TimePickerPanel, TimePickerColumns, TimePickerColumn, TimePickerFooter, TimePickerNow, TimePickerClear, TimePickerConfirm, useTimePicker, Helpers, Forms, Data Attributes, Keyboard, Accessibility
Commands: `node scripts/reui.mjs api time-picker`, `props time-picker`, `check time-picker <prop>`

## timeline

A visual representation of events in chronological order.

Use it for:
- Project milestones, product roadmaps and release histories, stacked or laid out in a row
- Activity feeds and logs such as git events, deploy runs and team member actions
- Progress through ordered stages, such as order shipping or a build pipeline

Reach for something else when:
- A ready made activity feed, approval tracker or changelog to drop into a page -> [Timeline blocks](blocks/application/timeline.md) (page)
- A full page audit log of access events grouped by day, with filters and export -> [Users blocks](blocks/solutions/users.md) (page)
- A multi step form or setup flow the user clicks through, one panel at a time -> [Stepper](categories/stepper.md) (component)

Read before coding:
- `onValueChange` never fires, since no part changes the step on click or key; progress moves only when you pass a new `value`
- `defaultValue` is 1 when omitted, which sets `data-completed` on the `TimelineItem` with `step` 1; pass 0 when nothing is done yet
- Keep each `TimelineItem` a direct child of `Timeline`; wrapping one in an element hides its `TimelineSeparator` as if it were the last item

Examples (12), each with its source under `data/registry/`:
- [Basic](items/examples/timeline/c-timeline-1.md) (`c-timeline-1`) - The minimal composition: 3 items written inline, each a date, title and line of copy, with the first 2 marked done
- [Roadmap](items/examples/timeline/c-timeline-2.md) (`c-timeline-2`) - Dates set in a right aligned column left of the line from the sm breakpoint, folding above each title on phones
- [Order Status](items/examples/timeline/c-timeline-3.md) (`c-timeline-3`) - Order stages where every step up to the current one fills its node with a check and later steps stay an empty ring
- [Git Activity](items/examples/timeline/c-timeline-4.md) (`c-timeline-4`) - A distinct icon inside each filled node, such as fork, pull request and merge, with the relative time under the description
- [Milestones](items/examples/timeline/c-timeline-5.md) (`c-timeline-5`) - Entries that alternate either side of a center line, each just a date and a title with no body copy
- [Pipeline Steps](items/examples/timeline/c-timeline-6.md) (`c-timeline-6`) - Build stages with a check, spinner or circle node, a status colored duration badge and a collapsible Frame per step, open on load
- [Roadmap Items](items/examples/timeline/c-timeline-7.md) (`c-timeline-7`) - Newest first entries marked by small colored dots, each a tiny uppercase date over one line led by a muted verb
- [Horizontal](items/examples/timeline/c-timeline-8.md) (`c-timeline-8`) - The default dots and line turned to run left to right, with 3 phases side by side below the track
- [Leading Labels](items/examples/timeline/c-timeline-9.md) (`c-timeline-9`) - Dates printed above the track and titles with copy below it, so each phase reads as a labeled tick on the line
- [Deployment Log](items/examples/timeline/c-timeline-10.md) (`c-timeline-10`) - Deploy runs with a green check or red cross node and a status badge, over a mono commit hash, branch and duration row
- [Avatar Activity](items/examples/timeline/c-timeline-11.md) (`c-timeline-11`) - Each event led by the actor's photo as its node, in one sentence that mutes the action between name and target
- [Compact Milestones](items/examples/timeline/c-timeline-12.md) (`c-timeline-12`) - Versions across a row with check, play or circle nodes by status and a Current badge on the version in progress

API parts in `references/api/base/timeline.md`: Timeline, TimelineItem, TimelineDate, TimelineTitle, TimelineIndicator, TimelineSeparator, TimelineHeader, TimelineContent
Commands: `node scripts/reui.mjs api timeline`, `props timeline`, `check timeline <prop>`

## tree

A customizable tree component for React.

Use it for:
- Folder and file explorers for a code project, a workspace or a document store
- Record hierarchies such as CRM accounts and contacts, or an org chart of who reports to whom
- Role permission editors grouped by area, where each action is ticked on or off

Reach for something else when:
- A whole drive page with a folder rail beside a listing of the open folder -> [Files blocks](blocks/solutions/files.md) (page)
- Folder rows with size and item count columns that move into other folders by pointer -> [Drag & Drop blocks](blocks/data-grid/drag-drop.md) (page)
- A pick of one value from a nested list, made inside a popup -> [Cascader](categories/cascader.md) (component)

Read before coding:
- `syncDataLoaderFeature` throws when `getItem` returns nothing or a promise, so children fetched from a server need the async data loader feature
- The `rootItemId` record is never drawn, so its children form the top level and its own name stays hidden
- After adding, moving or removing records behind `dataLoader`, call rebuildTree on `tree`, or the rows keep the old structure

Examples (7), each with its source under `data/registry/`:
- [Basic](items/examples/tree/c-tree-1.md) (`c-tree-1`) - The bare pattern with nothing added: chevron toggles and text only rows over a CRM outline of leads and accounts
- [Indent Lines](items/examples/tree/c-tree-2.md) (`c-tree-2`) - Thin vertical guide lines at each indent step behind plain text rows, painted by one gradient on the root
- [Folder File Icons](items/examples/tree/c-tree-3.md) (`c-tree-3`) - Guide lines with a folder glyph that turns into an open folder on expand and a file glyph on every leaf
- [Plus Minus Toggles](items/examples/tree/c-tree-4.md) (`c-tree-4`) - Plus and minus marks on folders in place of chevrons, over guide lines and open or closed folder glyphs
- [File Explorer](items/examples/tree/c-tree-5.md) (`c-tree-5`) - A code project outline with a colored glyph per file type: amber folders, blue code files, purple stylesheets and yellow JSON
- [Org Chart](items/examples/tree/c-tree-6.md) (`c-tree-6`) - People rows with a photo, name and job title under their manager, nested at a wider 24px step
- [Permissions](items/examples/tree/c-tree-7.md) (`c-tree-7`) - Role access grouped by area with a checkbox on each action row, plus and minus toggles and 5 grants on load

API parts in `references/api/base/tree.md`: Tree, TreeItem, TreeItemLabel, TreeDragLine
Commands: `node scripts/reui.mjs api tree`, `props tree`, `check tree <prop>`

