import { createContext, useContext, useMemo, type ReactNode, type SVGProps } from 'react';
import {
  icons,
  type IconDefinition,
  type IconName,
  type IconRegistry,
  type IconSource,
} from '../../icons';

export { IconName } from '../../icons';
export type { IconDefinition, IconRegistry, IconSource } from '../../icons';

const IconContext = createContext<IconRegistry>(icons);

export type IconProviderProps = {
  /** Icons to use inside this provider. Only the names you pass change; the rest come from outside. */
  icons: Partial<IconRegistry>;
  children?: ReactNode;
};

/**
 * Swaps icons for everything inside it, including the icons components draw themselves
 * (Select chevron, Alert close). Pass a whole registry or just a few overrides; nests.
 */
export function IconProvider({ icons: overrides, children }: IconProviderProps) {
  const outer = useContext(IconContext);
  const value = useMemo(() => ({ ...outer, ...overrides }), [outer, overrides]);
  return <IconContext value={value}>{children}</IconContext>;
}

/** The registry in effect at this point of the tree. */
export function useIcons(): IconRegistry {
  return useContext(IconContext);
}

export type IconSvgProps = Omit<
  SVGProps<SVGSVGElement>,
  'name' | 'children' | 'dangerouslySetInnerHTML'
> & {
  name: IconName;
};

function isDefinition(source: IconSource): source is IconDefinition {
  return typeof source === 'object' && 'body' in source;
}

/**
 * Draws one icon from the active registry as a bare, decorative `<svg>`; size it with CSS.
 * Components use this internally. In app code prefer `<Icon name>`, which also sizes, colors and labels it.
 */
export function IconSvg({ name, ...rest }: IconSvgProps) {
  const source = useIcons()[name];
  if (!source) return null;

  if (!isDefinition(source)) {
    const Component = source;
    return <Component aria-hidden focusable={false} {...rest} />;
  }

  return (
    <svg
      viewBox={source.viewBox}
      {...source.attrs}
      aria-hidden
      focusable={false}
      {...rest}
      dangerouslySetInnerHTML={{ __html: source.body }}
    />
  );
}
