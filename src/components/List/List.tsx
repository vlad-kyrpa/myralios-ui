import type { ComponentPropsWithRef, ElementType } from 'react';
import { compound, combine, Space, spaceToken, type GapProps, type SlotProps } from '../core';
import styles from './List.module.css';

export type ListProps = ComponentPropsWithRef<'ul'> &
  GapProps & {
    /** Render an `<ol>` instead of a `<ul>`. */
    ordered?: boolean;
    /** Draw a line between items and give them vertical padding. */
    divided?: boolean;
  };

/** Vertical list of `List.Item`s with an optional divider between them. */
function ListRoot({
  ordered = false,
  divided = false,
  gap = Space.S0,
  className,
  style,
  ...rest
}: ListProps) {
  const Tag = (ordered ? 'ol' : 'ul') as ElementType;
  return (
    <Tag
      role="list"
      className={combine(styles.list, divided && styles.divided, className)}
      style={{ gap: spaceToken[gap], ...style }}
      {...rest}
    />
  );
}

/** `leading` is usually an Icon; `trailing` a Badge or an IconButton. */
export type ListItemProps = ComponentPropsWithRef<'li'> & SlotProps;

/** One row of a List, with optional leading and trailing content. */
function ListItem({ leading, trailing, className, children, ...rest }: ListItemProps) {
  return (
    <li className={combine(styles.item, className)} {...rest}>
      {leading && <span className={styles.slot}>{leading}</span>}
      <div className={styles.content}>{children}</div>
      {trailing && <span className={styles.slot}>{trailing}</span>}
    </li>
  );
}

export const List = compound(ListRoot, { Item: ListItem });
