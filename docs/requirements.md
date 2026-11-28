# Requirements

## Basic idea

A set of components that:

- are configurable enough to cover common use cases;
- work well together;
- support flexible UI layouts;
- can ideally be used without overriding classes at all, just by composing components.

## Styles

- Styles are centralized: a single file where I can change everything from a visual perspective.

## Layout

- Provide layout helpers that every other component can easily be built with.

## Types

- Use a strict, consistent type system for component options.
- Define shared property types and compose component props from them using `extends` or `&`.
- Custom overrides and one-off fields are the exception, not the rule.
- Props that accept a fixed set of options should use enums, not union types.
- Every component function should have a comment describing it.
- Child components (e.g. `List` and `ListItem`) should be accessible via dot notation, like `List.Item`. Create a reusable utility for constructing such compound components.

## Components (v1)

Compound components (using the dot-notation utility) are marked with their parts.

### Layout

| Component   | Purpose                                                                   |
| ----------- | ------------------------------------------------------------------------- |
| `Box`       | Generic wrapper: padding, margin, background, border, radius.             |
| `Stack`     | Vertical flex layout with a gap between children.                         |
| `Inline`    | Horizontal flex layout with a gap; wraps on small screens.                |
| `Grid`      | CSS grid with a set number of columns (or auto-fit) and a gap.            |
| `Container` | Centers content and limits its max width (page and section wrapper).      |
| `Gap`       | Fixed empty space for one-off, uneven spacing. Escape hatch, not default. |
| `Divider`   | Horizontal or vertical separator line.                                    |

### Typography

| Component | Purpose                                                                                         |
| --------- | ----------------------------------------------------------------------------------------------- |
| `Heading` | Headings `h1`–`h6`, with visual size independent of the HTML level. have via child `Heading.H1` |
| `Text`    | Body text: size, weight, color (default, muted, danger…), truncation.                           |
| `Link`    | Styled anchor; can also render a router link via an `as` prop.                                  |

### Actions

| Component    | Purpose                                                            |
| ------------ | ------------------------------------------------------------------ |
| `Button`     | Variants, sizes, full width, loading state, leading/trailing icon. |
| `IconButton` | Square icon-only button; requires an accessible label.             |

### Forms

| Component  | Purpose                                                                            |
| ---------- | ---------------------------------------------------------------------------------- |
| `Field`    | Wraps any control with a label, hint and error message; wires up ids and `aria-*`. |
| `Input`    | Text input: sizes, invalid state, optional leading/trailing slot.                  |
| `Textarea` | Multi-line text input, optional auto-resize.                                       |
| `Select`   | Styled native `<select>`.                                                          |
| `Checkbox` | Checkbox with a label.                                                             |
| `Radio`    | Radio group. Parts: `Radio.Group`, `Radio.Item`.                                   |
| `Switch`   | On/off toggle.                                                                     |

### Data display

| Component | Purpose                                                         |
| --------- | --------------------------------------------------------------- |
| `List`    | Vertical list with optional dividers. Parts: `List.Item`.       |
| `Badge`   | Small status label: neutral, primary, success, warning, danger. |
| `Icon`    | Sizes and colors an icon from the registry (`name`) or any SVG. |

### Feedback

| Component  | Purpose                                         |
| ---------- | ----------------------------------------------- |
| `Alert`    | Inline message: info, success, warning, danger. |
| `Spinner`  | Loading indicator; sizes.                       |
| `Skeleton` | Placeholder block shown while content loads.    |

### Overlays

| Component | Purpose                                                                                                           |
| --------- | ----------------------------------------------------------------------------------------------------------------- |
| `Modal`   | Native `<dialog>`: focus trap, Esc, inert page, scroll lock. Parts: `Modal.Header`, `Modal.Body`, `Modal.Footer`. |

### Icons

- Icons are in-house SVG files in `src/icons/svg/`, compiled by a script into a typed registry (`IconName` enum).
- The registry is swappable: replace the SVG set at build time, or override icons at runtime with `IconProvider`.
- Components that draw icons themselves (Select chevron, Alert close) also read them from the registry.

### v2

Components that need floating positioning or more complex state, left out of v1 on purpose:
`Tooltip`, `Popover`, `Menu` / `Dropdown`, `Toast`, `Combobox`, `Table`, `Pagination`, `Accordion`, `Breadcrumbs`.
