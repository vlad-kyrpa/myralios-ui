import type { ComponentType, SVGProps } from 'react';

/**
 * An icon as plain data: what goes on the root `<svg>` and the markup inside it.
 * This is what `scripts/build-icons.js` generates from an SVG file.
 */
export type IconDefinition = {
  viewBox: string;
  /** Presentation attributes for the root `<svg>` (fill, stroke, strokeWidth…). */
  attrs?: SVGProps<SVGSVGElement>;
  /** Inner SVG markup. Trusted, build-time content only: it is injected as HTML. */
  body: string;
};

/**
 * How one icon is drawn: generated data, or any component that renders an `<svg>`
 * and accepts SVG props (e.g. an icon from an npm icon package).
 */
export type IconSource = IconDefinition | ComponentType<SVGProps<SVGSVGElement>>;
