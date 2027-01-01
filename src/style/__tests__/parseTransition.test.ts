import parseTransition from '../parseTransition';

const parse = (value: unknown, property = 'opacity') => {
  const { duration, delay, easing } = parseTransition(value, property);

  return [duration, delay, Math.round(easing(0.5) * 100) / 100];
};

describe('parseTransition', () => {
  it.each([
    ['opacity 0.15s linear', [150, 0, 0.5]],
    ['opacity 300ms', [300, 0, 0.8]],
    ['0.2s ease-in-out opacity', [200, 0, 0.5]],
    ['all 1s 0.5s ease-out', [1000, 500, 0.68]],
    ['opacity 1s ease-in', [1000, 0, 0.32]],
    ['opacity 1s cubic-bezier(0, 0, 1, 1)', [1000, 0, 0.5]],
  ])('parses %s', (value, expected) => {
    expect(parse(value)).toEqual(expected);
  });

  it('returns the transition of the property', () => {
    const value =
      'opacity 1s cubic-bezier(0, 0, 1, 1),\n    transform 2s linear';

    expect(parse(value, 'opacity')[0]).toBe(1000);
    expect(parse(value, 'transform')[0]).toBe(2000);
    expect(parse(value, 'height')[0]).toBe(0);
  });

  it.each([
    ['height 1s', 'ease'],
    ['height 1s ease-out', 'ease-out'],
    ['height 1s cubic-bezier(0, 0, 1, 1)', 'cubic-bezier(0, 0, 1, 1)'],
  ])('returns the timing function of %s', (value, expected) => {
    expect(parseTransition(value, 'height').timingFunction).toBe(expected);
  });

  it.each(['none', 'null', null, undefined, false])(
    'has no duration for %s',
    (value) => {
      expect(parse(value)[0]).toBe(0);
    },
  );
});
