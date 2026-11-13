import { Axis, spaceToken, type OrientationProps, type Space } from '../core';

/** `orientation`: `Vertical` (default) adds height, `Horizontal` adds width. */
export type GapSizeProps = OrientationProps & {
  /** Amount of empty space. */
  size: Space;
};

/**
 * Fixed empty space for one-off, uneven spacing.
 * Escape hatch: prefer the `gap` prop of Stack / Inline / Grid for regular spacing.
 */
export function Gap({ size, orientation = Axis.Vertical }: GapSizeProps) {
  const length = spaceToken[size];
  return (
    <div
      aria-hidden
      style={{
        flex: 'none',
        width: orientation === Axis.Horizontal ? length : undefined,
        height: orientation === Axis.Vertical ? length : undefined,
      }}
    />
  );
}
