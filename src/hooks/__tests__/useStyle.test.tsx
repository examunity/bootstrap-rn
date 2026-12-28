import React from 'react';
import { Dimensions, StyleSheet as BaseStyleSheet } from 'react-native';
import { act, create } from 'react-test-renderer';
import type { ReactTestRenderer } from 'react-test-renderer';
import Context from '../../Context';
import type { BootstrapRNContextType } from '../../Context';
import StyleSheet from '../../style/StyleSheet';
import css from '../../style/css';
import makeTheme from '../../style/makeTheme';
import ViewportContext from '../../ViewportContext';
import { createMediaHandler } from '../../style/media';
import type { BaseStyle, MediaHandler } from '../../types';
import renderWithProvider, { cleanup } from '../../components/__tests__/render';
import useStyle from '../useStyle';

const utilities = StyleSheet.create({
  'bg-body': css`
    background-color: $body-bg;
  `,
});

const results: unknown[] = [];

function Component({ styleName }: { styleName: string }) {
  const resolveStyle = useStyle<BaseStyle>({ opacity: 1 }, styleName);

  results.push(resolveStyle());

  return null;
}

const render = (styleName: string) => (
  <Context.Provider value={{ utilities } as unknown as BootstrapRNContextType}>
    <ViewportContext.Provider
      value={{
        viewport: 'xs',
        media: createMediaHandler('xs'),
        mounted: true,
      }}
    >
      <Component styleName={styleName} />
    </ViewportContext.Provider>
  </Context.Provider>
);

afterEach(cleanup);

beforeEach(() => {
  results.length = 0;
  StyleSheet.build(makeTheme(), 'light');
});

it('uses the utilities of the active theme', () => {
  let renderer: ReactTestRenderer | undefined;

  act(() => {
    renderer = create(render('bg-body'));
  });

  StyleSheet.build(makeTheme(undefined, { mode: 'dark' }), 'dark');

  act(() => renderer?.update(render('bg-body')));

  expect(results).toEqual([
    [{ opacity: 1 }, { backgroundColor: '#fff' }],
    [{ opacity: 1 }, { backgroundColor: '#212529' }],
  ]);
});

it('warns about unknown utilities', () => {
  const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});

  act(() => {
    create(render('unknown bg-body'));
  });

  expect(warn).toHaveBeenCalledWith('Unknown utility style "unknown".');
  expect(results).toEqual([[{ opacity: 1 }, { backgroundColor: '#fff' }]]);
});

const setWidth = (width: number) =>
  act(() =>
    Dimensions.set({ window: { width, height: 800, scale: 1, fontScale: 1 } }),
  );

const styles = StyleSheet.create({
  element: css`
    opacity: 0;
    @include media-breakpoint-up(md) {
      opacity: 1;
    }
  `,
});

it.each([
  ['css', styles.element],
  [
    'custom function',
    ({ media }: { media: MediaHandler }) => ({
      opacity: media.up('md') ? 1 : 0,
    }),
  ],
])('resolves a %s style from the first render on', (_name, style) => {
  function ResponsiveComponent() {
    const resolveStyle = useStyle<BaseStyle>(style);

    results.push(BaseStyleSheet.flatten(resolveStyle() as never));

    return null;
  }

  setWidth(800);
  renderWithProvider(<ResponsiveComponent />);

  expect(results[0]).toEqual({ opacity: 1 });

  setWidth(400);

  expect(results.at(-1)).toEqual({ opacity: 0 });
});
