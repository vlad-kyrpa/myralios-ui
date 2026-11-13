import type { ComponentPropsWithRef } from 'react';
import tone from '../core/tone.module.css';
import { combine, Size, Tone, type SizeProps, type ToneProps } from '../core';
import styles from './Badge.module.css';

/** Fill style of a Badge. */
export enum BadgeVariant {
  Subtle = 'subtle',
  Solid = 'solid',
  Outline = 'outline',
}

export type BadgeProps = ComponentPropsWithRef<'span'> &
  ToneProps &
  SizeProps & {
    variant?: BadgeVariant;
  };

/** Small status label, e.g. "New", "Paid", "Failed". */
export function Badge({
  tone: toneValue = Tone.Neutral,
  variant = BadgeVariant.Subtle,
  size = Size.Md,
  className,
  ...rest
}: BadgeProps) {
  return (
    <span
      className={combine(styles.badge, tone[toneValue], styles[variant], styles[size], className)}
      {...rest}
    />
  );
}
