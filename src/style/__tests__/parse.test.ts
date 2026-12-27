import parse from '../parse';
import type { BlockNode, DeclarationNode } from '../transform';

const parseCss = (value: string) => parse([value], []).children;

describe('parse', () => {
  it('returns an empty root for empty input', () => {
    expect(parse([''], [])).toEqual({ type: 'root', children: [] });
    expect(parseCss(' \n\t ')).toEqual([]);
  });

  it('parses declarations', () => {
    expect(parseCss('color: red; padding-top : 1px;')).toEqual([
      { type: 'declaration', name: 'color', value: ['red'] },
      { type: 'declaration', name: 'padding-top', value: ['1px'] },
    ]);
  });

  it('does not require a semicolon at the end of a block', () => {
    const [block] = parseCss('&:hover { color: red }') as [BlockNode];

    expect(block.children).toEqual([
      { type: 'declaration', name: 'color', value: ['red '] },
    ]);
  });

  it('parses variable definitions', () => {
    expect(parseCss('$gray-100: #f8f9fa;')).toEqual([
      { type: 'variable', name: 'gray-100', value: ['#f8f9fa'] },
    ]);
  });

  it('parses variable references to functions', () => {
    const [node] = parseCss('border: $width solid $color;') as [
      DeclarationNode,
    ];
    const [width, separator, color] = node.value as [
      (v: object) => string,
      string,
      (v: object) => string,
    ];

    expect(node.value).toHaveLength(3);
    expect(separator).toBe(' solid ');
    expect(width({ width: '1px' })).toBe('1px');
    expect(color({ color: 'red' })).toBe('red');
    expect(() => color({})).toThrow('Variable $color is not defined.');
  });

  it('inserts string tags and keeps function tags', () => {
    const tag = () => 'red';

    expect(parse(['', ': ', ';'], ['color', tag]).children).toEqual([
      { type: 'declaration', name: 'color', value: [tag] },
    ]);
  });

  it('ignores comments', () => {
    expect(
      parseCss(`
        // color: blue;
        /* color: green; ** */
        color: red;
      `),
    ).toEqual([{ type: 'declaration', name: 'color', value: ['red'] }]);
  });

  it.each(['hover', 'focus', 'focus-visible', 'active'])(
    'parses the selector &:%s',
    (name) => {
      expect(parseCss(`&:${name} { color: red; }`)).toEqual([
        {
          type: 'block',
          scopes: [{ type: 'selector', name }],
          children: [{ type: 'declaration', name: 'color', value: ['red'] }],
        },
      ]);
    },
  );

  it('parses mixins with arguments and nested blocks', () => {
    const [block] = parseCss(`
      @include media-breakpoint-between( md , xl ) {
        &:hover { color: red; }
      }
    `) as [BlockNode];

    expect(block.scopes).toEqual([
      { type: 'mixin', name: 'media-breakpoint-between', args: ['md', 'xl'] },
    ]);
    expect(block.children).toEqual([
      expect.objectContaining({
        type: 'block',
        scopes: [{ type: 'selector', name: 'hover' }],
      }),
    ]);
  });

  it('parses the transition mixin as declaration', () => {
    expect(
      parseCss(`
        @include transition(color 0.1s cubic-bezier(0, 0, 1, 1), width 1s);
        color: red;
      `),
    ).toEqual([
      {
        type: 'declaration',
        name: 'transition',
        value: ['color 0.1s cubic-bezier(0, 0, 1, 1), width 1s'],
      },
      { type: 'declaration', name: 'color', value: ['red'] },
    ]);

    const [node] = parseCss('@include transition($btn-transition);') as [
      DeclarationNode,
    ];
    const [value] = node.value as [(v: object) => string];

    expect(value({ 'btn-transition': 'none' })).toBe('none');
  });

  it.each([
    ['&:visited { color: red; }', 'Unexpected selector name "visited"'],
    ['@media (print) {}', 'Only @include directive is supported.'],
    ['@include (md) {}', 'No name.'],
    ['color red;', 'Expected ":", but found "r"'],
    ['$1: red;', 'Unexpected char after $.'],
    ['}', 'Unknown error at "}"'],
  ])('throws for %s', (value, message) => {
    expect(() => parseCss(value)).toThrow(message);
  });

  it('throws if a function is used as property name', () => {
    expect(() => parse(['', ': red;'], [() => 'color'])).toThrow();
  });
});
