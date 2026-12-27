import React from 'react';
import { Dimensions, StyleSheet as BaseStyleSheet } from 'react-native';
import { act } from 'react-test-renderer';
import css from '../../style/css';
import StyleSheet from '../../style/StyleSheet';
import type { BaseStyle, MediaHandler } from '../../types';
import render, { cleanup } from '../../components/__tests__/render';
import useMedia from '../useMedia';
import useStyle from '../useStyle';
import useViewport from '../useViewport';

afterEach(cleanup);

const setWidth = (width: number) =>
  act(() =>
    Dimensions.set({ window: { width, height: 800, scale: 1, fontScale: 1 } }),
  );

beforeEach(() => setWidth(800));

const isUp = (media: MediaHandler) => {
  try {
    return media.up('md');
  } catch {
    return 'throws';
  }
};

it('can not be used before mounting, like on web', () => {
  const results: unknown[] = [];

  function Component() {
    results.push([useViewport(), isUp(useMedia())]);

    return null;
  }

  render(<Component />);
  setWidth(400);

  expect(results).toEqual([
    [null, 'throws'],
    ['md', true],
    ['xs', false],
  ]);
});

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
  const results: unknown[] = [];

  function Component() {
    const resolveStyle = useStyle<BaseStyle>(style);

    results.push(BaseStyleSheet.flatten(resolveStyle() as never));

    return null;
  }

  render(<Component />);

  expect(results[0]).toEqual({ opacity: 1 });

  setWidth(400);

  expect(results.at(-1)).toEqual({ opacity: 0 });
});
