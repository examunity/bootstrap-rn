import React from 'react';
import type { ViewRef } from '../View';
import TableSection, { TableSectionProps } from './TableSection';

export interface TableHeadProps extends TableSectionProps {}

function TableHead(props: TableHeadProps & React.RefAttributes<ViewRef>) {
  return <TableSection {...props} type="head" />;
}

export default TableHead;
