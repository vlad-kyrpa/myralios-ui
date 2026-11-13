/**
 * Attaches child components to a root component so they are reachable via dot notation.
 *
 * @example
 * export const List = compound(ListRoot, { Item: ListItem });
 * // <List><List.Item>…</List.Item></List>
 */
export function compound<Root extends object, Parts extends Record<string, unknown>>(
  root: Root,
  parts: Parts,
): Root & Parts {
  return Object.assign(root, parts);
}
