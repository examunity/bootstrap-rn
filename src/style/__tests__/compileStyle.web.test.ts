import { compileDeclaration, preprocess } from '../compileStyle.web';
import { SELF } from '../createCssStyle.web';

const compile = (prop: string, value: unknown) =>
  compileDeclaration(prop, value).rules.map((rule) =>
    rule.split(SELF).join('&'),
  );

describe('preprocess', () => {
  it('maps react native properties to web properties', () => {
    expect(
      preprocess({ marginHorizontal: 1, paddingStart: 2, elevation: 3 }),
    ).toEqual({ marginInline: 1, paddingInlineStart: 2 });
  });

  it('prefers standard properties', () => {
    expect(preprocess({ marginHorizontal: 1, marginInline: 2 })).toEqual({
      marginInline: 2,
    });
  });

  it('creates box shadows', () => {
    expect(
      preprocess({
        shadowColor: 'red',
        shadowOffset: { width: 1, height: 2 },
        shadowOpacity: 0.5,
        shadowRadius: 3,
      }),
    ).toEqual({
      boxShadow: '1px 2px 3px color-mix(in srgb, red 50%, transparent)',
    });
    expect(
      preprocess({ boxShadow: [{ offsetX: 1, color: 'red', inset: true }] }),
    ).toEqual({ boxShadow: 'inset 1px 0 0 0 red' });
  });

  it('creates text shadows', () => {
    expect(
      preprocess({
        textShadowColor: 'red',
        textShadowOffset: { width: 1, height: 2 },
      }),
    ).toEqual({ textShadow: '1px 2px 0px red' });
  });

  it('converts transforms and other values', () => {
    expect(
      preprocess({
        transform: [{ scale: 2 }, { translateX: 20 }, { rotate: '45deg' }],
        aspectRatio: 1.5,
        fontVariant: ['small-caps', 'tabular-nums'],
        textAlignVertical: 'center',
      }),
    ).toEqual({
      transform: 'scale(2) translateX(20px) rotate(45deg)',
      aspectRatio: '1.5',
      fontVariant: 'small-caps tabular-nums',
      verticalAlign: 'middle',
    });
  });
});

describe('compileDeclaration', () => {
  it.each([
    ['paddingTop', 4, '&{padding-top:4px;}'],
    ['opacity', 0.5, '&{opacity:0.5;}'],
    ['color', 0xff000080, '&{color:rgba(255,0,0,0.5019607843137255);}'],
    ['marginInlineStart', 1, '&{margin-left:1px;}'],
    ['textAlign', 'end', '&{text-align:right;}'],
    ['flex', -1, '&{flex-basis:auto;flex-grow:0;flex-shrink:1;}'],
    ['overflow', 'hidden', '&{overflow-x:hidden;overflow-y:hidden;}'],
    ['userSelect', 'none', '&{-webkit-user-select:none;user-select:none;}'],
    ['fontFamily', 'monospace', '&{font-family:monospace,monospace;}'],
    ['placeholderTextColor', 'red', '&::placeholder{color:red;opacity:1;}'],
  ])('compiles %s: %s', (prop, value, expected) => {
    expect(compile(prop, value)).toEqual([expected]);
  });

  it('compiles pointer events of react native', () => {
    expect(compile('pointerEvents', 'box-none')).toEqual([
      '&>* {pointer-events:auto;}',
      '&{pointer-events:none!important;}',
    ]);
  });

  it('compiles keyframes to global rules', () => {
    const { rules, globalRules } = compileDeclaration('animationKeyframes', {
      from: { opacity: 0 },
      to: { opacity: 1 },
    });
    const [, name] = globalRules[0].match(/^@keyframes (brn-\w+)\{/) || [];

    expect(globalRules).toEqual([
      `@keyframes ${name}{from{opacity:0;}to{opacity:1;}}`,
    ]);
    expect(rules).toEqual([`${SELF}{animation-name:${name};}`]);
  });

  it('orders shorthands before longhands', () => {
    const order = (prop: string) => compileDeclaration(prop, 1).order;

    expect(order('padding')).toBeLessThan(order('paddingInline'));
    expect(order('paddingInline')).toBeLessThan(order('paddingInlineStart'));
    expect(order('paddingInlineStart')).toBeLessThan(order('paddingTop'));
  });
});
