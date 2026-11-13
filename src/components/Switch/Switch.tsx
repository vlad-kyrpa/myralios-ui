import { useId, type ComponentPropsWithRef } from 'react';
import choice from '../core/choice.module.css';
import { combine, useFieldControl, type ChoiceLabelProps } from '../core';
import styles from './Switch.module.css';

export type SwitchProps = Omit<ComponentPropsWithRef<'input'>, 'type' | 'size'> & ChoiceLabelProps;

/**
 * On/off toggle for settings that apply immediately. Uses a native checkbox with `role="switch"`.
 * Picks up id and disabled from a surrounding Field.
 */
export function Switch({
  label,
  description,
  className,
  id,
  disabled,
  'aria-describedby': describedBy,
  ...rest
}: SwitchProps) {
  const descriptionId = useId();
  const field = useFieldControl({
    id,
    disabled,
    describedBy: [describedBy, description && descriptionId].filter(Boolean).join(' ') || undefined,
  });

  return (
    <label className={combine(choice.root, className)}>
      <input
        type="checkbox"
        role="switch"
        id={field.id}
        disabled={field.disabled}
        aria-describedby={field.describedBy}
        className={styles.switch}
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
