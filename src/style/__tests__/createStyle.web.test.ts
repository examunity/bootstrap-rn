import { StyleSheet as BaseStyleSheet } from 'react-native';
import css from '../css';
import cascadeStyle from '../cascadeStyle.web';
import getColorStyle from '../getColorStyle.web';
import { getGroupStyles } from '../groupStyle.web';
import { BOOTSTRAP_RN_STYLE } from '../constants';
import type { InteractionState } from '../../types';

type Css = Record<string, string>;

const theme = {
  'grid-breakpoints': { xs: 0, sm: 576, md: 768, lg: 992, xl: 1200, xxl: 1400 },
};

const getSheet = () =>
  (
    BaseStyleSheet as unknown as { getSheet(): { textContent: string } }
  ).getSheet().textContent;

// Returns the css rule of a class without the class name.
const getRule = (className: string) => {
  const rule = getSheet()
    .split('\n')
    .find((line) => line.startsWith(`.${className}{`));

  if (!rule) {
    throw new Error(`No rule for "${className}".`);
  }

  return rule.slice(className.length + 1);
};

const position = (className: string) => {
  const index = getSheet().indexOf(`.${className}{`);

  if (index === -1) {
    throw new Error(`No rule for "${className}".`);
  }

  return index;
};

const basic = (value: string) =>
  css([value])(theme, 'default') as unknown as Css;

// Returns the basic and the interaction style.
const interactive = (value: string) => {
  const style = css([value])(theme, 'default') as unknown as (
    state?: InteractionState,
  ) => [[Css], [Css]];
  const [[basicStyle], [interactionStyle]] = style();

  return [basicStyle, interactionStyle];
};

const media = (mixin: string, value: string) =>
  basic(`@include ${mixin} { ${value} }`);

const keys = (style: object) =>
  Object.keys(style).filter((key) => key !== '$$css');

