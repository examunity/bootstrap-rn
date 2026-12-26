import React, { useContext } from 'react';
import { Platform, Role } from 'react-native';
import StyleSheet from '../../style/StyleSheet';
import css from '../../style/css';
import View, { ViewProps, ViewRef } from '../View';
import { TABLE_VARIANTS } from '../../theme/proxies';
import { getStyles, each, normalize } from '../../utils';
import useForcedContext from '../../hooks/useForcedContext';
import ListContext from '../helpers/ListContext';
import TableContext, { TableColor } from './TableContext';
import TableRowContext from './TableRowContext';
import TableSectionContext from './TableSectionContext';
import { isStriped } from './TableRow';
import {
  defaultVariant,
  getTableVariant,
  TABLE_STATES,
  TableVariant,
} from './tableVariant';

export interface TableCellProps extends ViewProps {
  color?: TableColor;
  active?: boolean;
}

const makeStyles = (name: string, variant: TableVariant) => ({
  [`${name} > cell`]: css`
    background-color: ${variant.background};
    border-color: ${variant.borderColor};
  `,
  [`${name} > cell --text`]: css`
    color: ${variant.color};
  `,
  ...normalize(
    TABLE_STATES.map((state) => ({
      [`${name} > cell:${state}`]: css`
        background-color: ${variant.states[state].background};
      `,
      [`${name} > cell:${state} --text`]: css`
        color: ${variant.states[state].color};
      `,
    })),
  ),
});

const styles = StyleSheet.create({
  cell: css`
    flex: 1 1 0%; // added for bootstrap-rn
    padding: $table-cell-padding-y $table-cell-padding-x;
    border-bottom-width: $table-border-width;
    border-style: solid;
  `,
  'thead cell': css`
    justify-content: flex-end; // vertical-align: bottom;
  `,
  'th --text': css`
    font-weight: $font-weight-bold; // from the browser
  `,
  '.table-sm > cell': css`
    padding: $table-cell-padding-y-sm $table-cell-padding-x-sm;
  `,
  '.table-bordered > cell': css`
    border-right-width: $table-border-width;
  `,
  '.table-borderless > cell': css`
    border-bottom-width: 0;
  `,
  ...makeStyles('.table', defaultVariant),
  ...each(TABLE_VARIANTS, (color, value) =>
    makeStyles(`.table-${color}`, getTableVariant(value)),
  ),
});

const getRole = (header: boolean, isHead: boolean): Role | undefined => {
  if (Platform.OS !== 'web') {
    return undefined;
  }

  if (!header) {
    return 'cell';
  }

  return isHead ? 'columnheader' : 'rowheader';
};

function TableCell(
  props: TableCellProps & {
    // eslint-disable-next-line react/no-unused-prop-types
    header?: boolean;
  } & React.RefAttributes<ViewRef>,
) {
  const {
    ref,
    children,
    color: cellColor,
    active = false,
    header = false,
    style,
    textStyle,
    ...elementProps
  } = props;

  const table = useForcedContext(TableContext);
  const row = useForcedContext(TableRowContext);
  const section = useContext(TableSectionContext);
  const { position } = useForcedContext(ListContext);

  const color = cellColor ?? row.color ?? table.color;
  const name = color ? `.table-${color}` : '.table';

  const striped =
    row.striped ||
    (table.stripedColumns &&
      isStriped(position, 'table-striped-columns-order'));

  // Later states override the ones before.
  const states = [
    striped && 'striped',
    (active || row.active) && 'active',
    row.hovered && 'hover',
  ];

  const classes = getStyles(styles, [
    'cell',
    section === 'head' && 'thead cell',
    table.size && `.table-${table.size} > cell`,
    table.bordered && '.table-bordered > cell',
    table.borderless && '.table-borderless > cell',
    `${name} > cell`,
    ...states.map((state) => state && `${name} > cell:${state}`),
  ]);

  const textClasses = getStyles(styles, [
    header && 'th --text',
    `${name} > cell --text`,
    ...states.map((state) => state && `${name} > cell:${state} --text`),
  ]);

  return (
    <View
      {...elementProps}
      ref={ref}
      role={getRole(header, section === 'head')}
      style={[classes, style]}
      textStyle={[textClasses, textStyle]}
    >
      {children}
    </View>
  );
}

export default TableCell;
