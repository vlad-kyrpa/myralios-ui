import type { ComponentPropsWithRef } from 'react';
import control from '../core/control.module.css';
import { combine, Size, useFieldControl, type FormControlProps } from '../core';
import styles from './Select.module.css';

export type SelectProps = Omit<ComponentPropsWithRef<'select'>, 'size'> &
  FormControlProps & {
    /** Text shown until an option is picked (uncontrolled selects only, or with `value=""`). */
    placeholder?: string;
  };

/**
 * Styled native `<select>`; pass `<option>` elements as children.
 * Picks up id, invalid, required and disabled from a surrounding Field.
 * `className` goes on the outer wrapper; `ref` goes on the `<select>`.
 */
export function Select({
  size = Size.Md,
  invalid,
  placeholder,
  className,
  id,
  required,
  disabled,
  value,
  defaultValue,
  children,
  'aria-describedby': describedBy,
  ...rest
}: SelectProps) {
  const field = useFieldControl({ id, invalid, required, disabled, describedBy });
  const showPlaceholderByDefault =
    placeholder !== undefined && value === undefined && defaultValue === undefined;

  return (
    <span
      className={combine(
        control.control,
        control[size],
        styles.wrapper,
        field.invalid && control.invalid,
        field.disabled && control.disabled,
        className,
      )}
    >
      <select
        id={field.id}
        value={value}
        defaultValue={showPlaceholderByDefault ? '' : defaultValue}
        required={field.required}
        disabled={field.disabled}
        aria-invalid={field.invalid || undefined}
        aria-describedby={field.describedBy}
        className={combine(control.input, styles.select)}
        {...rest}
      >
        {placeholder !== undefined && (
          <option value="" disabled hidden>
            {placeholder}
          </option>
        )}
        {children}
      </select>
      <svg className={styles.chevron} viewBox="0 0 16 16" aria-hidden>
        <path
          d="M4 6l4 4 4-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}
