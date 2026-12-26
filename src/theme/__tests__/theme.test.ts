import { PixelRatio } from 'react-native';
import { infix, next } from '../breakpoints';
import {
  add,
  colorContrast,
  divide,
  escapeSvg,
  fadeIn,
  fn,
  shadeColor,
  shiftColor,
  subtract,
  tintColor,
} from '../functions';
import { NEGATIVE_SPACERS, UTILITIES_BG_COLORS } from '../maps';
import * as proxies from '../proxies';
import makeTheme from '../../style/makeTheme';
import type { ThemeVariables } from '../../types';

let theme: ThemeVariables;

beforeEach(() => {
  jest.spyOn(PixelRatio, 'getFontScale').mockReturnValue(1);
  theme = makeTheme();
});

describe('theme functions', () => {
  it('resolves function arguments with the theme', () => {
    const handle = jest.fn(() => 'result');

    expect(fn(handle)('a', (t) => t.primary)(theme)).toBe('result');
    expect(handle).toHaveBeenCalledWith(['a', '#0d6efd'], theme);
  });

  it('tints and shades colors like Bootstrap', () => {
    expect(tintColor('#0d6efd', 0.8)(theme)).toBe('#cfe2ff');
    expect(shadeColor('#0d6efd', 0.2)(theme)).toBe('#0a58ca');
  });

  it('tints and shades with white and black regardless of the theme', () => {
    const custom = { ...theme, white: '#eee', black: '#111' };

    expect(tintColor('#0d6efd', 0.8)(custom)).toBe('#cfe2ff');
    expect(shadeColor('#0d6efd', 0.2)(custom)).toBe('#0a58ca');
  });

  it('shifts colors by the sign of the weight', () => {
    expect(shiftColor('#0d6efd', 0.2)(theme)).toBe('#0a58ca');
    expect(shiftColor('#0d6efd', '20%')(theme)).toBe('#0a58ca');
    expect(shiftColor('#0d6efd', -0.8)(theme)).toBe('#cfe2ff');
  });

  it('fades in colors', () => {
    expect(fadeIn('rgba(0, 0, 0, 0.2)', 0.05)(theme)).toBe('rgba(0,0,0,0.25)');
    expect(fadeIn('rgba(255, 0, 0, 0.98)', 0.05)(theme)).toBe('#ff0000');
  });

  it('derives the popover arrow color from the border color', () => {
    const name = 'popover-arrow-outer-color';

    expect(theme[name]).toBe('rgba(0,0,0,0.25)');
    expect(
      makeTheme({ 'popover-border-color': 'rgba(255,0,0,0.5)' }),
    ).toHaveProperty(name, 'rgba(255,0,0,0.55)');
  });

  it.each([
    ['primary', '#fff'],
    ['success', '#fff'],
    ['danger', '#fff'],
    ['dark', '#fff'],
    ['warning', '#000'],
    ['info', '#000'],
    ['light', '#000'],
  ])('returns the contrast color of %s', (name, expected) => {
    expect(colorContrast(theme[name])(theme)).toBe(expected);
  });

  it('warns and returns the best color if no contrast is sufficient', () => {
    const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});

    expect(colorContrast('#777')({ ...theme, 'min-contrast-ratio': 21 })).toBe(
      '#000',
    );
    expect(warn).toHaveBeenCalledTimes(1);
  });

  it('adds, subtracts and divides values', () => {
    expect(add('1rem', '0.5rem')(theme)).toBe('1.5rem');
    expect(add(null, '1px')(theme)).toBe('1px');
    expect(add('1px', null)(theme)).toBe('1px');
    expect(subtract('3px', '1px')(theme)).toBe('2px');
    expect(subtract(null, '1px')(theme)).toBe('-1px');
    expect(subtract(null, '-1px')(theme)).toBe('1px');
    expect(subtract('1px', null)(theme)).toBe('1px');
    expect(subtract(null, null)(theme)).toBeNull();
    expect(divide('3rem', 2)(theme)).toBe('1.5rem');
    expect(divide('0px', 0)(theme)).toBe(0);
    expect(() => divide('1px', 0)(theme)).toThrow('Cannot divide by 0');
  });

  it('escapes svgs', () => {
    expect(escapeSvg('<a b="#(c)"/>')).toBe('%3ca b="%23%28c%29"/%3e');
    expect(escapeSvg('url("<a>")')).toBe('url("%3ca%3e")');
  });
});

describe('breakpoints', () => {
  it('returns the next breakpoint', () => {
    expect(next('xs')).toBe('sm');
    expect(next('xl')).toBe('xxl');
    expect(next('xxl')).toBeFalsy();
    expect(() => next('nope' as 'xs')).toThrow('Breakpoint nope not found.');
  });

  it('returns the infix', () => {
    expect(infix('')).toBe('');
    expect(infix('xs')).toBe('');
    expect(infix('md')).toBe('-md');
  });
});

describe('proxies', () => {
  // The keys of the proxies are maintained separately from the theme.
  it.each([
    ['grays', proxies.GRAYS],
    ['colors', proxies.COLORS],
    ['theme-colors', proxies.THEME_COLORS],
    ['blues', proxies.BLUES],
    ['indigos', proxies.INDIGOS],
    ['purples', proxies.PURPLES],
    ['pinks', proxies.PINKS],
    ['reds', proxies.REDS],
    ['oranges', proxies.ORANGES],
    ['yellows', proxies.YELLOWS],
    ['greens', proxies.GREENS],
    ['teals', proxies.TEALS],
    ['cyans', proxies.CYANS],
    ['spacers', proxies.SPACERS],
    ['position-values', proxies.POSITION_VALUES],
    ['grid-breakpoints', proxies.GRID_BREAKPOINTS],
    ['container-max-widths', proxies.CONTAINER_MAX_WIDTHS],
    ['border-widths', proxies.BORDER_WIDTHS],
    ['aspect-ratios', proxies.ASPECT_RATIOS],
    ['font-sizes', proxies.FONT_SIZES],
    ['display-font-sizes', proxies.DISPLAY_FONT_SIZES],
    ['form-validation-states', proxies.FORM_VALIDATION_STATES],
  ])('matches the theme map %s', (name, proxy) => {
    const values = Object.fromEntries(
      Object.entries(proxy).map(([key, resolve]) => [key, resolve(theme)]),
    );

    expect(values).toEqual(theme[name]);
  });
});

describe('maps', () => {
  it('extends the theme colors', () => {
    expect(UTILITIES_BG_COLORS.primary(theme)).toBe('#0d6efd');
    expect(UTILITIES_BG_COLORS.body(theme)).toBe('#fff');
  });

  it('negates spacers', () => {
    expect(NEGATIVE_SPACERS.n3(theme)).toBe(`-${theme.spacers[3]}`);
  });

  it('has no negative spacer for 0', () => {
    expect(NEGATIVE_SPACERS).not.toHaveProperty('n0');
  });
});
