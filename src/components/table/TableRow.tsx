import React, { useContext, useMemo, useState } from 'react';
import { Platform } from 'react-native';
import StyleSheet from '../../style/StyleSheet';
import css from '../../style/css';
import View, { ViewProps, ViewRef } from '../View';
import { getStyles } from '../../utils';
import useForcedContext from '../../hooks/useForcedContext';
import useList from '../../hooks/useList';
import ListContext from '../helpers/ListContext';
import TableContext, { TableColor } from './TableContext';
import TableRowContext from './TableRowContext';
import TableSectionContext from './TableSectionContext';

export interface TableRowProps extends ViewProps {
  color?: TableColor;
  active?: boolean;
}

const styles = StyleSheet.create({
  tr: css`
    flex-direction: row;
  `,
});

// Whether the position matches a variable with the value "odd" or "even".
export const isStriped = (position: number, variable: string) =>
  (position % 2 === 1) === (StyleSheet.value(variable) === 'odd');

function TableRow(props: TableRowProps & React.RefAttributes<ViewRef>) {
  const {
    ref,
    children,
    color,
    active = false,
    style,
    ...elementProps
  } = props;

  const table = useForcedContext(TableContext);
  const section = useContext(TableSectionContext);
  const { position } = useForcedContext(ListContext);

  const [hovered, setHovered] = useState(false);

  const list = useList(children);

  const classes = getStyles(styles, ['tr']);

  const striped =
    table.striped &&
    section === 'body' &&
    isStriped(position, 'table-striped-order');

  const contextValue = useMemo(
    () => ({ color, active, striped, hovered }),
    [color, active, striped, hovered],
  );

  const isWeb = Platform.OS === 'web';
  const hoverProps =
    isWeb && table.hover && section === 'body'
      ? {
          onMouseEnter: () => setHovered(true),
          onMouseLeave: () => setHovered(false),
        }
      : undefined;

  // Accessiblity role row is only supported on web.
  const role = isWeb ? 'row' : undefined;

  return (
    <View
      {...hoverProps}
      {...elementProps}
      ref={ref}
      role={role}
      style={[classes, style]}
    >
      <TableRowContext.Provider value={contextValue}>
        {list}
      </TableRowContext.Provider>
    </View>
  );
}

export default TableRow;
