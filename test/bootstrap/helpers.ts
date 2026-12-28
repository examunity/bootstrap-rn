import { GRID_BREAKPOINTS, THEME_COLORS } from '../../src/theme/proxies';
import type { Viewport } from '../../src/types';
import type { Difference } from './types';

// Size of the window by viewport.
export const WIDTHS = {
  xs: 400,
  sm: 600,
  md: 800,
  lg: 1000,
  xl: 1300,
  xxl: 1500,
};
export const HEIGHT = 900;

export const sides = ['top', 'right', 'bottom', 'left'];

export const borderColors = sides.map((side) => `border-${side}-color`);

export const borderRadii = [
  'border-top-left-radius',
  'border-top-right-radius',
  'border-bottom-right-radius',
  'border-bottom-left-radius',
];

export const colors = Object.keys(
  THEME_COLORS,
) as (keyof typeof THEME_COLORS)[];

export const viewports = Object.keys(GRID_BREAKPOINTS) as Viewport[];

// All viewports with an infix, e.g. "sm" of "navbar-expand-sm".
export const breakpoints = viewports.filter(
  (viewport): viewport is Exclude<Viewport, 'xs'> => viewport !== 'xs',
);

// The viewport before the breakpoint, where it doesn't apply yet.
export const getPrevious = (viewport: Viewport) =>
  viewports[viewports.indexOf(viewport) - 1];

export const closeDifference: Difference = {
  property: 'background-image',
  part: /^close$/,
  mode: 'dark',
  reason:
    'React Native has no filter to invert the icon, so $btn-close-color is white in the dark theme.',
};

// Differences of React Native.
export const nativeDropdownDifference: Difference = {
  property: [
    'margin-top',
    'margin-right',
    'margin-left',
    'margin-bottom',
    'opacity',
  ],
  part: /^menu$/,
  reason:
    'The menu is positioned with JavaScript and hidden until it is measured.',
};

export const nativeInputDifference: Difference = {
  property: 'line-height',
  part: /^(input|single)$/,
  reason:
    'A line height moves the text of inputs on iOS, so it is only set for multiline inputs.',
};

export const nativeFloatingDifference: Difference = {
  property: ['color', 'line-height'],
  part: /^floating$/,
  reason: 'The first text of the element is the input instead of the label.',
};

export const nativeShadowDifference: Difference = {
  property: 'box-shadow',
  reason: 'Box shadows are only supported on web.',
};

export const focusRingDifference: Difference = {
  property: 'box-shadow',
  states: ['focus'],
  mode: 'dark',
  reason:
    'Bootstrap computes this color at build time, so its dark theme keeps the focus ring of the light theme.',
};

// Wraps in tooltips and popovers.
export const LONG_TEXT =
  'This is a long text that does not fit into a single line of the overlay.';
