import React from 'react';
import type { ViewRef } from '../View';
import TableCell, { TableCellProps } from './TableCell';

export interface TableHeaderCellProps extends TableCellProps {}

function TableHeaderCell(
  props: TableHeaderCellProps & React.RefAttributes<ViewRef>,
) {
  return <TableCell {...props} header />;
}

export default TableHeaderCell;
