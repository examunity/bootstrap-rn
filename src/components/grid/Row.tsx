import React, { useMemo } from 'react';
import StyleSheet from '../../style/StyleSheet';
import css from '../../style/css';
import View, { ViewProps, ViewRef } from '../View';
import { getStyles, each } from '../../utils';
import { GRID_BREAKPOINTS } from '../../theme/proxies';
import { GUTTERS } from '../../theme/maps';
import { infix } from '../../theme/breakpoints';
import RowContext from './RowContext';
import {
  Breakpoint,
  BreakpointProps,
  splitBreakpointProps,
} from './breakpointProps';

type Gutter = keyof typeof GUTTERS;

// All props exist for each breakpoint, e.g. cols, colsSm, colsMd, ...
export interface RowProps
  extends
    ViewProps,
    // Number of columns per row (1 to 6).
    BreakpointProps<'cols', 'auto' | number>,
    BreakpointProps<'gutter' | 'gutterX' | 'gutterY', Gutter> {}

const NAMES = ['cols', 'gutter', 'gutterX', 'gutterY'] as const;

const styles = StyleSheet.create({
  '.row': css`
    display: flex;
    flex-direction: row; // added for bootstrap-rn
    flex-wrap: wrap;
    align-content: stretch; // added for bootstrap-rn
    margin-top: 0;
    margin-right: -0.5 * $grid-gutter-width;
    margin-left: -0.5 * $grid-gutter-width;
  `,
  ...each(GRID_BREAKPOINTS, (breakpoint) =>
    each(GUTTERS, (key, value) => ({
      [`.gx${infix(breakpoint)}-${String(key)}`]: css`
        @include media-breakpoint-up(${breakpoint}) {
          margin-right: -0.5 * ${value};
          margin-left: -0.5 * ${value};
        }
      `,
      [`.gy${infix(breakpoint)}-${String(key)}`]: css`
        @include media-breakpoint-up(${breakpoint}) {
          margin-top: -1 * ${value};
        }
      `,
    })),
  ),
});

function Row(props: RowProps & React.RefAttributes<ViewRef>) {
  const { rest, values } = splitBreakpointProps(props, NAMES);
  const { ref, children, style, ...elementProps } = rest;

  const classes = getStyles(styles, [
    '.row',
    ...(Object.keys(GRID_BREAKPOINTS) as Breakpoint[]).flatMap((breakpoint) => {
      const gutterX = values.gutterX[breakpoint] ?? values.gutter[breakpoint];
      const gutterY = values.gutterY[breakpoint] ?? values.gutter[breakpoint];

      return [
        gutterX !== undefined && `.gx${infix(breakpoint)}-${gutterX}`,
        gutterY !== undefined && `.gy${infix(breakpoint)}-${gutterY}`,
      ];
    }),
  ]);

  // The columns are only rendered again if a value changed.
  const contextValue = useMemo(() => values, [JSON.stringify(values)]);

  return (
    <View {...elementProps} ref={ref} style={[classes, style]}>
      <RowContext.Provider value={contextValue}>{children}</RowContext.Provider>
    </View>
  );
}

export default Row;
