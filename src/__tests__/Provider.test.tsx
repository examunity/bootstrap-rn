import React, { useContext } from 'react';
import { Dimensions } from 'react-native';
import { act } from 'react-test-renderer';
import Context from '../Context';
import ViewportContext from '../ViewportContext';
import render, { cleanup } from '../components/__tests__/render';

afterEach(cleanup);

it('only changes the viewport context when the viewport changes', () => {
  const contexts = new Set<unknown>();
  const viewports = new Set<unknown>();

  function Component() {
    contexts.add(useContext(Context));
    viewports.add(useContext(ViewportContext)?.viewport);

    return null;
  }

  const setWidth = (width: number) =>
    act(() =>
      Dimensions.set({
        window: { width, height: 800, scale: 1, fontScale: 1 },
      }),
    );

  setWidth(800);
  // Without modifiers, so that the default is used.
  render(<Component />);
  setWidth(400);

  expect([...viewports]).toEqual(['md', 'xs']);
  expect(contexts.size).toBe(1);
});
