import React from 'react';
import type { ViewRef } from '../View';
import TableSection, { TableSectionProps } from './TableSection';

export interface TableBodyProps extends TableSectionProps {}

function TableBody(props: TableBodyProps & React.RefAttributes<ViewRef>) {
  return <TableSection {...props} type="body" />;
}

export default TableBody;
