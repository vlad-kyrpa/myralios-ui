import type { ElementType } from 'react';
import {
  Space,
  spaceToken,
  splitSpacing,
  type GapProps,
  type PolymorphicInternalProps,
  type PolymorphicProps,
  type SpacingProps,
} from '../core';

export type GridOwnProps = SpacingProps &
  GapProps & {
    /** Fixed number of equal columns. */
    columns?: number;
    /**
     * Responsive alternative to `columns`: fit as many columns as possible,
     * each at least this wide (any CSS length). Default `'16rem'` when `columns` is not set.
     */
    minColumnWidth?: string;
  };

export type GridProps<E extends ElementType = 'div'> = PolymorphicProps<E, GridOwnProps>;

/**
 * Two-dimensional layout: a CSS grid with a fixed number of `columns`
 * or responsive columns of `minColumnWidth`, and a `gap` between cells (default `Space.S4`).
 */
export function Grid<E extends ElementType = 'div'>(props: GridProps<E>) {
  const [spacing, rest] = splitSpacing(props as PolymorphicInternalProps<GridOwnProps>);
  const { as, gap = Space.S4, columns, minColumnWidth = '16rem', style, ...native } = rest;
  const Component: ElementType = as ?? 'div';

  const template =
    columns !== undefined
      ? `repeat(${columns}, minmax(0, 1fr))`
      : `repeat(auto-fit, minmax(min(${minColumnWidth}, 100%), 1fr))`;

  return (
    <Component
      style={{
        display: 'grid',
        gridTemplateColumns: template,
        gap: spaceToken[gap],
        ...spacing,
        ...style,
      }}
      {...native}
    />
  );
}
