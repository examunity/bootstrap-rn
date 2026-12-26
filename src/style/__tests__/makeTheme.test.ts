import { PixelRatio } from 'react-native';
import css from '../css';
import makeTheme from '../makeTheme';
import makeUtilities, { makeUtility } from '../makeUtilities';
import type { ThemeVariables } from '../../types';

type Source = (theme: object, key: string) => unknown;

const resolve = (style: unknown, theme: object) =>
  (style as Source)(theme, 'default');

beforeEach(() => {
  jest.spyOn(PixelRatio, 'getFontScale').mockReturnValue(1);
});

describe('makeTheme', () => {
  it('returns the default theme', () => {
    const theme = makeTheme() as ThemeVariables;

    expect(theme.primary).toBe('#0d6efd');
    expect(theme['theme-colors'].primary).toBe('#0d6efd');
    expect(theme['body-color']).toBe('#212529');
    expect(theme['grid-breakpoints'].md).toBe(768);
  });

  it.each([
    [
      'css',
      css`
        $blue: #0000ff;
      `,
    ],
    ['object', { blue: '#0000ff' }],
  ])('derives variables from custom variables (%s)', (_, custom) => {
    const theme = makeTheme(custom) as ThemeVariables;

    expect(theme.blue).toBe('#0000ff');
    expect(theme.primary).toBe('#0000ff');
    expect(theme['theme-colors'].primary).toBe('#0000ff');
    expect(theme['blue-100']).toBe('#ccccff');
    expect(theme.red).toBe('#dc3545');
  });

  it('keeps additional custom variables', () => {
    expect(
      makeTheme(css`
        $brand: red;
        $accent: $brand;
      `),
    ).toMatchObject({ brand: 'red', accent: 'red' });
  });

  it('derives the variables of components from the dark variables', () => {
    const theme = makeTheme(undefined, { mode: 'dark' }) as ThemeVariables;

    expect(theme['body-bg']).toBe('#212529');
    expect(theme['modal-content-bg']).toBe(theme['body-bg']);
    expect(theme['input-color']).toBe(theme['body-color']);
    expect(theme.primary).toBe('#0d6efd');
  });

  it('uses custom variables in the dark theme', () => {
    const theme = makeTheme(
      { 'body-bg': '#ffffee', 'body-bg-dark': '#000011' },
      { mode: 'dark' },
    ) as ThemeVariables;

    expect(theme['body-bg']).toBe('#000011');
    expect(theme['modal-content-bg']).toBe('#000011');
  });

  it('does not modify the default theme', () => {
    makeTheme({ blue: '#0000ff' });

    expect(makeTheme()).toHaveProperty('blue', '#0d6efd');
  });
});

describe('makeUtility', () => {
  it('uses the class or property as name', () => {
    expect(
      Object.keys(
        makeUtility({ property: 'opacity', values: { null: '1', 50: '0.5' } }),
      ).sort(),
    ).toEqual(['opacity', 'opacity-50']);
    expect(
      Object.keys(
        makeUtility({
          property: 'display',
          class: 'd',
          values: { none: 'none' },
        }),
      ),
    ).toEqual(['d-none']);
  });

  it('sets all properties of a utility', () => {
    const utility = makeUtility({
      property: ['border-top-left-radius', 'border-top-right-radius'],
      class: 'rounded-top',
      responsive: true,
      values: { 1: '4px' },
    });
    const style = { borderTopLeftRadius: 4, borderTopRightRadius: 4 };

    expect(resolve(utility['rounded-top-1'], {})).toEqual(style);
    expect(utility['rounded-top-md-1'].ast.children[0].children).toHaveLength(
      2,
    );
  });

  it('creates responsive variants for all breakpoints but xs', () => {
    const utility = makeUtility({
      property: 'display',
      class: 'd',
      responsive: true,
      values: { none: 'none' },
    });

    expect(Object.keys(utility)).toEqual([
      'd-none',
      'd-sm-none',
      'd-md-none',
      'd-lg-none',
      'd-xl-none',
      'd-xxl-none',
    ]);
    expect(utility['d-md-none'].ast.children[0].scopes).toEqual([
      { type: 'mixin', name: 'media-breakpoint-up', args: ['md'] },
    ]);
  });
});

describe('makeUtilities', () => {
  it('resolves the default utilities with the theme', () => {
    const theme = makeTheme();
    const utilities = makeUtilities({}) as Record<string, unknown>;

    expect(resolve(utilities['text-primary'], theme)).toEqual({
      color: '#0d6efd',
    });
    expect(resolve(utilities['mt-3'], theme)).toEqual({ marginTop: 16 });
    expect(resolve(utilities['mt-n1'], theme)).toEqual({ marginTop: -4 });
  });

  it('compiles every default utility', () => {
    const theme = makeTheme();

    Object.values(makeUtilities({})).forEach((utility) => {
      expect(() => resolve(utility, theme)).not.toThrow();
    });
  });

  it('adds, extends and removes utilities', () => {
    const utilities = makeUtilities((defaults) => ({
      opacity: {
        ...defaults.opacity,
        values: { ...defaults.opacity.values, 10: '0.1' },
      },
      cursor: { property: 'cursor', values: { pointer: 'pointer' } },
      overflow: null as never,
    }));

    expect(utilities).toHaveProperty('opacity-10');
    expect(utilities).toHaveProperty('opacity-50');
    expect(utilities).toHaveProperty('cursor-pointer');
    expect(utilities).not.toHaveProperty('overflow-hidden');
  });
});
