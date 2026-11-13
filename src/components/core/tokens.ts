import { FontWeight, Radius, Space, TextSize, TextTone } from './enums';

/**
 * Enum → CSS variable maps: the TypeScript side of styles/tokens.css.
 * `Record<Enum, …>` makes TypeScript fail if an enum member has no token,
 * and keeps enum values independent of token names.
 */

export const spaceToken: Record<Space, string> = {
  [Space.S0]: 'var(--space-0)',
  [Space.S1]: 'var(--space-1)',
  [Space.S2]: 'var(--space-2)',
  [Space.S3]: 'var(--space-3)',
  [Space.S4]: 'var(--space-4)',
  [Space.S5]: 'var(--space-5)',
  [Space.S6]: 'var(--space-6)',
  [Space.S7]: 'var(--space-7)',
  [Space.S8]: 'var(--space-8)',
  [Space.S9]: 'var(--space-9)',
  [Space.S10]: 'var(--space-10)',
  [Space.S11]: 'var(--space-11)',
  [Space.S12]: 'var(--space-12)',
};

/** `None` maps to `undefined` so no inline radius is set at all. */
export const radiusToken: Record<Radius, string | undefined> = {
  [Radius.None]: undefined,
  [Radius.Sm]: 'var(--radius-sm)',
  [Radius.Md]: 'var(--radius-md)',
  [Radius.Lg]: 'var(--radius-lg)',
  [Radius.Full]: 'var(--radius-full)',
};

export const textSizeToken: Record<TextSize, string> = {
  [TextSize.Xs]: 'var(--text-xs)',
  [TextSize.Sm]: 'var(--text-sm)',
  [TextSize.Md]: 'var(--text-md)',
  [TextSize.Lg]: 'var(--text-lg)',
  [TextSize.Xl]: 'var(--text-xl)',
  [TextSize.Xl2]: 'var(--text-2xl)',
  [TextSize.Xl3]: 'var(--text-3xl)',
  [TextSize.Xl4]: 'var(--text-4xl)',
};

export const fontWeightToken: Record<FontWeight, string> = {
  [FontWeight.Regular]: 'var(--weight-regular)',
  [FontWeight.Medium]: 'var(--weight-medium)',
  [FontWeight.Semibold]: 'var(--weight-semibold)',
  [FontWeight.Bold]: 'var(--weight-bold)',
};

/** `Inherit` maps to `undefined` so the parent's color is kept. */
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
