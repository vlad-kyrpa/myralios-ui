import type { ElementType } from 'react';
import {
  Align,
  alignValue,
  Justify,
  justifyValue,
  Space,
  spaceToken,
  splitSpacing,
  type FlexAlignProps,
  type GapProps,
  type PolymorphicInternalProps,
  type PolymorphicProps,
  type SpacingProps,
} from '../core';

export type InlineOwnProps = SpacingProps &
  GapProps &
  FlexAlignProps & {
    /** Wrap onto new lines when there is not enough room. Default `true`. */
    wrap?: boolean;
  };

export type InlineProps<E extends ElementType = 'div'> = PolymorphicProps<E, InlineOwnProps>;

/**
 * Horizontal layout: places children in a row with an even `gap` between them (default `Space.S4`).
 * Wraps on small screens and centers children vertically by default.
 */
export function Inline<E extends ElementType = 'div'>(props: InlineProps<E>) {
  const [spacing, rest] = splitSpacing(props as PolymorphicInternalProps<InlineOwnProps>);
  const {
    as,
    gap = Space.S4,
    align = Align.Center,
    justify = Justify.Start,
    wrap = true,
    style,
    ...native
  } = rest;
  const Component: ElementType = as ?? 'div';

  return (
    <Component
      style={{
        display: 'flex',
        flexDirection: 'row',
        flexWrap: wrap ? 'wrap' : 'nowrap',
        gap: spaceToken[gap],
        alignItems: alignValue[align],
        justifyContent: justifyValue[justify],
        ...spacing,
        ...style,
      }}
      {...native}
    />
  );
}
