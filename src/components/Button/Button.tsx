import type { ComponentPropsWithRef } from 'react';
import { combine, Size, type SizeProps, type SlotProps } from '../core';
import styles from './Button.module.css';

/** Visual style of a Button or IconButton. */
export enum ButtonVariant {
  Primary = 'primary',
  Secondary = 'secondary',
  Ghost = 'ghost',
  Danger = 'danger',
}

/** `leading` / `trailing` go before / after the label, usually an Icon. */
export type ButtonProps = ComponentPropsWithRef<'button'> &
  SizeProps &
  SlotProps & {
    variant?: ButtonVariant;
    /** Stretch to the full width of the container. */
    fullWidth?: boolean;
    /** Show a spinner and block clicks, keeping the button's width. */
    loading?: boolean;
  };

/**
 * Action button with variants, sizes, loading state and optional icons.
 * Defaults to `type="button"` so it never submits a form by accident.
 */
export function Button({
  variant = ButtonVariant.Primary,
  size = Size.Md,
  fullWidth = false,
  loading = false,
  leading,
  trailing,
  type = 'button',
  disabled,
  className,
  children,
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={combine(
        styles.button,
        styles[variant],
        styles[size],
        fullWidth && styles.fullWidth,
        loading && styles.loading,
        className,
      )}
      {...rest}
    >
      <span className={styles.content}>
        {leading}
        {children}
        {trailing}
      </span>
      {loading && <span className={styles.spinner} aria-hidden />}
    </button>
  );
}
