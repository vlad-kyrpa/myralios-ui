import type { ComponentPropsWithRef } from 'react';
import {
  combine,
  IconSvg,
  Size,
  textToneColor,
  type AccessibleLabelProps,
  type IconName,
  type SizeProps,
  type TextTone,
} from '../core';
import styles from './Icon.module.css';

/** Without `label` the icon is treated as decorative and hidden from screen readers. */
export type IconProps = ComponentPropsWithRef<'span'> &
  SizeProps &
  AccessibleLabelProps & {
    /** Icon from the registry. Leave unset to pass your own `<svg>` as the child instead. */
    name?: IconName;
    /** Color. Unset keeps the surrounding text color. */
    tone?: TextTone;
  };

/**
 * Sizes and colors an icon consistently. Draws `name` from the icon registry
 * (see `IconProvider` to swap it), or any `<svg>` child that uses `currentColor`.
 */
export function Icon({
  name,
  size = Size.Md,
  tone,
  label,
  className,
  style,
  children,
  ...rest
}: IconProps) {
  return (
    <span
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={combine(styles.icon, styles[size], className)}
      style={{ color: tone && textToneColor[tone], ...style }}
      {...rest}
    >
      {name ? <IconSvg name={name} /> : children}
    </span>
  );
}
