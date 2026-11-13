import type { ComponentPropsWithRef } from 'react';
import {
  combine,
  Size,
  textToneColor,
  type AccessibleLabelProps,
  type SizeProps,
  type TextTone,
} from '../core';
import styles from './Icon.module.css';

/** Without `label` the icon is treated as decorative and hidden from screen readers. */
export type IconProps = ComponentPropsWithRef<'span'> &
  SizeProps &
  AccessibleLabelProps & {
    /** Color. Unset keeps the surrounding text color. */
    tone?: TextTone;
  };

/**
 * Sizes and colors any SVG icon consistently. Pass the `<svg>` as the child;
 * it is scaled to fill the icon box and should use `currentColor`.
 */
export function Icon({ size = Size.Md, tone, label, className, style, ...rest }: IconProps) {
  return (
    <span
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={combine(styles.icon, styles[size], className)}
      style={{ color: tone && textToneColor[tone], ...style }}
      {...rest}
    />
  );
}
