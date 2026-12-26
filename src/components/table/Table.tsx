import React, { useMemo } from 'react';
import { Platform } from 'react-native';
import StyleSheet from '../../style/StyleSheet';
import css from '../../style/css';
import ScrollView from '../ScrollView';
import Text from '../Text';
import View, { ViewProps, ViewRef } from '../View';
import { GRID_BREAKPOINTS } from '../../theme/proxies';
import { infix } from '../../theme/breakpoints';
import { getStyles, each } from '../../utils';
import type { Viewport } from '../../types';
import TableBody from './TableBody';
import TableCell from './TableCell';
import TableContext, { TableColor } from './TableContext';
import TableFoot from './TableFoot';
import TableHead from './TableHead';
import TableHeaderCell from './TableHeaderCell';
import TableRow from './TableRow';

export interface TableProps extends ViewProps {
  color?: TableColor;
  size?: 'sm';
  striped?: boolean;
  stripedColumns?: boolean;
  // Highlights the row below the mouse (web).
  hover?: boolean;
  bordered?: boolean;
  borderless?: boolean;
  caption?: React.ReactNode;
  captionPlacement?: 'top' | 'bottom';
  // Scrolls the table horizontally, optionally only below a breakpoint. The
  // table needs a minimum width, as the columns shrink otherwise.
  responsive?: boolean | Exclude<Viewport, 'xs'>;
}

const styles = StyleSheet.create({
  '.table': css`
    width: 100%;
    margin-bottom: $spacer;
  `,
  // The borders are not collapsed, so the table has the top and left border and
  // the cells have the others.
  '.table-bordered': css`
    border-top-width: $table-border-width;
    border-left-width: $table-border-width;
    border-style: solid;
    border-color: $table-border-color;
  `,
  'caption --text': css`
    padding-top: $table-cell-padding-y;
    padding-bottom: $table-cell-padding-y;
    color: $table-caption-color;
    text-align: left;
  `,
  '.table-responsive': css`
    flex-grow: 0; // added for bootstrap-rn
    // overflow-x: auto;
  `,
  ...each(GRID_BREAKPOINTS, (breakpoint) =>
    breakpoint === 'xs'
      ? {}
      : {
          [`.table-responsive${infix(breakpoint)}`]: css`
            flex-grow: 0; // added for bootstrap-rn
            // overflow-x: auto;

            @include media-breakpoint-up(${breakpoint}) {
              overflow: visible;
            }
          `,
        },
  ),
});

const contentStyle = { flexGrow: 1 };

// All columns have the same width. Set "flex" or "width" on the cells of a
// column for another one, as React Native has no table layout.
function Table(props: TableProps & React.RefAttributes<ViewRef>) {
  const {
    ref,
    children,
    color,
    size,
    striped = false,
    stripedColumns = false,
    hover = false,
    bordered = false,
    borderless = false,
    caption,
    captionPlacement = 'bottom',
    responsive = false,
    style,
    ...elementProps
  } = props;

  const classes = getStyles(styles, ['.table']);
  const tableClasses = getStyles(styles, [bordered && '.table-bordered']);
  const captionClasses = getStyles(styles, ['caption --text']);

  const contextValue = useMemo(
    () => ({
      color,
      size,
      striped,
      stripedColumns,
      hover,
      bordered,
      borderless,
    }),
    [color, size, striped, stripedColumns, hover, bordered, borderless],
  );

  // Accessiblity role table is only supported on web.
  const role = Platform.OS === 'web' ? 'table' : undefined;

  const captionElement = caption && (
    <Text style={captionClasses}>{caption}</Text>
  );

  const element = (
    <View {...elementProps} ref={ref} style={[classes, style]}>
      {captionPlacement === 'top' && captionElement}
      <View role={role} style={tableClasses}>
        <TableContext.Provider value={contextValue}>
          {children}
        </TableContext.Provider>
      </View>
      {captionPlacement === 'bottom' && captionElement}
    </View>
  );

  if (!responsive) {
    return element;
  }

  return (
    <ScrollView
      horizontal
      style={getStyles(styles, [
        `.table-responsive${responsive === true ? '' : infix(responsive)}`,
      ])}
      contentContainerStyle={contentStyle}
    >
      {element}
    </ScrollView>
  );
}

export default Object.assign(Table, {
  Context: TableContext,
  Head: TableHead,
  Body: TableBody,
  Foot: TableFoot,
  Row: TableRow,
  HeaderCell: TableHeaderCell,
  Cell: TableCell,
});
