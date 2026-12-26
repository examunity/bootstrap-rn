// Native: Interaction states are passed to the styles of descendants (e.g.
// text styles) by resolving them with the state of the interactive element
// already (see groupStyle.web.ts).
export function getGroupStyles<T>(style: T): [null, T] {
  return [null, style];
}
