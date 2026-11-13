import { combine, type AccessibleLabelProps, type IconSlotProps } from '../core';
import { Button, type ButtonProps } from './Button';
import styles from './Button.module.css';

/** `label` is required (there is no visible text) and is also shown as a tooltip. */
export type IconButtonProps = Omit<
  ButtonProps,
  'children' | 'leading' | 'trailing' | 'fullWidth' | 'aria-label'
> &
  Required<IconSlotProps> &
  Required<AccessibleLabelProps>;

/** Square, icon-only button. Shares variants and sizes with Button. */
export function IconButton({ icon, label, className, title, ...rest }: IconButtonProps) {
  return (
    <Button
      aria-label={label}
      title={title ?? label}
      className={combine(styles.iconOnly, className)}
      {...rest}
    >
      {icon}
    </Button>
  );
}
