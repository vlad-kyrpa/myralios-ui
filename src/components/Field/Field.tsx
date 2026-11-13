import { useId, type ReactNode } from 'react';
import {
  combine,
  FieldContext,
  type ClassNameProps,
  type DisabledProps,
  type LabelProps,
  type RequiredProps,
} from '../core';
import styles from './Field.module.css';

export type FieldProps = Required<LabelProps> &
  RequiredProps &
  DisabledProps &
  ClassNameProps & {
    /** Helper text shown under the control. */
    hint?: ReactNode;
    /** Error message; also marks the control as invalid. */
    error?: ReactNode;
    /** Id for the control. Generated when not set. */
    id?: string;
    /** The form control: Input, Textarea, Select, Checkbox, Radio.Group, Switch… */
    children: ReactNode;
  };

/**
 * Wraps a form control with a label, hint and error message.
 * Passes id, aria-describedby, invalid, required and disabled down to the control automatically.
 */
export function Field({
  label,
  hint,
  error,
  required = false,
  disabled = false,
  id,
  className,
  children,
}: FieldProps) {
  const generatedId = useId();
  const controlId = id ?? generatedId;
  const labelId = `${controlId}-label`;
  const hintId = `${controlId}-hint`;
  const errorId = `${controlId}-error`;

  const describedByIds: string[] = [];
  if (hint) describedByIds.push(hintId);
  if (error) describedByIds.push(errorId);

  return (
    <FieldContext
      value={{
        id: controlId,
        labelId,
        describedBy: describedByIds.join(' ') || undefined,
        invalid: Boolean(error),
        required,
        disabled,
      }}
    >
      <div className={combine(styles.field, className)}>
        <label id={labelId} htmlFor={controlId} className={styles.label}>
          {label}
          {required && (
            <span className={styles.required} aria-hidden>
              *
            </span>
          )}
        </label>
        {children}
        {hint && (
          <p id={hintId} className={styles.hint}>
            {hint}
          </p>
        )}
        {error && (
          <p id={errorId} className={styles.error}>
            {error}
          </p>
        )}
      </div>
    </FieldContext>
  );
}
