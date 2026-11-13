import type { ComponentPropsWithRef, CSSProperties, ElementType, ReactNode } from 'react';
import type {
  Align,
  Axis,
  FontWeight,
  Justify,
  Size,
  Space,
  TextAlign,
  TextSize,
  TextTone,
  Tone,
} from './enums';

/**
 * Shared prop types. Components compose their props from these with `&`,
 * so the same option always has the same name and type everywhere.
 * Make an optional prop mandatory with `Required<…>`, e.g. `Required<LabelProps>`.
 */

/* ---------- Basics ---------- */

/** For components that don't spread native element props but still accept a class. */
export type ClassNameProps = {
  className?: string;
};

/** Visible label text, e.g. next to a checkbox or above a field. */
export type LabelProps = {
  label?: ReactNode;
};

/**
 * Accessible name read by screen readers when there is no visible text
 * (icon-only buttons, spinners, meaningful icons).
 */
export type AccessibleLabelProps = {
  label?: string;
};

/** Secondary text under a label. */
export type DescriptionProps = {
  description?: ReactNode;
};

/** Content placed before (`leading`) and after (`trailing`) the main content, e.g. icons. */
export type SlotProps = {
  leading?: ReactNode;
  trailing?: ReactNode;
};

/** A single icon slot, usually an `<Icon>`. */
export type IconSlotProps = {
  icon?: ReactNode;
};

/** Direction of a one-dimensional element. */
export type OrientationProps = {
  orientation?: Axis;
};

/* ---------- Form state ---------- */

export type InvalidProps = {
  invalid?: boolean;
};

export type DisabledProps = {
  disabled?: boolean;
};

export type RequiredProps = {
  required?: boolean;
};

/* ---------- Layout ---------- */

/** Padding on all sides (`p`), per axis (`px`, `py`) or per side (`pt`, `pr`, `pb`, `pl`). */
export type PaddingProps = {
  p?: Space;
  px?: Space;
  py?: Space;
  pt?: Space;
  pr?: Space;
  pb?: Space;
  pl?: Space;
};

/** Margin on all sides (`m`), per axis (`mx`, `my`) or per side (`mt`, `mr`, `mb`, `ml`). */
export type MarginProps = {
  m?: Space;
  mx?: Space;
  my?: Space;
  mt?: Space;
  mr?: Space;
  mb?: Space;
  ml?: Space;
};

export type SpacingProps = PaddingProps & MarginProps;

/** Space between children. */
export type GapProps = {
  gap?: Space;
};

/** Flex alignment of children. */
export type FlexAlignProps = {
  align?: Align;
  justify?: Justify;
};

export type SizeProps = {
  size?: Size;
};

export type ToneProps = {
  tone?: Tone;
};

/** Typography options shared by Text, Heading and Link. */
export type TextStyleProps = {
  size?: TextSize;
  weight?: FontWeight;
  tone?: TextTone;
  align?: TextAlign;
};

/** Options shared by text-like form controls (Input, Textarea, Select). */
export type FormControlProps = SizeProps & InvalidProps;

/** Label + description of a choice control (Checkbox, Switch, Radio.Item). */
export type ChoiceLabelProps = LabelProps & DescriptionProps;

/**
 * Props for a component that can render as another element or component via `as`.
 * Own props (`P`) win over the element's native props.
 *
 * @example <Box as="section" p={4} />, <Link as={RouterLink} to="/" />
 */
export type PolymorphicProps<E extends ElementType, P extends object> = P & {
  as?: E;
} & Omit<ComponentPropsWithRef<E>, keyof P | 'as'>;

/** Loosely typed view of polymorphic props, used inside component implementations. */
export type PolymorphicInternalProps<P extends object> = P & {
  as?: ElementType;
  className?: string;
  style?: CSSProperties;
};
