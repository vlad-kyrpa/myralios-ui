import type { ComponentPropsWithRef, ReactNode } from 'react';
import tone from '../core/tone.module.css';
import { combine, Tone, type IconSlotProps, type ToneProps } from '../core';
import styles from './Alert.module.css';

/** `icon` is shown before the content, usually an Icon. */
export type AlertProps = Omit<ComponentPropsWithRef<'div'>, 'title'> &
  ToneProps &
  IconSlotProps & {
    title?: ReactNode;
    /** Content after the message, e.g. a Button. */
    action?: ReactNode;
    /** Shows a close button that calls this. */
    onDismiss?: () => void;
    /** Accessible name of the close button. Default `"Dismiss"`. */
    dismissLabel?: string;
  };

/**
 * Inline message about the state of the page or an action.
 * `Warning` and `Danger` are announced immediately (`role="alert"`), others politely (`role="status"`).
 */
export function Alert({
  tone: toneValue = Tone.Info,
  title,
  icon,
  action,
  onDismiss,
  dismissLabel = 'Dismiss',
  className,
  children,
  ...rest
}: AlertProps) {
  const urgent = toneValue === Tone.Danger || toneValue === Tone.Warning;

  return (
    <div
      role={urgent ? 'alert' : 'status'}
      className={combine(styles.alert, tone[toneValue], className)}
      {...rest}
    >
      {icon && <span className={styles.icon}>{icon}</span>}
      <div className={styles.body}>
        {title && <p className={styles.title}>{title}</p>}
        {children && <div>{children}</div>}
        {action && <div className={styles.action}>{action}</div>}
      </div>
      {onDismiss && (
        <button
          type="button"
          className={styles.dismiss}
          aria-label={dismissLabel}
          onClick={onDismiss}
        >
          <svg viewBox="0 0 16 16" aria-hidden>
            <path
              d="M4 4l8 8M12 4l-8 8"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </button>
      )}
    </div>
  );
}
