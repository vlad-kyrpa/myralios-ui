import type { ComponentPropsWithRef } from 'react';
import { compound, FontWeight, TextSize, textStyle, type TextStyleProps } from '../core';

/** HTML heading level. Numeric, so `level={2}` also works. */
export enum HeadingLevel {
  H1 = 1,
  H2 = 2,
  H3 = 3,
  H4 = 4,
  H5 = 5,
  H6 = 6,
}

const tagByLevel = {
  [HeadingLevel.H1]: 'h1',
  [HeadingLevel.H2]: 'h2',
  [HeadingLevel.H3]: 'h3',
  [HeadingLevel.H4]: 'h4',
  [HeadingLevel.H5]: 'h5',
  [HeadingLevel.H6]: 'h6',
} as const;

const defaultSizeByLevel: Record<HeadingLevel, TextSize> = {
  [HeadingLevel.H1]: TextSize.Xl3,
  [HeadingLevel.H2]: TextSize.Xl2,
  [HeadingLevel.H3]: TextSize.Xl,
  [HeadingLevel.H4]: TextSize.Lg,
  [HeadingLevel.H5]: TextSize.Md,
  [HeadingLevel.H6]: TextSize.Sm,
};

export type HeadingProps = Omit<ComponentPropsWithRef<'h2'>, 'color'> &
  TextStyleProps & {
    /** HTML level (`h1`–`h6`). Default `H2`. */
    level?: HeadingLevel;
  };

/**
 * Section heading. `level` sets the HTML tag; `size` sets the visual size independently
 * (defaults to a size matching the level). Shortcuts: `Heading.H1` … `Heading.H6`.
 */
function HeadingRoot({
  level = HeadingLevel.H2,
  size = defaultSizeByLevel[level],
  weight = FontWeight.Bold,
  tone,
  align,
  style,
  ...rest
}: HeadingProps) {
  const Tag = tagByLevel[level];
  return <Tag style={{ ...textStyle({ size, weight, tone, align }), ...style }} {...rest} />;
}

/** Creates a fixed-level shortcut component, e.g. `Heading.H1`. */
function headingOfLevel(level: HeadingLevel) {
  /** Heading with a fixed level; accepts every other Heading prop. */
  function LevelHeading(props: Omit<HeadingProps, 'level'>) {
    return <HeadingRoot level={level} {...props} />;
  }
  LevelHeading.displayName = `Heading.H${level}`;
  return LevelHeading;
}

export const Heading = compound(HeadingRoot, {
  H1: headingOfLevel(HeadingLevel.H1),
  H2: headingOfLevel(HeadingLevel.H2),
  H3: headingOfLevel(HeadingLevel.H3),
  H4: headingOfLevel(HeadingLevel.H4),
  H5: headingOfLevel(HeadingLevel.H5),
  H6: headingOfLevel(HeadingLevel.H6),
});
