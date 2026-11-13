/**
 * Shared option enums used across components.
 * Component-specific options (e.g. ButtonVariant) live next to their component.
 */

/**
 * Spacing scale step; maps to `--space-N` in tokens.css.
 * Numeric, so both `gap={Space.S4}` and `gap={4}` type-check (13 does not).
 */
export enum Space {
  S0 = 0,
  S1 = 1,
  S2 = 2,
  S3 = 3,
  S4 = 4,
  S5 = 5,
  S6 = 6,
  S7 = 7,
  S8 = 8,
  S9 = 9,
  S10 = 10,
  S11 = 11,
  S12 = 12,
}

/** Control size (buttons, inputs, badges, icons, spinners). */
export enum Size {
  Sm = 'sm',
  Md = 'md',
  Lg = 'lg',
}

/** Semantic color of a component (alerts, badges). */
export enum Tone {
  Neutral = 'neutral',
  Primary = 'primary',
  Info = 'info',
  Success = 'success',
  Warning = 'warning',
  Danger = 'danger',
}

/** Text color. `Inherit` keeps the parent's color. */
export enum TextTone {
  Default = 'default',
  Muted = 'muted',
  Primary = 'primary',
  Info = 'info',
  Success = 'success',
  Warning = 'warning',
  Danger = 'danger',
  Inherit = 'inherit',
}

/** Font size; maps to `--text-*` in tokens.css. */
export enum TextSize {
  Xs = 'xs',
  Sm = 'sm',
  Md = 'md',
  Lg = 'lg',
  Xl = 'xl',
  Xl2 = '2xl',
  Xl3 = '3xl',
  Xl4 = '4xl',
}

/** Font weight; maps to `--weight-*` in tokens.css. */
export enum FontWeight {
  Regular = 'regular',
  Medium = 'medium',
  Semibold = 'semibold',
  Bold = 'bold',
}

/** Horizontal text alignment. */
export enum TextAlign {
  Start = 'start',
  Center = 'center',
  End = 'end',
}

/** Cross-axis alignment of flex children. */
export enum Align {
  Start = 'start',
  Center = 'center',
  End = 'end',
  Stretch = 'stretch',
  Baseline = 'baseline',
}

/** Main-axis distribution of flex children. */
export enum Justify {
  Start = 'start',
  Center = 'center',
  End = 'end',
  Between = 'between',
}

/** Direction of a one-dimensional element (divider, gap, radio group). */
export enum Axis {
  Horizontal = 'horizontal',
  Vertical = 'vertical',
}

/** Corner radius; maps to `--radius-*` in tokens.css. */
export enum Radius {
  None = 'none',
  Sm = 'sm',
  Md = 'md',
  Lg = 'lg',
  Full = 'full',
}
