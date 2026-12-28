import React from 'react';
import { Dimensions } from 'react-native';
import { act } from 'react-test-renderer';
import render, { cleanup } from '../../components/__tests__/render';
import useViewport from '../useViewport';

afterEach(cleanup);

const setWidth = (width: number) =>
  act(() =>
    Dimensions.set({ window: { width, height: 800, scale: 1, fontScale: 1 } }),
  );

beforeEach(() => setWidth(800));

it('is null before mounting, like on web', () => {
  const results: unknown[] = [];

  function Component() {
    results.push(useViewport());

    return null;
  }

  render(<Component />);
  setWidth(400);

  expect(results).toEqual([null, 'md', 'xs']);
});
