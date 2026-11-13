import { createContext, useContext, useId, useState, type ComponentPropsWithRef } from 'react';
import choice from '../core/choice.module.css';
import {
  Axis,
  compound,
  combine,
  Space,
  spaceToken,
  useFieldControl,
  type ChoiceLabelProps,
  type DisabledProps,
  type GapProps,
  type InvalidProps,
  type OrientationProps,
} from '../core';
import styles from './Radio.module.css';

type RadioGroupContextValue = {
  name: string;
  value: string | undefined;
  disabled: boolean;
  invalid: boolean;
  select: (value: string) => void;
};

const RadioGroupContext = createContext<RadioGroupContextValue | null>(null);

/** `orientation`: items in a column (`Vertical`, default) or a row. */
export type RadioGroupProps = Omit<ComponentPropsWithRef<'div'>, 'onChange' | 'defaultValue'> &
  GapProps &
  OrientationProps &
  DisabledProps &
  InvalidProps & {
    /** Shared `name` of the radios. Generated when not set. */
    name?: string;
    /** Selected value (controlled). */
    value?: string;
    /** Initially selected value (uncontrolled). */
    defaultValue?: string;
    onValueChange?: (value: string) => void;
  };

/**
 * Group of radio buttons where exactly one can be selected. Put `Radio.Item`s inside.
 * Works controlled (`value` + `onValueChange`) or uncontrolled (`defaultValue`).
 * Labelled automatically when placed inside a Field.
 */
function RadioGroup({
  name,
  value,
  defaultValue,
  onValueChange,
  orientation = Axis.Vertical,
  gap = Space.S2,
  disabled,
  invalid,
  id,
  style,
  'aria-describedby': describedBy,
  ...rest
}: RadioGroupProps) {
  const field = useFieldControl({ id, invalid, disabled, describedBy });
  const generatedName = useId();
  const [internalValue, setInternalValue] = useState(defaultValue);
  const selected = value !== undefined ? value : internalValue;

  const select = (next: string) => {
    if (value === undefined) setInternalValue(next);
    onValueChange?.(next);
  };

  return (
    <RadioGroupContext
      value={{
        name: name ?? generatedName,
        value: selected,
        disabled: field.disabled ?? false,
        invalid: field.invalid,
        select,
      }}
    >
      <div
        role="radiogroup"
        id={field.id}
        aria-labelledby={field.labelId}
        aria-describedby={field.describedBy}
        aria-invalid={field.invalid || undefined}
        style={{
          display: 'flex',
          flexDirection: orientation === Axis.Vertical ? 'column' : 'row',
          flexWrap: 'wrap',
          gap: spaceToken[gap],
          ...style,
        }}
        {...rest}
      />
    </RadioGroupContext>
  );
}

export type RadioItemProps = Omit<
  ComponentPropsWithRef<'input'>,
  'type' | 'size' | 'name' | 'value' | 'checked' | 'defaultChecked'
> &
  ChoiceLabelProps & {
    value: string;
  };

/** One option of a `Radio.Group`. Must be rendered inside a group. */
function RadioItem({
  value,
  label,
  description,
  disabled,
  className,
  onChange,
  ...rest
}: RadioItemProps) {
  const group = useContext(RadioGroupContext);
  const descriptionId = useId();
  if (!group) throw new Error('Radio.Item must be used inside Radio.Group');

  return (
    <label className={combine(choice.root, className)}>
      <input
        type="radio"
        name={group.name}
        value={value}
        checked={group.value === value}
        disabled={disabled ?? group.disabled}
        aria-describedby={description ? descriptionId : undefined}
        className={combine(styles.radio, group.invalid && styles.invalid)}
        onChange={(event) => {
          group.select(value);
          onChange?.(event);
        }}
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

/** Radio buttons. `Radio` is an alias of `Radio.Group`; options are `Radio.Item`. */
export const Radio = compound(RadioGroup, {
  Group: RadioGroup,
  Item: RadioItem,
});