describe('createStyle (web)', () => {
  it('compiles properties to classes', () => {
    const style = basic('color: red; padding-top: 4px;');

    expect(style).toEqual({
      $$css: true,
      color: expect.stringMatching(/^brn-/),
      paddingTop: expect.stringMatching(/^brn-/),
    });
    expect(getRule(style.color)).toBe('{&{color:red;}}');
    expect(getRule(style.paddingTop)).toBe('{&{padding-top:4px;}}');
  });

  it('keeps rem and supports box shadows', () => {
    const style = basic('width: 1.5rem; box-shadow: 0 0 1px red;');

    expect(getRule(style.width)).toBe('{&{width:1.5rem;}}');
    expect(getRule(style.boxShadow)).toBe('{&{box-shadow:0 0 1px red;}}');
  });

  it('compiles transitions with respect to reduced motion', () => {
    const style = basic('@include transition(color 1s,\n  width 2s ease-out);');

    expect(getRule(style.transition)).toBe(
      '{&{transition:color 1s, width 2s ease-out;}@media (prefers-reduced-motion: reduce){&{transition:none;}}}',
    );
    expect(getRule(basic('@include transition(none);').transition)).toBe(
      '{&{transition:none;}}',
    );
    expect(keys(basic('@include transition(null);'))).toEqual([]);
  });

  it('shares classes of equal declarations', () => {
    expect(basic('color: red;').color).toBe(basic('color: red;').color);
    expect(basic('color: red;').color).not.toBe(basic('color: blue;').color);
  });

  it.each([
    ['media-breakpoint-up(md)', '(min-width: 768px)'],
    ['media-breakpoint-down(md)', '(max-width: 767.98px)'],
    [
      'media-breakpoint-only(md)',
      '(min-width: 768px) and (max-width: 991.98px)',
    ],
    [
      'media-breakpoint-between(md, xl)',
      '(min-width: 768px) and (max-width: 1199.98px)',
    ],
    ['media-breakpoint-only(xxl)', '(min-width: 1400px)'],
  ])('compiles %s to a media query', (mixin, query) => {
    const style = media(mixin, 'color: red;');

    expect(keys(style)).toEqual([`color@${query}`]);
    expect(getRule(style[`color@${query}`])).toBe(
      `{@media ${query}{&{color:red;}}}`,
    );
  });

  it.each(['media-breakpoint-up(xs)', 'media-breakpoint-down(xs)'])(
    'compiles %s without media query',
    (mixin) => {
      expect(keys(media(mixin, 'color: red;'))).toEqual(['color']);
    },
  );

  it('only includes styles of the web platform', () => {
    expect(media('platform(web)', 'color: red;')).toHaveProperty('color');
    expect(keys(media('platform(native)', 'color: red;'))).toEqual([]);
  });

  it('compiles interaction states to pseudo classes', () => {
    const style = css`
      color: black;
      &:hover {
        color: red;
      }
      &:focus {
        color: blue;
      }
    `(theme, 'default');
    const [basicStyle, interaction] = interactive(
      'color: black; &:hover { color: red; } &:focus { color: blue; }',
    );

    expect(style).toHaveProperty('$$typeof', BOOTSTRAP_RN_STYLE);
    expect(keys(basicStyle)).toEqual(['color']);
    expect(keys(interaction)).toEqual(['color:hover', 'color:focus']);
    expect(getRule(interaction['color:hover'])).toBe(
      '{@media (hover:hover){&:where(:hover:not([aria-disabled="true"])){color:red;}}}',
    );
    expect(getRule(interaction['color:focus'])).toBe(
      '{&:where(:focus){color:blue;}}',
    );
  });

  it('normalizes the order of combined states', () => {
    const [, first] = interactive(
      '&:active { &:focus-visible { color: red; } }',
    );
    const [, second] = interactive(
      '&:focus-visible { &:active { color: red; } }',
    );

    expect(keys(first)).toEqual(['color:focus-visible:active']);
    expect(second).toEqual(first);
  });

  it('orders rules by breakpoint and interaction state', () => {
    // Defined in reverse order on purpose.
    const [basicStyle, interaction] = interactive(`
      &:active { &:focus { left: 1px; } }
      &:active { left: 2px; }
      &:focus-visible { left: 3px; }
      &:focus { left: 4px; }
      &:hover { left: 5px; }
      @include media-breakpoint-up(xxl) { left: 6px; }
      @include media-breakpoint-up(md) { left: 7px; }
      left: 8px;
    `);
    const positions = [
      basicStyle.left,
      basicStyle['left@(min-width: 768px)'],
      basicStyle['left@(min-width: 1400px)'],
      interaction['left:hover'],
      interaction['left:focus'],
      interaction['left:focus-visible'],
      interaction['left:active'],
      interaction['left:focus:active'],
    ].map(position);

    expect(positions).toEqual([...positions].sort((a, b) => a - b));
  });

  it('orders shorthands before longhands', () => {
    const longhand = basic('border-top-color: red;');
    const [, shorthand] = interactive('&:active { border-color: blue; }');

    expect(position(shorthand['borderColor:active'])).toBeLessThan(
      position(longhand.borderTopColor),
    );
  });

  it('converts background sizes and positions back to css', () => {
    const style = basic(
      'background-size: 10px auto; background-position: right 5px center;',
    );

    expect(getRule(style.backgroundSize)).toBe(
      '{&{background-size:10px auto;}}',
    );
    expect(getRule(style.backgroundPosition)).toBe(
      '{&{background-position:right 5px center;}}',
    );
  });
});

