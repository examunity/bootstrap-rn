// Generated from Bootstrap v5.3.9 by "npm run generate-theme". Do not edit.
//
// Bootstrap is released under the MIT license.
// Copyright (c) 2011-2025 The Bootstrap Authors

import {
  SPACERS,
  POSITION_VALUES,
  BORDER_WIDTHS,
  FONT_SIZES,
  ZINDEX_LEVELS,
  UTILITIES_TEXT_EMPHASIS_COLORS,
  UTILITIES_BG_SUBTLE,
  UTILITIES_BORDER_SUBTLE,
} from './proxies';
import {
  UTILITIES_TEXT_COLORS,
  UTILITIES_BG_COLORS,
  UTILITIES_BORDER_COLORS,
  NEGATIVE_SPACERS,
} from './maps';
import type { ThemeVariables, StyleUtility } from '../../types';

const utilities: Record<string, StyleUtility> = {
  align: {
    property: 'vertical-align',
    class: 'align',
    values: { top: 'top', middle: 'middle', bottom: 'bottom' },
  },
  opacity: {
    property: 'opacity',
    values: { 0: '0', 25: '0.25', 50: '0.5', 75: '0.75', 100: '1' },
  },
  overflow: {
    property: 'overflow',
    values: { hidden: 'hidden', visible: 'visible', scroll: 'scroll' },
  },
  display: {
    responsive: true,
    print: true,
    property: 'display',
    class: 'd',
    values: { flex: 'flex', none: 'none' },
  },
  shadow: {
    property: 'box-shadow',
    class: 'shadow',
    values: {
      null: (t: ThemeVariables) => t['box-shadow'],
      sm: (t: ThemeVariables) => t['box-shadow-sm'],
      lg: (t: ThemeVariables) => t['box-shadow-lg'],
      none: 'none',
    },
  },
  position: {
    property: 'position',
    values: { relative: 'relative', absolute: 'absolute' },
  },
  top: { property: 'top', values: POSITION_VALUES },
  bottom: { property: 'bottom', values: POSITION_VALUES },
  start: { property: 'left', class: 'start', values: POSITION_VALUES },
  end: { property: 'right', class: 'end', values: POSITION_VALUES },
  translateMiddle: {
    property: 'transform',
    class: 'translate-middle',
    values: {
      null: `translate(-50%, -50%)`,
      x: `translateX(-50%)`,
      y: `translateY(-50%)`,
    },
  },
  border: {
    property: 'border',
    values: {
      null: (t: ThemeVariables) =>
        `${t['border-width']} ${t['border-style']} ${t['border-color']}`,
      0: '0',
    },
  },
  borderTop: {
    property: 'border-top',
    values: {
      null: (t: ThemeVariables) =>
        `${t['border-width']} ${t['border-style']} ${t['border-color']}`,
      0: '0',
    },
  },
  borderEnd: {
    property: 'border-right',
    class: 'border-end',
    values: {
      null: (t: ThemeVariables) =>
        `${t['border-width']} ${t['border-style']} ${t['border-color']}`,
      0: '0',
    },
  },
  borderBottom: {
    property: 'border-bottom',
    values: {
      null: (t: ThemeVariables) =>
        `${t['border-width']} ${t['border-style']} ${t['border-color']}`,
      0: '0',
    },
  },
  borderStart: {
    property: 'border-left',
    class: 'border-start',
    values: {
      null: (t: ThemeVariables) =>
        `${t['border-width']} ${t['border-style']} ${t['border-color']}`,
      0: '0',
    },
  },
  borderColor: {
    property: 'border-color',
    class: 'border',
    values: UTILITIES_BORDER_COLORS,
  },
  subtleBorderColor: {
    property: 'border-color',
    class: 'border',
    values: UTILITIES_BORDER_SUBTLE,
  },
  borderWidth: {
    property: 'border-width',
    class: 'border',
    values: BORDER_WIDTHS,
  },
  width: {
    property: 'width',
    class: 'w',
    values: { 25: '25%', 50: '50%', 75: '75%', 100: '100%', auto: 'auto' },
  },
  maxWidth: { property: 'max-width', class: 'mw', values: { 100: '100%' } },
  viewportWidth: { property: 'width', class: 'vw', values: { 100: '100vw' } },
  minViewportWidth: {
    property: 'min-width',
    class: 'min-vw',
    values: { 100: '100vw' },
  },
  height: {
    property: 'height',
    class: 'h',
    values: { 25: '25%', 50: '50%', 75: '75%', 100: '100%', auto: 'auto' },
  },
  maxHeight: { property: 'max-height', class: 'mh', values: { 100: '100%' } },
  viewportHeight: { property: 'height', class: 'vh', values: { 100: '100vh' } },
  minViewportHeight: {
    property: 'min-height',
    class: 'min-vh',
    values: { 100: '100vh' },
  },
  flex: { responsive: true, property: 'flex', values: { fill: `1 1 auto` } },
  flexDirection: {
    responsive: true,
    property: 'flex-direction',
    class: 'flex',
    values: {
      row: 'row',
      column: 'column',
      'row-reverse': 'row-reverse',
      'column-reverse': 'column-reverse',
    },
  },
  flexGrow: {
    responsive: true,
    property: 'flex-grow',
    class: 'flex',
    values: { 'grow-0': '0', 'grow-1': '1' },
  },
  flexShrink: {
    responsive: true,
    property: 'flex-shrink',
    class: 'flex',
    values: { 'shrink-0': '0', 'shrink-1': '1' },
  },
  flexWrap: {
    responsive: true,
    property: 'flex-wrap',
    class: 'flex',
    values: { wrap: 'wrap', nowrap: 'nowrap', 'wrap-reverse': 'wrap-reverse' },
  },
  justifyContent: {
    responsive: true,
    property: 'justify-content',
    values: {
      start: 'flex-start',
      end: 'flex-end',
      center: 'center',
      between: 'space-between',
      around: 'space-around',
      evenly: 'space-evenly',
    },
  },
  alignItems: {
    responsive: true,
    property: 'align-items',
    values: {
      start: 'flex-start',
      end: 'flex-end',
      center: 'center',
      baseline: 'baseline',
      stretch: 'stretch',
    },
  },
  alignContent: {
    responsive: true,
    property: 'align-content',
    values: {
      start: 'flex-start',
      end: 'flex-end',
      center: 'center',
      between: 'space-between',
      around: 'space-around',
      stretch: 'stretch',
    },
  },
  alignSelf: {
    responsive: true,
    property: 'align-self',
    values: {
      auto: 'auto',
      start: 'flex-start',
      end: 'flex-end',
      center: 'center',
      baseline: 'baseline',
      stretch: 'stretch',
    },
  },
  margin: {
    responsive: true,
    property: 'margin',
    class: 'm',
    values: { ...SPACERS, auto: 'auto' },
  },
  marginX: {
    responsive: true,
    property: 'margin-horizontal',
    class: 'mx',
    values: { ...SPACERS, auto: 'auto' },
  },
  marginY: {
    responsive: true,
    property: 'margin-vertical',
    class: 'my',
    values: { ...SPACERS, auto: 'auto' },
  },
  marginTop: {
    responsive: true,
    property: 'margin-top',
    class: 'mt',
    values: { ...SPACERS, auto: 'auto' },
  },
  marginEnd: {
    responsive: true,
    property: 'margin-right',
    class: 'me',
    values: { ...SPACERS, auto: 'auto' },
  },
  marginBottom: {
    responsive: true,
    property: 'margin-bottom',
    class: 'mb',
    values: { ...SPACERS, auto: 'auto' },
  },
  marginStart: {
    responsive: true,
    property: 'margin-left',
    class: 'ms',
    values: { ...SPACERS, auto: 'auto' },
  },
  negativeMargin: {
    responsive: true,
    property: 'margin',
    class: 'm',
    values: NEGATIVE_SPACERS,
  },
  negativeMarginX: {
    responsive: true,
    property: 'margin-horizontal',
    class: 'mx',
    values: NEGATIVE_SPACERS,
  },
  negativeMarginY: {
    responsive: true,
    property: 'margin-vertical',
    class: 'my',
    values: NEGATIVE_SPACERS,
  },
  negativeMarginTop: {
    responsive: true,
    property: 'margin-top',
    class: 'mt',
    values: NEGATIVE_SPACERS,
  },
  negativeMarginEnd: {
    responsive: true,
    property: 'margin-right',
    class: 'me',
    values: NEGATIVE_SPACERS,
  },
  negativeMarginBottom: {
    responsive: true,
    property: 'margin-bottom',
    class: 'mb',
    values: NEGATIVE_SPACERS,
  },
  negativeMarginStart: {
    responsive: true,
    property: 'margin-left',
    class: 'ms',
    values: NEGATIVE_SPACERS,
  },
  padding: {
    responsive: true,
    property: 'padding',
    class: 'p',
    values: SPACERS,
  },
  paddingX: {
    responsive: true,
    property: 'padding-horizontal',
    class: 'px',
    values: SPACERS,
  },
  paddingY: {
    responsive: true,
    property: 'padding-vertical',
    class: 'py',
    values: SPACERS,
  },
  paddingTop: {
    responsive: true,
    property: 'padding-top',
    class: 'pt',
    values: SPACERS,
  },
  paddingEnd: {
    responsive: true,
    property: 'padding-right',
    class: 'pe',
    values: SPACERS,
  },
  paddingBottom: {
    responsive: true,
    property: 'padding-bottom',
    class: 'pb',
    values: SPACERS,
  },
  paddingStart: {
    responsive: true,
    property: 'padding-left',
    class: 'ps',
    values: SPACERS,
  },
  gap: { responsive: true, property: 'gap', class: 'gap', values: SPACERS },
  rowGap: {
    responsive: true,
    property: 'row-gap',
    class: 'row-gap',
    values: SPACERS,
  },
  columnGap: {
    responsive: true,
    property: 'column-gap',
    class: 'column-gap',
    values: SPACERS,
  },
  fontFamily: {
    property: 'font-family',
    class: 'font',
    values: { monospace: (t: ThemeVariables) => t['font-family-monospace'] },
  },
  fontSize: {
    rfs: true,
    property: 'font-size',
    class: 'fs',
    values: FONT_SIZES,
  },
  fontStyle: {
    property: 'font-style',
    class: 'fst',
    values: { italic: 'italic', normal: 'normal' },
  },
  fontWeight: {
    property: 'font-weight',
    class: 'fw',
    values: {
      lighter: (t: ThemeVariables) => t['font-weight-lighter'],
      light: (t: ThemeVariables) => t['font-weight-light'],
      normal: (t: ThemeVariables) => t['font-weight-normal'],
      medium: (t: ThemeVariables) => t['font-weight-medium'],
      semibold: (t: ThemeVariables) => t['font-weight-semibold'],
      bold: (t: ThemeVariables) => t['font-weight-bold'],
      bolder: (t: ThemeVariables) => t['font-weight-bolder'],
    },
  },
  lineHeight: {
    property: 'line-height',
    class: 'lh',
    values: {
      1: (t: ThemeVariables) => t['font-size-base'],
      sm: (t: ThemeVariables) =>
        `${t['font-size-base']} * ${t['line-height-sm']}`,
      base: (t: ThemeVariables) =>
        `${t['font-size-base']} * ${t['line-height-base']}`,
      lg: (t: ThemeVariables) =>
        `${t['font-size-base']} * ${t['line-height-lg']}`,
    },
  },
  textAlign: {
    responsive: true,
    property: 'text-align',
    class: 'text',
    values: { start: 'left', end: 'right', center: 'center' },
  },
  textDecoration: {
    property: 'text-decoration',
    values: {
      none: 'none',
      underline: 'underline',
      'line-through': 'line-through',
    },
  },
  textTransform: {
    property: 'text-transform',
    class: 'text',
    values: {
      lowercase: 'lowercase',
      uppercase: 'uppercase',
      capitalize: 'capitalize',
    },
  },
  color: {
    property: 'color',
    class: 'text',
    values: {
      ...UTILITIES_TEXT_COLORS,
      muted: (t: ThemeVariables) => t['body-secondary-color'],
      'black-50': (t: ThemeVariables) => `rgba(${t.black}, 0.5)`,
      'white-50': (t: ThemeVariables) => `rgba(${t.white}, 0.5)`,
      'body-secondary': (t: ThemeVariables) => t['body-secondary-color'],
      'body-tertiary': (t: ThemeVariables) => t['body-tertiary-color'],
      'body-emphasis': (t: ThemeVariables) => t['body-emphasis-color'],
    },
  },
  textOpacity: {
    property: 'opacity',
    class: 'text-opacity',
    values: { 25: '0.25', 50: '0.5', 75: '0.75', 100: '1' },
  },
  textColor: {
    property: 'color',
    class: 'text',
    values: UTILITIES_TEXT_EMPHASIS_COLORS,
  },
  backgroundColor: {
    property: 'background-color',
    class: 'bg',
    values: {
      ...UTILITIES_BG_COLORS,
      transparent: 'transparent',
      'body-secondary': (t: ThemeVariables) => t['body-secondary-bg'],
      'body-tertiary': (t: ThemeVariables) => t['body-tertiary-bg'],
    },
  },
  bgOpacity: {
    property: 'opacity',
    class: 'bg-opacity',
    values: { 10: '0.1', 25: '0.25', 50: '0.5', 75: '0.75', 100: '1' },
  },
  subtleBackgroundColor: {
    property: 'background-color',
    class: 'bg',
    values: UTILITIES_BG_SUBTLE,
  },
  userSelect: {
    property: 'user-select',
    values: { all: 'all', auto: 'auto', none: 'none' },
  },
  pointerEvents: {
    property: 'pointer-events',
    class: 'pe',
    values: { none: 'none', auto: 'auto' },
  },
  rounded: {
    property: 'border-radius',
    class: 'rounded',
    values: {
      null: (t: ThemeVariables) => t['border-radius'],
      0: '0',
      1: (t: ThemeVariables) => t['border-radius-sm'],
      2: (t: ThemeVariables) => t['border-radius'],
      3: (t: ThemeVariables) => t['border-radius-lg'],
      4: (t: ThemeVariables) => t['border-radius-xl'],
      5: (t: ThemeVariables) => t['border-radius-xxl'],
      circle: '500px',
      pill: (t: ThemeVariables) => t['border-radius-pill'],
    },
  },
  roundedTop: {
    property: ['border-top-left-radius', 'border-top-right-radius'],
    class: 'rounded-top',
    values: {
      null: (t: ThemeVariables) => t['border-radius'],
      0: '0',
      1: (t: ThemeVariables) => t['border-radius-sm'],
      2: (t: ThemeVariables) => t['border-radius'],
      3: (t: ThemeVariables) => t['border-radius-lg'],
      4: (t: ThemeVariables) => t['border-radius-xl'],
      5: (t: ThemeVariables) => t['border-radius-xxl'],
      circle: '500px',
      pill: (t: ThemeVariables) => t['border-radius-pill'],
    },
  },
  roundedEnd: {
    property: ['border-top-right-radius', 'border-bottom-right-radius'],
    class: 'rounded-end',
    values: {
      null: (t: ThemeVariables) => t['border-radius'],
      0: '0',
      1: (t: ThemeVariables) => t['border-radius-sm'],
      2: (t: ThemeVariables) => t['border-radius'],
      3: (t: ThemeVariables) => t['border-radius-lg'],
      4: (t: ThemeVariables) => t['border-radius-xl'],
      5: (t: ThemeVariables) => t['border-radius-xxl'],
      circle: '500px',
      pill: (t: ThemeVariables) => t['border-radius-pill'],
    },
  },
  roundedBottom: {
    property: ['border-bottom-right-radius', 'border-bottom-left-radius'],
    class: 'rounded-bottom',
    values: {
      null: (t: ThemeVariables) => t['border-radius'],
      0: '0',
      1: (t: ThemeVariables) => t['border-radius-sm'],
      2: (t: ThemeVariables) => t['border-radius'],
      3: (t: ThemeVariables) => t['border-radius-lg'],
      4: (t: ThemeVariables) => t['border-radius-xl'],
      5: (t: ThemeVariables) => t['border-radius-xxl'],
      circle: '500px',
      pill: (t: ThemeVariables) => t['border-radius-pill'],
    },
  },
  roundedStart: {
    property: ['border-bottom-left-radius', 'border-top-left-radius'],
    class: 'rounded-start',
    values: {
      null: (t: ThemeVariables) => t['border-radius'],
      0: '0',
      1: (t: ThemeVariables) => t['border-radius-sm'],
      2: (t: ThemeVariables) => t['border-radius'],
      3: (t: ThemeVariables) => t['border-radius-lg'],
      4: (t: ThemeVariables) => t['border-radius-xl'],
      5: (t: ThemeVariables) => t['border-radius-xxl'],
      circle: '500px',
      pill: (t: ThemeVariables) => t['border-radius-pill'],
    },
  },
  zIndex: { property: 'z-index', class: 'z', values: ZINDEX_LEVELS },
};

export default utilities;
