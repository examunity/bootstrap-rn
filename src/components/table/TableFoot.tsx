import React from 'react';
import type { ViewRef } from '../View';
import TableSection, { TableSectionProps } from './TableSection';

export interface TableFootProps extends TableSectionProps {}

function TableFoot(props: TableFootProps & React.RefAttributes<ViewRef>) {
  return <TableSection {...props} type="foot" />;
}

export default TableFoot;
