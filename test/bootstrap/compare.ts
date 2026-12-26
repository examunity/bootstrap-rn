import normalizeValue from './normalizeValue';
import type {
  Case,
  Difference,
  Measurement,
  Mode,
  State,
  Styles,
} from './types';

// Properties of the layout. They depend on the fonts of the system.
export const LAYOUT_PROPERTIES = ['width', 'height', 'x', 'y'];

// Browsers snap to device pixels and measure texts with subpixels.
const LAYOUT_TOLERANCE = 0.5;
const STYLE_TOLERANCE = 0.02;
const ALPHA_TOLERANCE = 0.002;

const DEFAULTS: Styles = {
  'background-color': 'rgba(0,0,0,0)',
  'box-shadow': 'none',
  opacity: '1',
  'font-style': 'normal',
  'text-align': 'left',
  'text-decoration-line': 'none',
  'text-transform': 'none',
};

const getDefault = (property: string) =>
  DEFAULTS[property] ??
  (/^(margin|padding|border-.*-(width|radius))/.test(property)
    ? '0'
    : undefined);

const decodeImage = (value: string) =>
  decodeURIComponent(value.replace(/%(?![0-9a-f]{2})/gi, '%25'))
    .replace(/\\"/g, "'")
    .replace(/"/g, "'")
    .replace(/, /g, ',');

const normalize = (property: string, value: string) =>
  property === 'background-image'
    ? decodeImage(value)
    : // Chromium returns flow-start for flex-start.
      normalizeValue(value).replace(/^flow-(start|end)$/, 'flex-$1');

// Removes default values and the layout, so that the saved styles are readable
// and the same on all systems.
export const toFixture = (measurement: Measurement): Measurement =>
  Object.fromEntries(
    Object.entries(measurement).map(([part, styles]) => [
      part,
      Object.fromEntries(
        Object.entries(styles)
          .filter(([property]) => !LAYOUT_PROPERTIES.includes(property))
          .map(([property, value]) => [property, normalize(property, value)])
          .filter(([property, value]) => value !== getDefault(property)),
      ),
    ]),
  );

// Browsers store the alpha channel of colors with 8 bits.
const isEqualColor = (value1: string, value2: string) => {
  const [color1, color2] = [value1, value2].map((value) =>
    /^rgba\((.*),([\d.]+)\)$/.exec(value),
  );

  return (
    !!color1 &&
    !!color2 &&
    color1[1] === color2[1] &&
    Math.abs(Number(color1[2]) - Number(color2[2])) <= ALPHA_TOLERANCE
  );
};

const isEqual = (property: string, value1?: string, value2?: string) => {
  if (value1 === value2) {
    return true;
  }

  if (value1 === undefined || value2 === undefined) {
    return false;
  }

  const [parts1, parts2] = [value1.split(' '), value2.split(' ')];
  const tolerance = LAYOUT_PROPERTIES.includes(property)
    ? LAYOUT_TOLERANCE
    : STYLE_TOLERANCE;

  // Browsers draw borders with whole pixels, e.g. 3px instead of 3.2px.
  if (/^border-.*-width$/.test(property)) {
    return Math.floor(parseFloat(value1)) === Math.floor(parseFloat(value2));
  }

  return (
    parts1.length === parts2.length &&
    parts1.every((part, i) => {
      if (part === parts2[i] || isEqualColor(part, parts2[i])) {
        return true;
      }

      const isLength = /^-?[\d.]+(px|%)?$/;

      return (
        isLength.test(part) &&
        isLength.test(parts2[i]) &&
        Math.abs(parseFloat(part) - parseFloat(parts2[i])) <= tolerance
      );
    })
  );
};

type Result = {
  case: string;
  part: string;
  state: State;
  property: string;
  message: string;
};

const get = (styles: Styles, property: string) =>
  styles[property] === undefined
    ? getDefault(property)
    : normalize(property, styles[property]);

const compareStyles = (expected: Styles, actual: Styles) => {
  const properties = new Set([
    ...Object.keys(expected),
    ...Object.keys(actual),
  ]);

  return (
    [...properties]
      // The layout of pseudo-elements and transformed elements is incomplete.
      .filter(
        (property) =>
          !LAYOUT_PROPERTIES.includes(property) ||
          (expected[property] !== undefined && actual[property] !== undefined),
      )
      .filter(
        (property) =>
          !isEqual(property, get(expected, property), get(actual, property)),
      )
      .map((property) => ({
        property,
        message: `expected ${get(expected, property)}, got ${get(actual, property)}`,
      }))
  );
};

type CompareOptions = {
  item: Case;
  label: string;
  state: State;
  expected: Measurement;
  actual: Measurement;
  // Properties to ignore.
  ignore?: (property: string, part: string) => boolean;
};

// Compares the styles of Bootstrap (expected) and bootstrap-rn (actual).
export const compare = ({
  item,
  label,
  state,
  expected,
  actual,
  ignore = () => false,
}: CompareOptions): Result[] => {
  // Elements that are the start of a path in "parts" may exist only in
  // bootstrap-rn.
  const anchors = Object.values(item.parts ?? {}).map(
    (path) => path.split('/')[0],
  );
  const parts = new Set([
    ...Object.keys(expected),
    ...Object.keys(actual).filter((part) => !anchors.includes(part)),
  ]);

  return [...parts].flatMap((part) => {
    if (!expected[part] || !actual[part]) {
      const missingIn = expected[part] ? 'bootstrap-rn' : 'Bootstrap';

      return [
        {
          case: item.name,
          part,
          state,
          property: 'element',
          message: `${label} › ${part}: not found in ${missingIn}`,
        },
      ];
    }

    return compareStyles(expected[part], actual[part])
      .filter(({ property }) => !ignore(property, part))
      .map(({ property, message }) => ({
        case: item.name,
        part,
        state,
        property,
        message: `${label} › ${part} › ${property}: ${message}`,
      }));
  });
};

// Removes accepted differences. Returns the messages of all others and of the
// accepted differences that did not occur.
export const checkDifferences = (
  results: Result[],
  differences: Difference[],
  mode: Mode,
  // Accepted differences that don't have to occur.
  optional: Difference[] = [],
): string[] => {
  const used = new Set<Difference>(optional);
  const accepted = [...differences, ...optional].filter(
    (entry) => !entry.mode || entry.mode === mode,
  );

  const unexpected = results.filter((result) => {
    const matches = accepted.filter(
      (entry) =>
        [entry.property].flat().includes(result.property) &&
        (!entry.cases || entry.cases.test(result.case)) &&
        (!entry.part || entry.part.test(result.part)) &&
        (!entry.states || entry.states.includes(result.state)),
    );

    matches.forEach((entry) => used.add(entry));

    return matches.length === 0;
  });

  return [
    ...unexpected.map(({ message }) => message),
    ...accepted
      .filter((entry) => !used.has(entry))
      .map((entry) => `Unused difference: ${JSON.stringify(entry)}`),
  ];
};

export const getLabel = (
  name: string,
  viewport: string | undefined,
  state: State,
) =>
  `${name}${viewport ? `@${viewport}` : ''}${state === 'default' ? '' : `:${state}`}`;
