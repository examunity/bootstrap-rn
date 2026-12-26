import React from 'react';
import { Dimensions, Pressable } from 'react-native';
import { act, create } from 'react-test-renderer';
import type { ReactTestRenderer } from 'react-test-renderer';
import {
  Body,
  makeTheme,
  makeUtilities,
  PortalHost,
  Provider,
  StyleSheet,
} from '../../src';
import caseFiles from './cases';
import {
  checkDifferences,
  compare,
  getLabel,
  LAYOUT_PROPERTIES,
} from './compare';
import { readStyles } from './fixtures';
import { HEIGHT, WIDTHS } from './helpers';
import measureNative from './measureNative';
import type { Case, Measurement, State } from './types';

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

const setWindow = (width: number) => {
  const size = { width, height: HEIGHT, scale: 1, fontScale: 1 };
  Dimensions.set({ window: size, screen: size });
};

const render = (item: Case, utilities: object) => {
  let renderer: ReactTestRenderer | undefined;

  act(() => {
    renderer = create(
      <Provider utilities={utilities as Record<string, object>}>
        {item.outsideBody ? item.element : <Body>{item.element}</Body>}
        <PortalHost />
      </Provider>,
    );
  });

  return renderer as ReactTestRenderer;
};

const EVENTS = {
  hover: ['onHoverIn', 'onHoverOut'],
  active: ['onPressIn', 'onPressOut'],
} as const;

// The component is wrapped with memo, but the elements have the inner type.
const PressableType = (Pressable as unknown as { type: React.ComponentType })
  .type;

// Texts and views have no states on native.
const STATELESS = /^(a$|alert-link|link-|page-link$|pagination$|table-active)/;

// The focus ring is only visible on web.
const hasState = (state: State): state is keyof typeof EVENTS =>
  state in EVENTS;

// Icons are elements instead of backgrounds. Automatic margins and percentages
// are resolved by the browser, so they can't be compared.
const isIgnored = (actual: Measurement) => (property: string, part: string) => {
  const value = actual[part]?.[property];

  return (
    LAYOUT_PROPERTIES.includes(property) ||
    property.startsWith('background-image') ||
    /^background-(position|repeat|size)/.test(property) ||
    // e.g. margin: auto, width: 50%, 100vw and percentages in transforms
    /auto|%|v[wh]|object/.test(value ?? '')
  );
};

describe.each(['light', 'dark'] as const)('%s theme', (mode) => {
  let utilities: object;

  beforeAll(() => {
    setWindow(WIDTHS.xl);
    StyleSheet.build(makeTheme(undefined, { mode }), mode);
    utilities = StyleSheet.create(makeUtilities({}));
  });

  it.each(Object.keys(caseFiles))('%s', (file) => {
    const { cases, differences, nativeDifferences = [] } = caseFiles[file];
    const styles = readStyles(file, mode);

    const results = cases
      .filter((item) => !item.skipNative)
      .flatMap((item) =>
        (item.viewports ?? [undefined]).flatMap((viewport) => {
          setWindow(WIDTHS[viewport ?? 'xl']);

          const renderer = render(item, utilities);

          const result = (['default', ...(item.states ?? [])] as State[])
            .filter((state) => state === 'default' || hasState(state))
            .flatMap((state) => {
              const events = hasState(state) ? EVENTS[state] : null;
              const pressable = renderer.root.findAllByType(PressableType)[0];

              if (events && !pressable) {
                expect(item.name).toMatch(STATELESS);
                return [];
              }

              if (events) {
                act(() => pressable.props[events[0]]?.({}));
              }

              const label = getLabel(item.name, viewport, state);
              const actual = measureNative(renderer, item);

              if (events) {
                act(() => pressable.props[events[1]]?.({}));
              }

              return compare({
                item,
                label,
                state,
                expected: styles?.[label] ?? {},
                actual,
                ignore: isIgnored(actual),
              });
            });

          act(() => renderer.unmount());

          return result;
        }),
      );

    expect(
      checkDifferences(results, nativeDifferences, mode, differences),
    ).toEqual([]);
  });
});
