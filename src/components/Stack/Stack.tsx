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

export type StackOwnProps = SpacingProps & GapProps & FlexAlignProps;

export type StackProps<E extends ElementType = 'div'> = PolymorphicProps<E, StackOwnProps>;

/**
 * Vertical layout: places children in a column with an even `gap` between them (default `Space.S4`).
 * Children stretch to full width by default.
 */
export function Stack<E extends ElementType = 'div'>(props: StackProps<E>) {
  const [spacing, rest] = splitSpacing(props as PolymorphicInternalProps<StackOwnProps>);
  const {
    as,
    gap = Space.S4,
    align = Align.Stretch,
    justify = Justify.Start,
    style,
    ...native
  } = rest;
  const Component: ElementType = as ?? 'div';

  return (
    <Component
      style={{
        display: 'flex',
        flexDirection: 'column',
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
