import { useCallback, useLayoutEffect, useMemo, useRef, type ComponentPropsWithRef } from 'react';
import control from '../core/control.module.css';
import { combine, mergeRefs, Size, useFieldControl, type FormControlProps } from '../core';
import styles from './Textarea.module.css';

export type TextareaProps = ComponentPropsWithRef<'textarea'> &
  FormControlProps & {
    /** Grow and shrink with the content instead of scrolling. */
    autoResize?: boolean;
  };

/**
 * Multi-line text input with sizes, invalid state and optional auto-resize.
 * Picks up id, invalid, required and disabled from a surrounding Field.
 */
export function Textarea({
  size = Size.Md,
  invalid,
  autoResize = false,
  rows = 3,
  className,
  id,
  required,
  disabled,
  value,
  onInput,
  ref,
  'aria-describedby': describedBy,
  ...rest
}: TextareaProps) {
  const field = useFieldControl({ id, invalid, required, disabled, describedBy });
  const innerRef = useRef<HTMLTextAreaElement>(null);
  const combinedRef = useMemo(() => mergeRefs(innerRef, ref), [ref]);

  const resize = useCallback(() => {
    const el = innerRef.current;
    if (!el || !autoResize) return;
    el.style.height = 'auto';
    el.style.height = `${el.scrollHeight + el.offsetHeight - el.clientHeight}px`;
  }, [autoResize]);

  // Re-measure when a controlled value changes from outside (e.g. cleared after submit).
  useLayoutEffect(resize, [resize, value]);

  return (
    <textarea
      ref={combinedRef}
      id={field.id}
      rows={rows}
      value={value}
      required={field.required}
      disabled={field.disabled}
      aria-invalid={field.invalid || undefined}
      aria-describedby={field.describedBy}
      onInput={(event) => {
        resize();
        onInput?.(event);
      }}
      className={combine(
        control.control,
        control[size],
        styles.textarea,
        autoResize && styles.autoResize,
        field.invalid && control.invalid,
        field.disabled && control.disabled,
        className,
      )}
      {...rest}
    />
  );
}
