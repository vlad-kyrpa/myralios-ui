import type { ComponentPropsWithRef } from 'react';
import control from '../core/control.module.css';
import { combine, Size, useFieldControl, type FormControlProps, type SlotProps } from '../core';

/** `leading` / `trailing` sit inside the field, e.g. a search Icon or a unit like "USD". */
export type InputProps = Omit<ComponentPropsWithRef<'input'>, 'size'> &
  FormControlProps &
  SlotProps;

/**
 * Single-line text input with sizes, invalid state and optional leading / trailing content.
 * Picks up id, invalid, required and disabled from a surrounding Field.
 * `className` goes on the outer wrapper; `ref` goes on the `<input>`.
 */
export function Input({
  size = Size.Md,
  invalid,
  leading,
  trailing,
  className,
  id,
  required,
  disabled,
  'aria-describedby': describedBy,
  ...rest
}: InputProps) {
  const field = useFieldControl({ id, invalid, required, disabled, describedBy });

  return (
    <span
      className={combine(
        control.control,
        control[size],
        field.invalid && control.invalid,
        field.disabled && control.disabled,
        className,
      )}
    >
      {leading && <span className={control.slot}>{leading}</span>}
      <input
        id={field.id}
        required={field.required}
        disabled={field.disabled}
        aria-invalid={field.invalid || undefined}
        aria-describedby={field.describedBy}
        className={control.input}
        {...rest}
      />
      {trailing && <span className={control.slot}>{trailing}</span>}
    </span>
  );
}
