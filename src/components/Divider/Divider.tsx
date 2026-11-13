import { Axis, Space, spaceVar, type OrientationProps } from '../core';

/** `orientation`: `Horizontal` (default) draws a line across, `Vertical` a line down (use inside Inline). */
export type DividerProps = OrientationProps & {
  /** Empty space on both sides of the line. Default `Space.S0`. */
  space?: Space;
};

/** Separator line between content. Stretches to fill its container along its axis. */
export function Divider({ orientation = Axis.Horizontal, space = Space.S0 }: DividerProps) {
  const line = 'var(--border-width) solid var(--color-border)';
  const margin = spaceVar(space);

  if (orientation === Axis.Vertical) {
    return (
      <div
        role="separator"
        aria-orientation="vertical"
        style={{ alignSelf: 'stretch', flex: 'none', borderLeft: line, marginInline: margin }}
      />
    );
  }

  return (
    <hr style={{ alignSelf: 'stretch', border: 0, borderTop: line, marginBlock: margin }} />
  );
}