describe('cascadeStyle (web)', () => {
  const cascade = (...styles: unknown[]) => cascadeStyle(styles) as object[];

  it('flattens styles and removes falsy values', () => {
    const style = basic('color: red;');

    expect(cascade([null, [style]], false)).toEqual([style]);
  });

  it('removes earlier classes with the same or a narrower condition', () => {
    const md = media('media-breakpoint-up(md)', 'color: red; opacity: 1;');
    const lg = media('media-breakpoint-up(lg)', 'color: blue;');
    const base = basic('color: green;');

    // md overrides lg, because it's defined later.
    expect(cascade(lg, md).map(keys)).toEqual([[], keys(md)]);
    // lg is narrower than md, so md still applies below lg.
    expect(cascade(md, lg)).toEqual([md, lg]);
    expect(cascade(md, base).map(keys)).toEqual([
      ['opacity@(min-width: 768px)'],
      ['color'],
    ]);
    expect(cascade(base, md)).toEqual([base, md]);
  });

  it('overrides interaction states by later basic styles', () => {
    const [, hover] = interactive('&:hover { color: red; }');
    const base = basic('color: green;');

    expect(cascade(hover, base).map(keys)).toEqual([[], ['color']]);
    expect(cascade(base, hover)).toEqual([base, hover]);
  });

  it('returns identical objects for the same input', () => {
    const md = media('media-breakpoint-up(md)', 'color: red; opacity: 1;');
    const base = basic('color: green;');

    expect(cascade(md, base)[0]).toBe(cascade(md, base)[0]);
  });

  it('compiles inline values of properties with conditional classes', () => {
    const md = media('media-breakpoint-up(md)', 'color: red;');

    expect(cascade({ color: 'green', opacity: 1 }, md)).toEqual([
      basic('color: green;'),
      { opacity: 1 },
      md,
    ]);
  });

  it('keeps inline styles without conditional classes', () => {
    const inline = { color: 'green' };

    expect(cascade(basic('color: red;'), inline)[1]).toBe(inline);
  });
});

describe('getGroupStyles (web)', () => {
  it('returns the style as it is without interaction states', () => {
    const style = basic('color: red;');

    expect(getGroupStyles([style])).toEqual([null, [style]]);
  });

  it('passes values with interaction states by custom properties', () => {
    const [base, hover] = interactive(
      'color: black; opacity: 1; &:hover { color: red; }',
    );
    const [group, text] = getGroupStyles([base, hover]) as [Css[], Css[]];
    const setters = Object.assign({}, ...group) as Css;

    expect(getRule(setters['--brn-text-color'])).toBe(
      '{&{--brn-text-color:black;}}',
    );
    expect(getRule(setters['--brn-text-color:hover'])).toContain(
      '{--brn-text-color:red;}',
    );
    expect(getRule(text[0].color)).toBe('{&{color:var(--brn-text-color);}}');
    expect(text[0].opacity).toBe(base.opacity);
    expect(keys(text[1])).toEqual(['color']);
  });

  it('does not convert properties without a basic value', () => {
    const [, hover] = interactive('&:hover { color: red; }');

    expect(getGroupStyles([hover])).toEqual([null, [hover]]);
  });

  it('converts values of registered styles', () => {
    const { text: registered } = BaseStyleSheet.create({
      text: { color: 'black' },
    });
    const [, hover] = interactive('&:hover { color: red; }');
    const [group] = getGroupStyles([registered, hover]) as [Css[], Css[]];

    expect(getRule(group[0]['--brn-text-color'])).toBe(
      '{&{--brn-text-color:black;}}',
    );
  });
});

describe('getColorStyle (web)', () => {
  it('returns plain colors', () => {
    expect(getColorStyle([basic('color: red;'), { color: 'blue' }])).toEqual({
      color: 'blue',
    });
  });

  it('returns the color classes along with currentcolor', () => {
    const base = basic('color: red; opacity: 1;');
    const md = media('media-breakpoint-up(md)', 'color: blue;');

    expect(getColorStyle([{ color: 'green' }, base, md])).toEqual({
      color: 'currentcolor',
      style: { ...md, color: base.color },
    });
  });

  it('returns an empty object without color', () => {
    expect(getColorStyle([null, { opacity: 1 }])).toEqual({});
  });
});
