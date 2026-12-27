import { PixelRatio, Platform } from 'react-native';
import parse from '../parse';
import transform from '../transform';

const run = (value: string, theme: object = {}, options = {}) =>
  transform(parse([value], []).children, theme, options);

const declarations = (value: string, theme?: object) =>
  run(value, theme)[0]?.declarations;

beforeEach(() => {
  jest.spyOn(PixelRatio, 'getFontScale').mockReturnValue(1);
});

describe('transform', () => {
  describe('values', () => {
    it('converts declarations to react native styles', () => {
      expect(
        declarations('color: red; padding: 1px 2px; flex-grow: 1;'),
      ).toEqual({
        color: 'red',
        paddingTop: 1,
        paddingRight: 2,
        paddingBottom: 1,
        paddingLeft: 2,
        flexGrow: 1,
      });
    });

    it('converts rem to px based on the font scale', () => {
      expect(declarations('width: 1.5rem;')).toEqual({ width: 24 });

      jest.spyOn(PixelRatio, 'getFontScale').mockReturnValue(2);

      expect(declarations('width: 1.5rem;')).toEqual({ width: 48 });
      expect(declarations('margin-top: -1rem;')).toEqual({ marginTop: -32 });
    });

    it('calculates formulas', () => {
      expect(declarations('width: 1rem * 0.25;')).toEqual({ width: 4 });
      expect(declarations('width: 1rem + 2px;')).toEqual({ width: 18 });
    });

    it('resolves rgba() with hex colors', () => {
      expect(declarations('color: rgba(#ff0000, 0.5);')).toEqual({
        color: 'rgba(255,0,0,0.5)',
      });
    });

    it('does not transform the content of url()', () => {
      const [{ variables }] = run('$image: url("a-1rem+2px.png");');

      expect(variables.image).toBe('url("a-1rem+2px.png")');
    });

    it('ignores declarations with the value null', () => {
      expect(run('color: null;')).toEqual([]);
      expect(run('color: $color;', { color: 'null' })).toEqual([]);
      expect(
        transform(parse(['color: ', ';'], [() => null]).children, {}),
      ).toEqual([]);
    });

    it('ignores transitions on native', () => {
      expect(
        declarations('@include transition(color 1s ease-in-out); width: 1px;'),
      ).toEqual({ width: 1 });
    });

    it('does not calculate words with a dash', () => {
      expect(declarations('justify-content: space-evenly;')).toEqual({
        justifyContent: 'space-evenly',
      });
    });

    it('keeps variables that are no strings', () => {
      const grays = { 100: '#fff' };
      const [{ variables }] = transform(
        parse(['$grays: ', ';'], [() => grays]).children,
        {},
      );

      expect(variables.grays).toBe(grays);
    });
  });

  describe('variables', () => {
    it('resolves theme variables', () => {
      expect(declarations('color: $primary;', { primary: 'blue' })).toEqual({
        color: 'blue',
      });
    });

    it('throws for undefined variables', () => {
      expect(() => run('color: $primary;')).toThrow(
        'Variable $primary is not defined.',
      );
    });

    it('prefers local variables unless preferTheme is set', () => {
      const source = '$primary: red; color: $primary;';
      const theme = { primary: 'blue' };

      expect(run(source, theme)[0].declarations).toEqual({ color: 'red' });
      expect(run(source, theme, { preferTheme: true })[0].declarations).toEqual(
        { color: 'blue' },
      );
    });

    it('does not leak variables of nested blocks', () => {
      const [root, nested] = run(`
        $c: red;
        &:hover { $c: blue; color: $c; }
        color: $c;
      `);

      expect(root.declarations).toEqual({ color: 'red' });
      expect(nested.declarations).toEqual({ color: 'blue' });
    });
  });

  it('passes the theme key to functions', () => {
    const tag = jest.fn(() => 'red');

    transform(parse(['color: ', ';'], [tag]).children, { a: 1 }, { key: 'k' });

    expect(tag).toHaveBeenCalledWith({ a: 1 }, 'k');
  });

  it('combines the scopes of nested blocks', () => {
    const definitions = run(`
      color: red;
      @include media-breakpoint-up(md) {
        color: green;
        &:hover { color: blue; }
      }
    `);
    const media = { type: 'mixin', name: 'media-breakpoint-up', args: ['md'] };

    expect(definitions.map(({ scopes }) => scopes)).toEqual([
      [],
      [media],
      [media, { type: 'selector', name: 'hover' }],
    ]);
  });

  describe('properties', () => {
    it('expands vertical and horizontal spacing', () => {
      expect(
        declarations('margin-vertical: 1px; padding-horizontal: 2px;'),
      ).toEqual({
        marginTop: 1,
        marginBottom: 1,
        paddingLeft: 2,
        paddingRight: 2,
      });
    });

    it('keeps a single border color as shorthand', () => {
      expect(declarations('border-color: red;')).toEqual({
        borderColor: 'red',
      });
      expect(declarations('border-color: red blue;')).toEqual({
        borderTopColor: 'red',
        borderRightColor: 'blue',
        borderBottomColor: 'red',
        borderLeftColor: 'blue',
      });
    });

    it('resolves the border of a single side', () => {
      expect(declarations('border-top: 1px solid red;')).toEqual({
        borderTopWidth: 1,
        borderTopColor: 'red',
      });
      expect(declarations('border-left: 0;')).toEqual({ borderLeftWidth: 0 });
      expect(() => run('border-top: 1px dashed red;')).toThrow(
        'Unsupported border style "dashed"',
      );
    });

    it('supports percentages for translations', () => {
      expect(declarations('transform: translate(-50%, -50%);')).toEqual({
        transform: [{ translateX: '-50%' }, { translateY: '-50%' }],
      });
      expect(declarations('transform: translateX(-50%);')).toEqual({
        transform: [{ translateX: '-50%' }],
      });
    });

    it('does not subtract negative values of a list', () => {
      expect(declarations('margin: 0 -8px;')).toEqual({
        marginTop: 0,
        marginRight: -8,
        marginBottom: 0,
        marginLeft: -8,
      });
      expect(declarations('margin-top: 10px - 8px;')).toEqual({ marginTop: 2 });
      expect(declarations('margin-top: 10px-8px;')).toEqual({ marginTop: 2 });
    });

    it('keeps the order of transforms', () => {
      expect(
        declarations(
          'transform: scale(0.85) translateY(-0.5rem)\n rotate(45deg);',
        ),
      ).toEqual({
        transform: [{ scale: 0.85 }, { translateY: -8 }, { rotate: '45deg' }],
      });
    });

    it('ignores box shadows on native', () => {
      expect(run('box-shadow: 0 0 1px red;')).toEqual([]);
    });

    it.each([
      ['background-size: cover;', { backgroundSize: 'cover' }],
      [
        'background-size: 10px auto;',
        { backgroundSize: { width: 10, height: 'auto' } },
      ],
      [
        'background-position-x: right 5px;',
        { backgroundPositionX: { position: 'right', offset: 5 } },
      ],
      ['background-position-y: bottom;', { backgroundPositionY: 'bottom' }],
      [
        'background-position: top right;',
        {
          backgroundPositionX: { position: 'right', offset: undefined },
          backgroundPositionY: { position: 'top', offset: undefined },
        },
      ],
      [
        'background-position: right 5px center;',
        {
          backgroundPositionX: { position: 'right', offset: 5 },
          backgroundPositionY: { position: 'center', offset: undefined },
        },
      ],
    ])('transforms %s', (value, expected) => {
      expect(declarations(value)).toEqual(expected);
    });

    it('rounds border radii on ios only', () => {
      const source = 'border-radius: 4.8px;';

      expect(declarations(source)).toMatchObject({ borderTopLeftRadius: 5 });

      jest.replaceProperty(Platform, 'OS', 'android');

      expect(declarations(source)).toMatchObject({ borderTopLeftRadius: 4.8 });
    });
  });
});
