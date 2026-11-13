import type { CSSProperties } from 'react';
import { Align, Justify, TextTone, type Space } from './enums';
import type { SpacingProps, TextStyleProps } from './types';

/** Joins class names, skipping falsy values. */
export function combine(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ');
}

/** CSS value for a spacing step, e.g. `var(--space-4)`. */
export function spaceVar(step: Space): string {
  return `var(--space-${step})`;
}

const SPACING_KEYS = [
  'p',
  'px',
  'py',
  'pt',
  'pr',
  'pb',
  'pl',
  'm',
  'mx',
  'my',
  'mt',
  'mr',
  'mb',
  'ml',
] as const satisfies ReadonlyArray<keyof SpacingProps>;

function firstSpace(...values: Array<Space | undefined>): string | undefined {
  const value = values.find((v) => v !== undefined);
  return value === undefined ? undefined : spaceVar(value);
}

/** Converts spacing props into inline styles. The most specific prop wins (`pt` > `py` > `p`). */
export function spacingStyle(s: SpacingProps): CSSProperties {
  return {
    paddingTop: firstSpace(s.pt, s.py, s.p),
    paddingRight: firstSpace(s.pr, s.px, s.p),
    paddingBottom: firstSpace(s.pb, s.py, s.p),
    paddingLeft: firstSpace(s.pl, s.px, s.p),
    marginTop: firstSpace(s.mt, s.my, s.m),
    marginRight: firstSpace(s.mr, s.mx, s.m),
    marginBottom: firstSpace(s.mb, s.my, s.m),
    marginLeft: firstSpace(s.ml, s.mx, s.m),
  };
}

/** Splits spacing props from the rest: returns `[spacingStyle, remainingProps]`. */
export function splitSpacing<T extends SpacingProps>(
  props: T,
): [CSSProperties, Omit<T, keyof SpacingProps>] {
  const rest: Record<string, unknown> = { ...props };
  for (const key of SPACING_KEYS) delete rest[key];
  return [spacingStyle(props), rest as Omit<T, keyof SpacingProps>];
}

export const alignValue: Record<Align, CSSProperties['alignItems']> = {
  [Align.Start]: 'flex-start',
  [Align.Center]: 'center',
  [Align.End]: 'flex-end',
  [Align.Stretch]: 'stretch',
  [Align.Baseline]: 'baseline',
};

export const justifyValue: Record<Justify, CSSProperties['justifyContent']> = {
  [Justify.Start]: 'flex-start',
  [Justify.Center]: 'center',
  [Justify.End]: 'flex-end',
  [Justify.Between]: 'space-between',
};

export const textToneColor: Record<TextTone, string | undefined> = {
  [TextTone.Default]: 'var(--color-text)',
  [TextTone.Muted]: 'var(--color-text-muted)',
  [TextTone.Primary]: 'var(--color-primary)',
  [TextTone.Info]: 'var(--color-info)',
  [TextTone.Success]: 'var(--color-success)',
  [TextTone.Warning]: 'var(--color-warning)',
  [TextTone.Danger]: 'var(--color-danger)',
  [TextTone.Inherit]: undefined,
};

/** Converts typography props into inline styles. Unset props inherit from the parent. */
export function textStyle({ size, weight, tone, align }: TextStyleProps): CSSProperties {
  return {
    fontSize: size && `var(--text-${size})`,
    fontWeight: weight && `var(--weight-${weight})`,
    color: tone && textToneColor[tone],
    textAlign: align,
  };
}
