# Shadcn Segmented Progress

> Segmented progress with step labels

- Type: example, free and open source (MIT)
- Component: [Questionnaire](https://reui.io/components/questionnaire.md)
- Page: https://reui.io/components/questionnaire/c-questionnaire-4
- Docs (Base UI): https://ui.shadcn.com/docs/components/base/questionnaire.md
- Docs (Radix UI): https://ui.shadcn.com/docs/components/radix/questionnaire.md
- MCP: `get_example("c-questionnaire-4")`
- Registry item: https://reui.io/r/styles/base-nova/c-questionnaire-4.json
- Uses: Button, Empty, Questionnaire

## Best for

A bare flow whose counter is redrawn as filled segments with a named step, ending on an Empty success state

## Agent notes

- Keep `w-full` on `QuestionnaireProgress`, which ships `w-fit` with a minimum width sized for its default text
- `aria-valuetext` is set after the `props` spread so the step label replaces the built in Question N of M announcement

## When not to use

- Segments that track a task or checklist with no question behind each one: use [Progress](https://reui.io/components/progress.md) (`get_component("progress")`)
- Named steps the visitor clicks to jump straight to any one: use [Stepper](https://reui.io/components/stepper.md) (`get_component("stepper")`)

## Install

```bash
npx shadcn@latest add @reui/c-questionnaire-4
```

## About Shadcn Questionnaire

### When to use

- Onboarding and setup flows that ask one single or multiple answer question per screen
- Short intake surveys, such as how a visitor heard about you or what they are moving off
- Question flows with an optional step, a branch that joins on an earlier answer or a rule across answers

### When not to use

- Steps that each hold a whole screen of mixed fields rather than one question: use [Stepper](https://reui.io/components/stepper.md) (`get_component("stepper")`)
- A bar that reports how far an upload, a goal or a task has got, with no questions: use [Progress](https://reui.io/components/progress.md) (`get_component("progress")`)
- A complete first-run screen that also collects a profile, a timezone and teammate invites: use the [Onboarding blocks](https://reui.io/blocks/application/onboarding.md)

### Agent notes

- A `QuestionnaireItem` whose `name` is missing from the root `items` list is left out of the flow and the count, with only a dev warning
- `handleSubmit` reads the answers with `FormData` and only renders a local confirmation; send them to your API from there
- `QuestionnaireActions` is a 3 column grid placed for Previous, Skip and Next or Submit, so keep any other button outside it

Every ReUI item has a twin like this one; the index is https://reui.io/llms.txt. Agents with the ReUI MCP (https://reui.io/docs/mcp) get the same guidance from the getters named above.
