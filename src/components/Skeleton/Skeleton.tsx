import { combine, type ClassNameProps } from '../core';
import styles from './Skeleton.module.css';

/** Shape of a Skeleton placeholder. */
export enum SkeletonShape {
  Rect = 'rect',
  Text = 'text',
  Circle = 'circle',
}

export type SkeletonProps = ClassNameProps & {
  shape?: SkeletonShape;
  /** Any CSS length. Default `100%` (for `Circle`: same as height). */
  width?: string;
  /** Any CSS length. Default `1em` for `Text`, `4rem` for `Rect`, `2.5rem` for `Circle`. */
  height?: string;
  /** For `Text`: number of lines; the last one is shorter. Default `1`. */
  lines?: number;
};

const defaultHeight: Record<SkeletonShape, string> = {
  [SkeletonShape.Rect]: '4rem',
  [SkeletonShape.Text]: '1em',
  [SkeletonShape.Circle]: '2.5rem',
};

/** Placeholder block shown while content loads. Hidden from screen readers. */
export function Skeleton({
  shape = SkeletonShape.Rect,
  width,
  height = defaultHeight[shape],
  lines = 1,
  className,
}: SkeletonProps) {
  const blockWidth = width ?? (shape === SkeletonShape.Circle ? height : '100%');
  const block = (key: number, w: string) => (
    <span
      key={key}
      className={combine(styles.skeleton, styles[shape])}
      style={{ width: w, height }}
    />
  );

  if (shape === SkeletonShape.Text && lines > 1) {
    return (
      <span aria-hidden className={combine(styles.lines, className)} style={{ width: blockWidth }}>
        {Array.from({ length: lines }, (_, i) => block(i, i === lines - 1 ? '60%' : '100%'))}
      </span>
    );
  }

  return (
    <span
      aria-hidden
      className={combine(styles.skeleton, styles[shape], className)}
      style={{ width: blockWidth, height }}
    />
  );
}
