import { execFileSync } from 'child_process';
import path from 'path';
import { PixelRatio } from 'react-native';
import overrides from '../../scripts/generate-theme/overrides';
import makeTheme from '../../src/style/makeTheme';
import type { ThemeVariables } from '../../src/types';
import normalizeValue from './normalizeValue';

type Values = Record<string, string>;

const bootstrap = JSON.parse(
  execFileSync(process.execPath, [path.join(__dirname, 'compileTheme.js')], {
    encoding: 'utf8',
  }),
) as { light: Values; dark: Values };

// Variables with the value of an overridden variable.
const DERIVED = [
  'font-family-base',
  'font-family-code',
  'popover-header-color',
  'breadcrumb-divider-flipped',
  'offcanvas-border-color',
];

// Bootstrap calculates these values with the variables of the light mode. Our
// dark theme uses the ones of the dark mode.
const DARK_DIFFERENCES = [
  'form-range-thumb-focus-box-shadow',
  'navbar-light-icon-color',
  'btn-link-focus-shadow-rgb',
  // Use the overridden btn-close-color and carousel-control-color.
  'btn-close-bg',
  'carousel-control-prev-icon-bg',
  'carousel-control-next-icon-bg',
];

// { spacers: { 1: '4px' } } => { 'spacers/1': '4px' }
const flatten = (values: ThemeVariables, prefix = ''): ThemeVariables =>
  Object.assign(
    {},
    ...Object.entries(values).map(([key, value]) =>
      value && typeof value === 'object'
        ? flatten(value, `${prefix}${key}/`)
        : { [`${prefix}${key}`]: value },
    ),
  );

const isSkipped = (name: string) =>
  overrides.skippedVariables.some(([pattern]) =>
    (pattern as RegExp).test(name.split('/')[0]),
  );

const isOverridden = (name: string, mode: 'light' | 'dark') =>
  DERIVED.includes(name) ||
  name in overrides.variables ||
  (mode === 'dark' && name in overrides.dark);

// Numbers and the quotes of urls are formatted differently.
const normalize = (name: string, value: unknown) => {
  if (value === undefined) {
    return undefined;
  }

  // Colors are not split in their channels.
  if (name.endsWith('-rgb') && /^\d+, \d+, \d+$/.test(String(value))) {
    return normalizeValue(`rgb(${value})`);
  }

  if (name.startsWith('grid-breakpoints/')) {
    return String(parseFloat(String(value)));
  }

  // Sass keeps the parentheses of nested lists.
  return normalizeValue(String(value).replace(/^\((.*)\), /, '$1, '));
};

describe.each(['light', 'dark'] as const)('%s theme', (mode) => {
  let theme: ThemeVariables;

  beforeAll(() => {
    jest.spyOn(PixelRatio, 'getFontScale').mockReturnValue(1);
    theme = flatten(makeTheme(undefined, { mode }) as ThemeVariables);
  });

  it('has the same values as Bootstrap', () => {
    const names = Object.keys(bootstrap[mode]).filter(
      (name) => !isSkipped(name) && !isOverridden(name, mode),
    );
    const differences = Object.fromEntries(
      names
        .map((name) => [
          name,
          {
            bootstrap: normalize(name, bootstrap[mode][name]),
            theme: normalize(name, theme[name]),
          },
        ])
        .filter(([, value]) => {
          const values = value as { bootstrap: string; theme: string };
          return values.bootstrap !== values.theme;
        }),
    );

    expect(names.length).toBeGreaterThan(1000);

    if (mode === 'dark') {
      expect(Object.keys(differences)).toEqual(
        expect.arrayContaining(DARK_DIFFERENCES),
      );
      DARK_DIFFERENCES.forEach((name) => delete differences[name]);
    }

    expect(differences).toEqual({});
  });
});

describe('dark theme', () => {
  it('derives variables from custom variables', () => {
    const theme = makeTheme(
      { primary: '#ff0000', 'body-bg-dark': '#111111' },
      { mode: 'dark' },
    ) as ThemeVariables;

    expect(theme.primary).toBe('#ff0000');
    expect(theme['body-bg']).toBe('#111111');
    expect(theme['card-bg']).toBe('#111111');
    expect(theme['primary-bg-subtle']).toBe('#330000');
  });
});
