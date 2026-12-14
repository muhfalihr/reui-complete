---
title: Date Selector
description: A universal date selector component with multiple period types, filter modes, and flexible display options.
component: true
base: radix
---

## When to use

- Report and list filters on a day, month, quarter, half year or year with is, before, after or between
- Due date fields opened from a button into a popover or dialog and committed on Apply
- Localized pickers with translated months, a regional date format and a Monday first week

## When not to use

- One day or a from and to span with no period tabs or operators: use [Calendar](https://reui.io/components/calendar.md) (`get_component("calendar")`)
- A date condition sitting beside other field conditions in one query bar: use [Filters](https://reui.io/components/filters.md) (`get_component("filters")`)
- A booking flow that pairs a day with time slots and a confirm step: use the [Schedule blocks](https://reui.io/blocks/application/schedule.md)

## Agent notes

- Period lists run from `minYear` 2015 to `maxYear` 2026 by default, so pass a later `maxYear` to offer next year; `yearRange` alone changes nothing
- `onChange` runs on mount and again whenever its identity changes, so pass a stable state setter, never an inline API call
- The text field takes typed input such as 2025, Q4 or a full date only when `inputHint` is set; without it the field is read only

## Third-party libraries

- date-fns v4: [docs](https://date-fns.org/v4.1.0/docs/Getting-Started)
- React DayPicker v9: [API reference](https://daypicker.dev/v9/api), [docs](https://daypicker.dev/v9/start)

<ComponentPreview
  styleName="radix-nova"
  name="c-date-selector-1"
  align="start"
  className="**:[.preview]:h-auto! **:[.preview]:min-h-[640px]"
/>

## Installation

```bash
npx shadcn@latest add @reui/date-selector
```

## Usage

```tsx
import {
  DateSelector,
  type DateSelectorValue,
} from "@/components/reui/date-selector"
```

```tsx
const [value, setValue] = useState<DateSelectorValue | undefined>()

return <DateSelector value={value} onChange={setValue} label="Due date" />
```

## Examples

### With Popover

<ComponentPreview styleName="radix-nova" name="c-date-selector-2" />

### With Dialog

<ComponentPreview styleName="radix-nova" name="c-date-selector-3" />

### With i18n Support

<ComponentPreview styleName="radix-nova" name="c-date-selector-4" />

## API Reference

### DateSelector

The main component for selecting dates and time periods.

| Prop                | Type                                 | Default                    | Description                                                              |
| :------------------ | :----------------------------------- | :------------------------- | :----------------------------------------------------------------------- |
| `value`             | `DateSelectorValue`                  | -                          | The current value of the selector.                                       |
| `onChange`          | `(value: DateSelectorValue) => void` | -                          | Callback fired when the value changes.                                   |
| `allowRange`        | `boolean`                            | `true`                     | Whether to allow selecting date ranges (using "between" operator).       |
| `periodTypes`       | `DateSelectorPeriodType[]`           | -                          | List of available period types (day, month, etc.).                       |
| `defaultPeriodType` | `DateSelectorPeriodType`             | `"day"`                    | The initial period type.                                                 |
| `defaultFilterType` | `DateSelectorFilterType`             | `"is"`                     | The initial filter operator.                                             |
| `presetMode`        | `DateSelectorFilterType`             | -                          | If set, locks the selector to this specific filter mode.                 |
| `showInput`         | `boolean`                            | `true`                     | Whether to show the text input field above the selector.                 |
| `showTwoMonths`     | `boolean`                            | `true`                     | Whether to show two months in the calendar view (desktop only).          |
| `label`             | `string`                             | -                          | Optional label to display above the filter toggle.                       |
| `yearRange`         | `number`                             | `10`                       | The number of years to show in the year/month/quarter list.              |
| `baseYear`          | `number`                             | `new Date().getFullYear()` | The reference year for the year selection list.                          |
| `minYear`           | `number`                             | `2015`                     | The minimum selectable year.                                             |
| `maxYear`           | `number`                             | `2026`                     | The maximum selectable year.                                             |
| `i18n`              | `Partial<DateSelectorI18nConfig>`    | -                          | Custom labels and operators for internationalization.                    |
| `inputHint`         | `string`                             | -                          | Optional hint text to display in the input field when empty and focused. |
| `dayDateFormat`     | `string`                             | `"MM/dd/yyyy"`             | The format used to display single days.                                  |
| `className`         | `string`                             | -                          | Additional CSS classes for the container.                                |

---

### Interfaces

#### DateSelectorValue

The structure of the value returned by the `onChange` callback.

| Property     | Type                              | Description                                                                |
| :----------- | :-------------------------------- | :------------------------------------------------------------------------- |
| `period`     | `DateSelectorPeriodType`          | The selected period type (`day`, `month`, `quarter`, `half-year`, `year`). |
| `operator`   | `DateSelectorFilterType`          | The selected operator (`is`, `before`, `after`, `between`).                |
| `startDate`  | `Date`                            | The selected start date (for `day` period).                                |
| `endDate`    | `Date`                            | The selected end date (for `day` period range).                            |
| `year`       | `number`                          | The selected year.                                                         |
| `month`      | `number`                          | The selected month (0-11).                                                 |
| `quarter`    | `number`                          | The selected quarter (0-3).                                                |
| `halfYear`   | `number`                          | The selected half-year (0-1).                                              |
| `rangeStart` | `{ year: number; value: number }` | The start of a period range.                                               |
| `rangeEnd`   | `{ year: number; value: number }` | The end of a period range.                                                 |
