import { PixelRatio } from 'react-native';
import { mix, opacity, rgb, rgba } from '../functions';
import { calculate, normalizeNumber } from '../math';
import RgbaValue from '../types/RgbaValue';
import UnitValue from '../types/UnitValue';

beforeEach(() => {
  jest.spyOn(PixelRatio, 'getFontScale').mockReturnValue(1);
});

describe('RgbaValue', () => {
  it.each([
    ['#0d6efd', [13, 110, 253, 1]],
    ['#fff', [255, 255, 255, 1]],
    ['#ff000080', [255, 0, 0, 128 / 255]],
    ['rgb(1, 2, 3)', [1, 2, 3, 1]],
    ['rgba(1, 2, 3, 0.4)', [1, 2, 3, 0.4]],
    ['rebeccapurple', [102, 51, 153, 1]],
  ])('parses %s', (value, expected) => {
    expect(RgbaValue.parse(value).toRgba()).toEqual(expected);
  });

  it('returns instances as they are', () => {
    const value = new RgbaValue(1, 2, 3);

    expect(RgbaValue.parse(value)).toBe(value);
  });

  it('throws for unknown colors', () => {
    expect(() => RgbaValue.parse('nope')).toThrow('Unknown color "nope".');
  });

  it('converts opaque colors to hex', () => {
    expect(new RgbaValue(13, 0, 253).toHex()).toBe('#0d00fd');
  });

  // Expected values of Sass.
  it.each([
    ['hsl(0, 100%, 50%)', [255, 0, 0, 1]],
    ['hsl(210, 40%, 33%)', [50, 84, 118, 1]],
    ['hsl(210.5, 40.5%, 33.5%)', [51, 85, 120, 1]],
    ['hsla(120, 50%, 50%, 0.25)', [64, 191, 64, 0.25]],
    ['hsla(120, 50%, 50%, 0)', [64, 191, 64, 0]],
    ['hsla(120, 50%, 50%, 30%)', [64, 191, 64, 0.3]],
  ])('parses %s', (value, expected) => {
    expect(RgbaValue.parse(value).toRgba()).toEqual(expected);
  });

  it('parses short hex colors with alpha', () => {
    expect(RgbaValue.parse('#f008').toRgba()).toEqual([255, 0, 0, 136 / 255]);
  });

  it('parses an alpha value in percent', () => {
    expect(RgbaValue.parse('rgba(1, 2, 3, 50%)').alpha).toBe(0.5);
  });

  it('converts colors with alpha to hex and rgba', () => {
    expect(new RgbaValue(255, 0, 0, 0.5).toHex()).toBe('#ff000080');
    expect(`${new RgbaValue(255, 0, 0, 0.5)}`).toBe('rgba(255,0,0,0.5)');
    expect(`${new RgbaValue(255, 0, 0)}`).toBe('#ff0000');
  });
});

describe('color functions', () => {
  it('formats rgb and rgba', () => {
    expect(rgb('#0d6efd')).toBe('rgb(13,110,253)');
    expect(rgba('#0d6efd', 0.25)).toBe('rgba(13,110,253,0.25)');
  });

  it('returns the opacity', () => {
    expect(opacity('red')).toBe(1);
    expect(opacity('rgba(0, 0, 0, 0.2)')).toBe(0.2);
  });

  it('mixes colors by the weight of the first color', () => {
    expect(mix('#fff', '#000')).toBe('#808080');
    expect(mix('#fff', '#000', 1)).toBe('#ffffff');
    expect(mix('#fff', '#000', 0)).toBe('#000000');
    // $blue-100 of Bootstrap.
    expect(mix('#fff', '#0d6efd', 0.8)).toBe('#cfe2ff');
  });

  // Expected values of Sass.
  it.each([
    ['#fff', '#ff000080', 0.1, 'rgba(255,64,64,0.5517647059)'],
    ['#0d6efd', 'rgba(1, 2, 3, 0.4)', 0.1, 'rgba(5,35,80,0.46)'],
    ['#dc3545', 'rgba(10, 200, 30, 50%)', 0.1, 'rgba(63,163,40,0.55)'],
    ['#000', 'rgba(9, 8, 7, 0)', 0, 'rgba(9,8,7,0)'],
  ])('considers alpha when mixing %s and %s', (a, b, weight, expected) => {
    expect(mix(a, b, weight)).toBe(expected);
  });
});

describe('UnitValue', () => {
  it.each([
    [2, 2, '2'],
    ['1.5', 1.5, '1.5'],
    ['-4px', -4, '-4px'],
    ['.5rem', 8, '0.5rem'],
    ['20%', 0.2, '20%'],
  ])('parses %s', (value, number, string) => {
    const result = UnitValue.parse(value);

    expect(result.toNumber()).toBe(number);
    expect(result.toString()).toBe(string);
    expect(normalizeNumber(value)).toBe(number);
  });

  it('throws for invalid numbers', () => {
    expect(() => UnitValue.parse('1em')).toThrow('Cannot parse number "1em".');
  });
});

describe('calculate', () => {
  it.each([
    ['1px', '+', '2px', '3px'],
    ['1rem', '-', '0.25rem', '0.75rem'],
    ['8px', '+', '1rem', '1.5rem'],
    ['1rem', '+', '8px', '1.5rem'],
    ['10px', '*', '50%', '5px'],
    ['1rem', '/', 3, '0.33333333rem'],
    ['7px', '%', 4, '3px'],
    ['20%', '+', '30%', '50%'],
  ])('%s %s %s = %s', (value1, operator, value2, expected) => {
    expect(calculate(value1, operator, value2)).toBe(expected);
  });

  it('throws for unknown operators', () => {
    expect(() => calculate(1, '^', 2)).toThrow('Unknown operator.');
  });
});
