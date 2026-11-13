import a11y from '../core/a11y.module.css';
import {
  combine,
  Size,
  type AccessibleLabelProps,
  type ClassNameProps,
  type SizeProps,
} from '../core';
import styles from './Spinner.module.css';

/** `label` is announced to screen readers; default `"Loading"`. */
export type SpinnerProps = SizeProps & AccessibleLabelProps & ClassNameProps;

/** Loading indicator. Uses the current text color. */
export function Spinner({ size = Size.Md, label = 'Loading', className }: SpinnerProps) {
  return (
    <span role="status" className={combine(styles.spinner, styles[size], className)}>
      <span className={a11y.visuallyHidden}>{label}</span>
    </span>
  );
}
