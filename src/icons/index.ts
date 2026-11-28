/*
 * The icon registry. Swap the whole set by replacing `svg/` and running `npm run icons`,
 * or override icons at runtime with `IconProvider` (see core/icons.tsx).
 */
export { IconName, icons } from './registry';
export type { IconRegistry } from './registry';
export type { IconDefinition, IconSource } from './types';
