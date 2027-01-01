import { Easing } from 'react-native';
import type { EasingFunction } from 'react-native';

export type ParsedTransition = {
  // Time in milliseconds.
  duration: number;
  delay: number;
  easing: EasingFunction;
  // The easing as css value.
  timingFunction: string;
};

// Easing.ease of React Native is "ease-in" in css.
const EASINGS: Record<string, EasingFunction> = {
  linear: Easing.linear,
  ease: Easing.bezier(0.25, 0.1, 0.25, 1),
  'ease-in': Easing.bezier(0.42, 0, 1, 1),
  'ease-out': Easing.bezier(0, 0, 0.58, 1),
  'ease-in-out': Easing.bezier(0.42, 0, 0.58, 1),
};

const NONE: ParsedTransition = {
  duration: 0,
  delay: 0,
  easing: EASINGS.ease,
  timingFunction: 'ease',
};

const TIME = /^([+-]?[\d.]+)(ms|s)$/;
const BEZIER = /^cubic-bezier\((.*)\)$/;

// Commas and spaces inside of parentheses are part of a value.
const COMMA = /\s*,\s*(?![^(]*\))/;
const SPACE = /\s+(?![^(]*\))/;

const parseSingle = (value: string) => {
  const result = { ...NONE, property: 'all' };
  const times: number[] = [];

  value.split(SPACE).forEach((part) => {
    const time = part.match(TIME);
    const bezier = part.match(BEZIER);

    if (time) {
      times.push(parseFloat(time[1]) * (time[2] === 's' ? 1000 : 1));
    } else if (bezier) {
      const [x1, y1, x2, y2] = bezier[1].split(',').map(Number);
      result.easing = Easing.bezier(x1, y1, x2, y2);
      result.timingFunction = part;
    } else if (EASINGS[part]) {
      result.easing = EASINGS[part];
      result.timingFunction = part;
    } else {
      result.property = part;
    }
  });

  [result.duration = 0, result.delay = 0] = times;

  return result;
};

// Returns the transition of a property, e.g. of "opacity" for
// "opacity 0.15s linear, transform 0.3s ease-out". The duration is zero if the
// property has no transition.
export default function parseTransition(
  value: unknown,
  property: string,
): ParsedTransition {
  if (typeof value !== 'string') {
    return NONE;
  }

  // Like in css, the last matching transition is used.
  const match = value
    .trim()
    .split(COMMA)
    .map(parseSingle)
    .filter((item) => item.property === property || item.property === 'all')
    .pop();

  if (!match) {
    return NONE;
  }

  const { duration, delay, easing, timingFunction } = match;

  return { duration, delay, easing, timingFunction };
}
