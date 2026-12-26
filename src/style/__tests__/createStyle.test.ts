import { Platform, StyleSheet as BaseStyleSheet } from 'react-native';
import css from '../css';
import StyleSheet from '../StyleSheet';
import cascadeStyle from '../cascadeStyle';
import getColorStyle from '../getColorStyle';
import { BOOTSTRAP_RN_STYLE } from '../constants';
import { createMediaHandler } from '../media';
import type {
  BaseStyle,
  InteractionState,
  SpecialInteractionStyle,
  Viewport,
} from '../../types';

const theme = {
  primary: 'blue',
  'grid-breakpoints': { xs: 0, sm: 576, md: 768, lg: 992, xl: 1200, xxl: 1400 },
};

beforeAll(() => {
  StyleSheet.build(theme);
});

const state = (
  interaction: Partial<InteractionState['interaction']> = {},
  viewport: Viewport = 'xs',
): InteractionState => ({
  interaction: { focus: false, focusVisible: false, ...interaction },
  media: createMediaHandler(viewport, true),
});

const resolve = (style: unknown, current: InteractionState) =>
  (style as SpecialInteractionStyle<BaseStyle>)(current);

const flat = (style: unknown, current: InteractionState) =>
  BaseStyleSheet.flatten(resolve(style, current) as never);

describe('createStyle (native)', () => {
  it('returns plain styles without conditions', () => {
    expect(
      css`
        color: $primary;
      `(theme, 'default'),
    ).toEqual({ color: 'blue' });
  });

  it('marks conditional styles as bootstrap styles', () => {
    const style = css`
      &:hover {
        color: red;
      }
    `(theme, 'default');

    expect(style).toHaveProperty('$$typeof', BOOTSTRAP_RN_STYLE);
  });

  it.each([
    ['hover', { hover: true }],
    ['focus', { focus: true }],
    ['focus-visible', { focusVisible: true }],
    ['active', { active: true }],
  ])('applies &:%s based on the interaction state', (name, interaction) => {
    const style = css(['color: black; &:', ' { color: red; }'], name)(
      theme,
      'default',
    );

    expect(resolve(style, state())).toEqual([[{ color: 'black' }], []]);
    expect(resolve(style, state(interaction))).toEqual([
      [{ color: 'black' }],
      [{ color: 'red' }],
    ]);
  });

  it('requires all states of nested selectors', () => {
    const style = css`
      &:active {
        &:focus {
          color: red;
        }
      }
    `(theme, 'default');

    expect(flat(style, state({ active: true }))).toEqual({});
    expect(flat(style, state({ active: true, focus: true }))).toEqual({
      color: 'red',
    });
  });

  it('returns interaction styles after media styles', () => {
    const style = css`
      &:hover {
        color: red;
      }
      @include media-breakpoint-up(md) {
        color: green;
      }
    `(theme, 'default');

    expect(resolve(style, state({ hover: true }, 'lg'))).toEqual([
      [{ color: 'green' }],
      [{ color: 'red' }],
    ]);
  });

  it.each([
    ['media-breakpoint-up', 'md', ['md', 'lg', 'xl', 'xxl']],
    ['media-breakpoint-down', 'md', ['xs', 'sm']],
    ['media-breakpoint-only', 'md', ['md']],
    ['media-breakpoint-between', 'md, xl', ['md', 'lg']],
  ])('applies %s(%s)', (name, args, expected) => {
    const style = css(
      ['@include ', '(', ') { color: red; }'],
      name,
      args,
    )(theme, 'default');
    const viewports = Object.keys(theme['grid-breakpoints']) as Viewport[];

    expect(
      viewports.filter(
        (viewport) => resolve(style, state({}, viewport))[0].length > 0,
      ),
    ).toEqual(expected);
  });

  it('resolves media styles before mounting', () => {
    const style = css`
      @include media-breakpoint-up(md) {
        color: red;
      }
    `(theme, 'default');

    expect(flat(style, { media: createMediaHandler('md', false) })).toEqual({
      color: 'red',
    });
  });

  it.each([
    ['ios', { color: 'red', opacity: 1 }],
    ['android', { color: 'red', opacity: 0.5 }],
  ] as const)('filters platform styles on %s', (os, expected) => {
    jest.replaceProperty(Platform, 'OS', os);

    const style = css`
      @include platform(native) {
        color: red;
      }
      @include platform(web) {
        color: blue;
      }
      @include platform(ios) {
        opacity: 1;
      }
      @include platform(android) {
        opacity: 0.5;
      }
    `(theme, 'default');

    expect(flat(style, state())).toEqual(expected);
  });
});

describe('cascadeStyle (native)', () => {
  it('returns the style as it is', () => {
    const style = [{ color: 'red' }];

    expect(cascadeStyle(style)).toBe(style);
  });
});

describe('getColorStyle (native)', () => {
  it('returns the last color of nested styles', () => {
    expect(
      getColorStyle([{ color: 'red' }, [{ color: 'blue' }, { opacity: 1 }]]),
    ).toEqual({ color: 'blue' });
  });

  it('returns an empty object without color', () => {
    expect(getColorStyle([null, { opacity: 1 }])).toEqual({});
    expect(getColorStyle(undefined)).toEqual({});
  });
});
