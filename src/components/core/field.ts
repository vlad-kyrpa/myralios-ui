import { createContext, useContext } from 'react';

/** Values a `Field` passes down to the form control inside it. */
export type FieldContextValue = {
  id: string;
  labelId: string;
  describedBy?: string;
  invalid: boolean;
  required: boolean;
  disabled: boolean;
};

export const FieldContext = createContext<FieldContextValue | null>(null);

type FieldControlOptions = {
  id?: string;
  invalid?: boolean;
  required?: boolean;
  disabled?: boolean;
  describedBy?: string;
};

/**
 * Merges the surrounding `Field` (if any) into a control's own props:
 * id, label id, aria-describedby, invalid, required and disabled. Own props win.
 */
export function useFieldControl({
  id,
  invalid,
  required,
  disabled,
  describedBy,
}: FieldControlOptions) {
  const field = useContext(FieldContext);
  return {
    id: id ?? field?.id,
    labelId: field?.labelId,
    invalid: invalid ?? field?.invalid ?? false,
    required: required ?? field?.required,
    disabled: disabled ?? field?.disabled,
    describedBy: [field?.describedBy, describedBy].filter(Boolean).join(' ') || undefined,
  };
}
