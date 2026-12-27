import React, { useState } from 'react';
import { Dimensions } from 'react-native';
import { act } from 'react-test-renderer';
import Breakpoint from '../Breakpoint';
import type { BreakpointProps } from '../Breakpoint';
import Text from '../Text';
import render, { cleanup } from './render';

afterEach(cleanup);

const widths = { xs: 400, sm: 600, md: 800, lg: 1000, xl: 1300, xxl: 1500 };

const setViewport = (viewport: keyof typeof widths) =>
  act(() =>
    Dimensions.set({
      window: { width: widths[viewport], height: 800, scale: 1, fontScale: 1 },
    }),
  );

// Every mount gets the next number.
let mounts = 0;

beforeEach(() => {
  mounts = 0;
});

function Child() {
  const [id] = useState(() => {
    mounts += 1;

    return mounts;
  });

  return <Text>{`mount ${id}`}</Text>;
}

it.each([
  [{ up: 'md' }, ['md', 'lg', 'xl', 'xxl']],
  [{ up: 'xs' }, ['xs', 'sm', 'md', 'lg', 'xl', 'xxl']],
  [{ down: 'md' }, ['xs', 'sm']],
  [{ only: 'md' }, ['md']],
  [{ only: 'xxl' }, ['xxl']],
  [{ between: ['sm', 'lg'] }, ['sm', 'md']],
] as [BreakpointProps, string[]][])(
  'only mounts children in the range %j',
  (range, expected) => {
    const viewports = Object.keys(widths) as (keyof typeof widths)[];

    expect(
      viewports.filter((viewport) => {
        setViewport(viewport);

        return (
          render(
            <Breakpoint {...range}>
              <Child />
            </Breakpoint>,
          ).getTexts().length > 0
        );
      }),
    ).toEqual(expected);
  },
);

it('mounts children once they are visible and keeps them mounted', () => {
  setViewport('xs');

  const { getTexts } = render(
    <Breakpoint up="md">
      <Child />
    </Breakpoint>,
  );

  expect(getTexts()).toEqual([]);

  setViewport('md');
  expect(getTexts()).toEqual(['mount 1']);

  setViewport('xs');
  expect(getTexts()).toEqual(['mount 1']);

  setViewport('md');
  expect(getTexts()).toEqual(['mount 1']);
});
