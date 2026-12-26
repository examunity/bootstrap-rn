import React from 'react';
import { Platform } from 'react-native';
import StyleSheet from '../../style/StyleSheet';
import css from '../../style/css';
import View, { ViewProps, ViewRef } from '../View';
import { getStyles } from '../../utils';
import useList from '../../hooks/useList';
import type { ThemeVariables } from '../../types';
import TableSectionContext, { TableSectionType } from './TableSectionContext';

export interface TableSectionProps extends ViewProps {
  // Adds a thicker border above the section.
  divider?: boolean;
}

const styles = StyleSheet.create({
  '.table-group-divider': css`
    // Covers the border of the row above.
    margin-top: -$table-border-width; // added for bootstrap-rn
    border-top-width: $table-border-width * 2;
    border-style: solid;
    border-color: ${(t: ThemeVariables) =>
      t['table-group-separator-color'] === 'currentcolor'
        ? t['body-color']
        : t['table-group-separator-color']};
  `,
});

function TableSection(
  props: TableSectionProps & {
    type: TableSectionType;
  } & React.RefAttributes<ViewRef>,
) {
  const {
    ref,
    children,
    type,
    divider = false,
    style,
    ...elementProps
  } = props;

  const list = useList(children);

  const classes = getStyles(styles, [divider && '.table-group-divider']);

  // Accessiblity role rowgroup is only supported on web.
  const role = Platform.OS === 'web' ? 'rowgroup' : undefined;

  return (
    <View {...elementProps} ref={ref} role={role} style={[classes, style]}>
      <TableSectionContext.Provider value={type}>
        {list}
      </TableSectionContext.Provider>
    </View>
  );
}

export default TableSection;
