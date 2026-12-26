import { each } from '../utils';
import type { ThemeVariables, StyleValue } from '../types';

// Sass equivalent: { 1: '0.25rem' } => { n1: '-0.25rem' }
export default function negativify(
  map: Record<string, (t: ThemeVariables) => StyleValue>,
) {
  return each(map, (key, value) => {
    // Object keys are strings.
    if (String(key) === '0') {
      return {};
    }

    return {
      [`n${key}`]: (t: ThemeVariables) => `-${value(t)}`,
    };
  });
}
