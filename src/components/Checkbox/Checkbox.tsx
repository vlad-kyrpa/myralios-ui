import { useId, type ComponentPropsWithRef } from 'react';
import choice from '../core/choice.module.css';
import { combine, useFieldControl, type ChoiceLabelProps, type InvalidProps } from '../core';
import styles from './Checkbox.module.css';

export type CheckboxProps = Omit<ComponentPropsWithRef<'input'>, 'type' | 'size'> &
  ChoiceLabelProps &
  InvalidProps;

/**
 * Checkbox with an optional label and description.
 * Picks up id, invalid, required and disabled from a surrounding Field.
 */
export function Checkbox({
  label,
  description,
  invalid,
  className,
  id,
  required,
  disabled,
  'aria-describedby': describedBy,
  ...rest
}: CheckboxProps) {
  const descriptionId = useId();
  const field = useFieldControl({
    id,
    invalid,
    required,
    disabled,
    describedBy: [describedBy, description && descriptionId].filter(Boolean).join(' ') || undefined,
  });

  return (
    <label className={combine(choice.root, className)}>
      <input
        type="checkbox"
        id={field.id}
        required={field.required}
        disabled={field.disabled}
        aria-invalid={field.invalid || undefined}
        aria-describedby={field.describedBy}
        className={combine(styles.checkbox, field.invalid && styles.invalid)}
        {...rest}
      />
      {(label || description) && (
        <span className={choice.text}>
          {label}
          {description && (
            <span id={descriptionId} className={choice.description}>
              {description}
            </span>
          )}
        </span>
      )}
    </label>
  );
}
