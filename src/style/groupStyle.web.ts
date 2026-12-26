// Web: Interaction states are css pseudo classes of the interactive element,
// so the values of its text styles are passed to its text elements by custom
// properties (see getGroupStyles in createCssStyle.web.ts).
import { getGroupStyles as splitGroupStyles } from './createCssStyle.web';
import { compileRegisteredStyles } from './cascadeStyle.web';

export function getGroupStyles(style: unknown) {
  return splitGroupStyles(style, compileRegisteredStyles);
}
