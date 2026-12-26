import { createContext } from 'react';
import type { TABLE_VARIANTS } from '../../theme/proxies';

export type TableColor = keyof typeof TABLE_VARIANTS;

export interface TableContextProps {
  color?: TableColor;
  size?: 'sm';
  striped: boolean;
  stripedColumns: boolean;
  hover: boolean;
  bordered: boolean;
  borderless: boolean;
}

const TableContext = createContext<TableContextProps | null>(null);

TableContext.displayName = 'TableContext';

export default TableContext;
