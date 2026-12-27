import React from 'react';
import { act, create } from 'react-test-renderer';
import type { ReactTestRenderer } from 'react-test-renderer';
import Context from '../../Context';
import type { BootstrapRNContextType } from '../../Context';
import ViewportContext from '../../ViewportContext';
import css from '../../style/css';
import makeTheme from '../../style/makeTheme';
import { createMediaHandler } from '../../style/media';
import StyleSheet from '../../style/StyleSheet';
import type {
  BaseStyle,
  ExtendedStyle,
  MediaHandler,
  Viewport,
} from '../../types';
import useStyle from '../useStyle';

// Set by the preset of react-native in the native tests.
Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });

StyleSheet.build(makeTheme(), 'light');

const styles = StyleSheet.create({
  element: css`
    @include media-breakpoint-up(md) {
      opacity: 1;
    }
  `,
});

const context = { utilities: {} } as unknown as BootstrapRNContextType;

// Returns the resolved styles of all renders: before mounting (unknown
// viewport), after mounting and after the viewport changed.
const setup = (style: ExtendedStyle) => {
  const results: unknown[] = [];

  function Component() {
    results.push(useStyle<BaseStyle>(style)());

    return null;
  }

  // The same element, so that it is only rendered again by its contexts.
  const element = <Component />;

  const wrap = (viewport: Viewport | null) => (
    <Context.Provider value={context}>
      <ViewportContext.Provider
        value={{
          viewport,
          media: createMediaHandler(viewport),
          mounted: viewport !== null,
        }}
      >
        {element}
      </ViewportContext.Provider>
    </Context.Provider>
  );

  let renderer: ReactTestRenderer | undefined;

  act(() => {
    renderer = create(wrap(null));
  });
  act(() => renderer?.update(wrap('md')));
  act(() => renderer?.update(wrap('xs')));

  return results;
};

it('does not render again when the viewport changes', () => {
  expect(setup(styles.element)).toHaveLength(1);
});

it('renders custom functions again when the viewport changes', () => {
  const style = ({ media }: { media: MediaHandler }) => {
    try {
      return { opacity: media.up('md') ? 1 : 0 };
    } catch {
      return { opacity: 0.5 };
    }
  };

  expect(setup(style)).toEqual([
    [{ opacity: 0.5 }],
    [{ opacity: 1 }],
    [{ opacity: 0 }],
  ]);
});
