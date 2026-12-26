import type React from 'react';
import type { Viewport } from '../../src/types';

export type Mode = 'light' | 'dark';

export type State = 'default' | 'hover' | 'focus' | 'active';

// The same component in Bootstrap and bootstrap-rn. The elements to compare
// have the same data-testid (html) and testID (element). The text styles are
// taken from the first text inside of it.
//
// Pseudo-elements are named with data-testid-before and data-testid-after.
// Views without a testID are named by the path in "parts", e.g. "arrow/0" for
// the first child of the element with the testID "arrow" ("-1" is the previous
// sibling).
export type Case = {
  name: string;
  html: string;
  element: React.ReactElement;
  parts?: Record<string, string>;
  // Paths that are different in React Native.
  nativeParts?: Record<string, string>;
  // Compares only these properties of an element.
  properties?: Record<string, string[]>;
  // States of the first element with a test id, in addition to the default.
  states?: Exclude<State, 'default'>[];
  viewports?: Viewport[];
  // Shrinks the elements to their content, e.g. for buttons.
  inline?: boolean;
  // Renders the element outside of Body, like the overlays in an app.
  outsideBody?: boolean;
  // Cases that can't be rendered by the native test, with the reason.
  skipNative?: string;
};

// An accepted difference to Bootstrap. The tests fail if it doesn't occur, so
// that outdated entries are removed.
export type Difference = {
  property: string | string[];
  reason: string;
  cases?: RegExp;
  part?: RegExp;
  states?: State[];
  mode?: Mode;
};

export type CaseFile = {
  cases: Case[];
  differences?: Difference[];
  nativeDifferences?: Difference[];
};

export type Styles = Record<string, string>;

// Styles by name of the element.
export type Measurement = Record<string, Styles>;

// Measurements by "case", "case:hover", "case@md" or "case@md:hover".
export type Measurements = Record<string, Measurement>;
