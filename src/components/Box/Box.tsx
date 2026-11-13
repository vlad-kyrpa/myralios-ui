import type { ElementType } from 'react';
import {
  Radius,
  splitSpacing,
  type PolymorphicInternalProps,
  type PolymorphicProps,
  type SpacingProps,
} from '../core';

/** Background of a Box. */
export enum BoxSurface {
  None = 'none',
  Base = 'base',
  Muted = 'muted',
}

const surfaceColor: Record<BoxSurface, string | undefined> = {
  [BoxSurface.None]: undefined,
  [BoxSurface.Base]: 'var(--color-bg)',
  [BoxSurface.Muted]: 'var(--color-surface)',
};

export type BoxOwnProps = SpacingProps & {
  surface?: BoxSurface;
  bordered?: boolean;
  radius?: Radius;
};

export type BoxProps<E extends ElementType = 'div'> = PolymorphicProps<E, BoxOwnProps>;

/**
 * Generic wrapper for a single piece of content: padding, margin, background, border and radius.
 * Renders a `div` by default; change it with `as`.
 */
export function Box<E extends ElementType = 'div'>(props: BoxProps<E>) {
  const [spacing, rest] = splitSpacing(props as PolymorphicInternalProps<BoxOwnProps>);
  const {
    as,
    surface = BoxSurface.None,
    bordered = false,
    radius = Radius.None,
    style,
    ...native
  } = rest;
  const Component: ElementType = as ?? 'div';

  return (
    <Component
      style={{
        ...spacing,
        background: surfaceColor[surface],
        border: bordered ? 'var(--border-width) solid var(--color-border)' : undefined,
        borderRadius: radius === Radius.None ? undefined : `var(--radius-${radius})`,
        ...style,
      }}
      {...native}
    />
  );
}
