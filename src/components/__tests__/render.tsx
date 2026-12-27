import React from 'react';
import { AccessibilityInfo, Pressable } from 'react-native';
import { act, create } from 'react-test-renderer';
import type { ReactTestInstance, ReactTestRenderer } from 'react-test-renderer';
import makeTheme from '../../style/makeTheme';
import makeUtilities from '../../style/makeUtilities';
import StyleSheet from '../../style/StyleSheet';
import Provider from '../../Provider';

// The insets are unknown without a device and nothing would be rendered.
jest.mock('react-native-safe-area-context', () => {
  const actual = jest.requireActual('react-native-safe-area-context');
  const { createElement } = jest.requireActual('react');

  return {
    ...actual,
    SafeAreaProvider: (props: object) =>
      createElement(actual.SafeAreaProvider, {
        ...props,
        initialMetrics: {
          frame: { x: 0, y: 0, width: 0, height: 0 },
          insets: { top: 0, right: 0, bottom: 0, left: 0 },
        },
      }),
  };
});

StyleSheet.build(makeTheme(), 'light');

const utilities = StyleSheet.create(makeUtilities({}));

// The component is wrapped with memo, but the elements have the inner type.
const PressableType = (Pressable as unknown as { type: React.ComponentType })
  .type;

const renderers: ReactTestRenderer[] = [];

const wrap = (element: React.ReactElement) => (
  <Provider utilities={utilities}>{element}</Provider>
);

export default function render(element: React.ReactElement) {
  let renderer: ReactTestRenderer | undefined;

  act(() => {
    renderer = create(wrap(element));
  });

  const { root, update } = renderer as ReactTestRenderer;
  renderers.push(renderer as ReactTestRenderer);

  return {
    root,
    update: (nextElement: React.ReactElement) =>
      act(() => update(wrap(nextElement))),
    // All texts in the order of the elements.
    getTexts: () =>
      root
        .findAll((node) => (node.type as unknown) === 'Text')
        .map((node) =>
          node.children.filter((child) => typeof child === 'string').join(''),
        )
        .filter((text) => text !== ''),
    getPressable: (match: (node: ReactTestInstance) => boolean) =>
      root.findAllByType(PressableType).find(match) as ReactTestInstance,
  };
}

export const press = (element: ReactTestInstance) =>
  act(() => element.props.onPress({}));

// Uses fake timers, so that transitions can be finished with wait.
export const mockTransitions = () => {
  jest.useFakeTimers();
  // Never resolves, as it would update the state outside of act.
  jest
    .spyOn(AccessibilityInfo, 'isReduceMotionEnabled')
    .mockReturnValue(new Promise(() => {}));
};

export const wait = (time: number) =>
  act(() => {
    jest.advanceTimersByTime(time);
  });

export const cleanup = () => {
  act(() => renderers.splice(0).forEach((renderer) => renderer.unmount()));
};
