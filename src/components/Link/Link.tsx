import type { ElementType } from 'react';
import {
  combine,
  TextTone,
  textStyle,
  type PolymorphicInternalProps,
  type PolymorphicProps,
  type TextStyleProps,
} from '../core';
import styles from './Link.module.css';

/** When a Link shows its underline. */
export enum LinkUnderline {
  Always = 'always',
  Hover = 'hover',
  None = 'none',
}

export type LinkOwnProps = TextStyleProps & {
  underline?: LinkUnderline;
  /** Open in a new tab (adds `target="_blank"` and a safe `rel`). */
  external?: boolean;
};

export type LinkProps<E extends ElementType = 'a'> = PolymorphicProps<E, LinkOwnProps>;

/**
 * Styled link. Renders an `a` by default; pass a router link via `as`,
 * e.g. `<Link as={RouterLink} to="/settings">`. Tone defaults to `Primary`.
 */
export function Link<E extends ElementType = 'a'>(props: LinkProps<E>) {
  const {
    as,
    size,
    weight,
    tone = TextTone.Primary,
    align,
    underline = LinkUnderline.Hover,
    external = false,
    className,
    style,
    ...native
  } = props as PolymorphicInternalProps<LinkOwnProps>;
  const Component: ElementType = as ?? 'a';

  return (
    <Component
      className={combine(styles.link, styles[underline], className)}
      style={{ ...textStyle({ size, weight, tone, align }), ...style }}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...native}
    />
  );
}
