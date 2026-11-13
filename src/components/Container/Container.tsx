import type { ElementType } from 'react';
import {
  Space,
  splitSpacing,
  type PolymorphicInternalProps,
  type PolymorphicProps,
  type SpacingProps,
} from '../core';

/** Maximum width of a Container; maps to `--container-*` in tokens.css. */
export enum ContainerSize {
  Sm = 'sm',
  Md = 'md',
  Lg = 'lg',
  Full = 'full',
}

/** `Full` maps to `undefined`: no max width. */
const containerWidth: Record<ContainerSize, string | undefined> = {
  [ContainerSize.Sm]: 'var(--container-sm)',
  [ContainerSize.Md]: 'var(--container-md)',
  [ContainerSize.Lg]: 'var(--container-lg)',
  [ContainerSize.Full]: undefined,
};

export type ContainerOwnProps = SpacingProps & {
  size?: ContainerSize;
};

export type ContainerProps<E extends ElementType = 'div'> = PolymorphicProps<E, ContainerOwnProps>;

/**
 * Page / section wrapper: centers its content horizontally and limits its width.
 * Has horizontal padding of `Space.S4` by default so content never touches the screen edge.
 */
export function Container<E extends ElementType = 'div'>(props: ContainerProps<E>) {
  const [spacing, rest] = splitSpacing({
    px: Space.S4,
    ...(props as PolymorphicInternalProps<ContainerOwnProps>),
  });
  const { as, size = ContainerSize.Lg, style, ...native } = rest;
  const Component: ElementType = as ?? 'div';

  return (
    <Component
      style={{
        width: '100%',
        maxWidth: containerWidth[size],
        ...spacing,
        marginLeft: spacing.marginLeft ?? 'auto',
        marginRight: spacing.marginRight ?? 'auto',
        ...style,
      }}
      {...native}
    />
  );
}
