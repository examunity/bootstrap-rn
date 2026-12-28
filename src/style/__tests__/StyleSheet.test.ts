import type StyleSheetType from '../StyleSheet';

let StyleSheet: typeof StyleSheetType;

// The active theme is module state, so each test gets its own module.
beforeEach(() => {
  jest.isolateModules(() => {
    // eslint-disable-next-line global-require, @typescript-eslint/no-var-requires
    StyleSheet = require('../StyleSheet').default;
  });
});

describe('StyleSheet', () => {
  it('fills sheets that were created before the theme was built', () => {
    const styles = StyleSheet.create({
      box: (t: object) => ({ color: (t as { primary: string }).primary }),
      plain: { opacity: 1 },
    });

    expect(styles).toEqual({});

    StyleSheet.build({ primary: 'blue' });

    expect(styles.box).toEqual({ color: 'blue' });
    expect(styles.plain).toEqual({ opacity: 1 });
    expect(Object.keys(styles)).toEqual(['box', 'plain']);
  });

  it('resolves sheets that are created after the theme was built', () => {
    StyleSheet.build({ primary: 'blue' });

    const styles = StyleSheet.create({
      box: (t: object) => ({ color: (t as { primary: string }).primary }),
    });

    expect(styles.box).toEqual({ color: 'blue' });
  });

  it('keeps functions as stateful styles', () => {
    const stateful = () => ({ opacity: 1 });

    StyleSheet.build({});

    expect(StyleSheet.create({ box: () => stateful as never }).box).toBe(
      stateful,
    );
  });

  it('switches themes and caches the styles of each theme', () => {
    const box = jest.fn((t: object) => ({
      color: (t as { primary: string }).primary,
    }));
    const styles = StyleSheet.create({ box });

    StyleSheet.build({ primary: 'blue' }, 'light');
    expect(styles.box).toEqual({ color: 'blue' });

    StyleSheet.build({ primary: 'navy' }, 'dark');
    expect(styles.box).toEqual({ color: 'navy' });
    expect(StyleSheet.value('primary')).toBe('navy');

    StyleSheet.build({ primary: 'blue' }, 'light');
    expect(styles.box).toEqual({ color: 'blue' });
    expect(box.mock.calls.map((call) => (call as unknown[])[1])).toEqual([
      'light',
      'dark',
    ]);
  });

  it('keeps the first theme of a key', () => {
    StyleSheet.build({ primary: 'blue' });
    StyleSheet.build({ primary: 'red' });

    expect(StyleSheet.value('primary')).toBe('blue');
  });

  it('provides absoluteFillObject independent of React Native', () => {
    expect(StyleSheet.absoluteFillObject).toEqual({
      position: 'absolute',
      top: 0,
      right: 0,
      bottom: 0,
      left: 0,
    });
  });

  it('throws if values are used before a theme was built', () => {
    expect(() => StyleSheet.value('primary')).toThrow('before initializing');
  });
});
