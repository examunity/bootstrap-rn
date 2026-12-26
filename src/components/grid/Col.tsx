import React, { useContext } from 'react';
import StyleSheet from '../../style/StyleSheet';
import css from '../../style/css';
import View, { ViewProps, ViewRef } from '../View';
import {
  GRID_BREAKPOINTS,
  GRID_COLUMNS,
  GRID_ROW_COLUMNS,
} from '../../theme/proxies';
import { GUTTERS } from '../../theme/maps';
import { infix } from '../../theme/breakpoints';
import { getStyles, each, makeArray, normalize } from '../../utils';
import RowContext from './RowContext';
import {
  Breakpoint,
  BreakpointProps,
  splitBreakpointProps,
} from './breakpointProps';

// All props exist for each breakpoint, e.g. size, sizeSm, sizeMd, ...
export interface ColProps
  extends
    ViewProps,
    // Number of columns (1 to 12), "auto" for the width of the content or true
    // for an equal width. Without any size the width is equal.
    BreakpointProps<'size', true | 'auto' | number>,
    // Number of columns (0 to 11).
    BreakpointProps<'offset', number> {}

const NAMES = ['size', 'offset'] as const;

const styles = StyleSheet.create({
  '*': css`
    // Add box sizing if only the grid is loaded
    /* box-sizing: if(
      variable-exists(include-column-box-sizing) and $include-column-box-sizing,
      border-box,
      null
    ); */
    // Prevent columns from becoming too narrow when at smaller grid tiers by
    // always setting "width: 100%;". This works because we set the width
    // later on to override this initial width.
    flex-shrink: 0;
    width: 100%;
    @include platform(web) {
      max-width: 100%; // Prevent ".col-auto", ".col" (& responsive variants) from breaking out the grid
    }
    padding-right: $grid-gutter-width * 0.5;
    padding-left: $grid-gutter-width * 0.5;
    margin-top: 0;
  `,
  ...each(GRID_BREAKPOINTS, (breakpoint) => ({
    [`.col${infix(breakpoint)}`]: css`
      @include media-breakpoint-up(${breakpoint}) {
        flex: 1 0 0%; // Flexbugs #4: https://github.com/philipwalton/flexbugs#flexbug-4
      }
    `,
    [`.row-cols${infix(breakpoint)}-auto > *`]: css`
      @include media-breakpoint-up(${breakpoint}) {
        flex: 0 0 auto;
        width: auto;
      }
    `,
    ...normalize(
      makeArray(GRID_ROW_COLUMNS, (i: number) => ({
        [`.row-cols${infix(breakpoint)}-${i + 1} > *`]: css`
          @include media-breakpoint-up(${breakpoint}) {
            flex: 0 0 auto;
            width: ${String((1 / (i + 1)) * 100)}%;
          }
        `,
      })),
    ),
    [`.col${infix(breakpoint)}-auto`]: css`
      @include media-breakpoint-up(${breakpoint}) {
        flex: 0 0 auto;
        width: auto;
      }
    `,
    ...normalize(
      makeArray(GRID_COLUMNS, (i: number) => ({
        [`.col${infix(breakpoint)}-${i + 1}`]: css`
          @include media-breakpoint-up(${breakpoint}) {
            flex: 0 0 auto;
            width: ${String(((i + 1) / GRID_COLUMNS) * 100)}%;
          }
        `,
        [`.offset${infix(breakpoint)}-${i}`]: css`
          @include media-breakpoint-up(${breakpoint}) {
            margin-left: ${String((i / GRID_COLUMNS) * 100)}%;
          }
        `,
      })),
    ),
    ...each(GUTTERS, (key, value) => ({
      [`.gx${infix(breakpoint)}-${String(key)} > *`]: css`
        @include media-breakpoint-up(${breakpoint}) {
          padding-right: 0.5 * ${value};
          padding-left: 0.5 * ${value};
        }
      `,
      [`.gy${infix(breakpoint)}-${String(key)} > *`]: css`
        @include media-breakpoint-up(${breakpoint}) {
          margin-top: ${value};
        }
      `,
    })),
  })),
});

// Names of the classes for a breakpoint, in the order of Bootstrap.
const getNames = (
  breakpoint: Breakpoint,
  { size, offset, cols, gutter, gutterX, gutterY }: Record<string, unknown>,
) => {
  const name = infix(breakpoint);
  const x = gutterX ?? gutter;
  const y = gutterY ?? gutter;

  return [
    size === true && `.col${name}`,
    !!cols && `.row-cols${name}-${cols} > *`,
    !!size && size !== true && `.col${name}-${size}`,
    offset !== undefined && `.offset${name}-${offset}`,
    x !== undefined && `.gx${name}-${x} > *`,
    y !== undefined && `.gy${name}-${y} > *`,
  ];
};

function Col(props: ColProps & React.RefAttributes<ViewRef>) {
  const { rest, values } = splitBreakpointProps(props, NAMES);
  const { ref, children, style, ...elementProps } = rest;

  const row = useContext(RowContext);

  const hasSize = Object.values(values.size).some((value) => !!value);

  const classes = getStyles(styles, [
    '*',
    !hasSize && '.col',
    ...(Object.keys(GRID_BREAKPOINTS) as Breakpoint[]).flatMap((breakpoint) =>
      getNames(breakpoint, {
        size: values.size[breakpoint],
        offset: values.offset[breakpoint],
        cols: row?.cols[breakpoint],
        gutter: row?.gutter[breakpoint],
        gutterX: row?.gutterX[breakpoint],
        gutterY: row?.gutterY[breakpoint],
      }),
    ),
  ]);

  return (
    <View {...elementProps} ref={ref} style={[classes, style]}>
      <RowContext.Provider value={null}>{children}</RowContext.Provider>
    </View>
  );
}

export default Col;
