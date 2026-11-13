import type { CSSProperties, ElementType } from 'react';
import {
  textStyle,
  type PolymorphicInternalProps,
  type PolymorphicProps,
  type TextStyleProps,
} from '../core';

export type TextOwnProps = TextStyleProps & {
  /** Cut the text to a single line with an ellipsis. */
  truncate?: boolean;
  /** Cut the text after this many lines with an ellipsis. */
  lines?: number;
};

export type TextProps<E extends ElementType = 'p'> = PolymorphicProps<E, TextOwnProps>;

function clampStyle(truncate: boolean, lines: number | undefined): CSSProperties {
  if (truncate) {
    return { overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' };
  }
  if (lines !== undefined) {
    return {
      display: '-webkit-box',
      WebkitBoxOrient: 'vertical',
      WebkitLineClamp: lines,
      overflow: 'hidden',
    };
  }
  return {};
}

/**
 * Body text with size, weight, tone (color) and alignment. Unset options inherit from the parent.
 * Renders a `p` by default; use `as="span"` for inline text.
 */
export function Text<E extends ElementType = 'p'>(props: TextProps<E>) {
  const {
    as,
    size,
    weight,
    tone,
    align,
    truncate = false,
    lines,
    style,
    ...native
  } = props as PolymorphicInternalProps<TextOwnProps>;
  const Component: ElementType = as ?? 'p';

  return (
    <Component
      style={{
        ...textStyle({ size, weight, tone, align }),
        ...clampStyle(truncate, lines),
        ...style,
      }}
      {...native}
    />
  );
}
