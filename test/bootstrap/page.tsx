// Renders the cases with react-native-web in the browser.
// eslint-disable-next-line import/order
import { definedStyles, usedStyles } from './trackStyles';
import React from 'react';
import { createRoot } from 'react-dom/client';
import {
  Body,
  makeTheme,
  makeUtilities,
  PortalHost,
  Provider,
  StyleSheet,
  View,
} from '../../src';
import caseFiles from './cases';
import scenes from './transitions';
import type { Case, Mode } from './types';

const styles = {
  inline: { flexDirection: 'row', alignItems: 'flex-start' } as const,
};

const nextFrame = () =>
  new Promise((resolve) => {
    requestAnimationFrame(() => setTimeout(resolve));
  });

let render: (item: Case | null) => Promise<void>;

const api = {
  init(mode: Mode) {
    StyleSheet.build(makeTheme(undefined, { mode }), mode);

    const utilities = StyleSheet.create(makeUtilities({}));
    const container = document.getElementById('app') as HTMLElement;
    const root = createRoot(container);

    render = async (item) => {
      const element = (
        <View
          id="root"
          key={item?.name}
          style={item?.inline ? styles.inline : undefined}
        >
          {item?.element}
        </View>
      );

      root.render(
        <Provider utilities={utilities}>
          {item?.outsideBody ? element : <Body>{element}</Body>}
          <PortalHost />
        </Provider>,
      );
      await nextFrame();
      await nextFrame();
    };
  },
  getCases(file: string) {
    const { cases, differences = [] } = caseFiles[file];

    // Elements and regular expressions can't be passed to the test.
    return {
      cases: cases.map((item) => ({ ...item, element: undefined })),
      differences: differences.map((entry) => ({
        ...entry,
        cases: entry.cases?.source,
        part: entry.part?.source,
      })),
    };
  },
  async render(file: string, name: string) {
    // Unmount the previous case, so that no state is kept.
    await render(null);
    await render(
      caseFiles[file].cases.find((item) => item.name === name) as Case,
    );
  },
  async renderScene(name: string) {
    await render(null);
    await render({ name, html: '', element: scenes[name] });
  },
  getStyleKeys() {
    return { defined: [...definedStyles], used: [...usedStyles] };
  },
};

export type PageApi = typeof api;

(window as unknown as { api: PageApi }).api = api;
