import { createContext } from 'react';
import type { TableColor } from './TableContext';

export interface TableRowContextProps {
  color?: TableColor;
  active: boolean;
  striped: boolean;
  hovered: boolean;
}

const TableRowContext = createContext<TableRowContextProps | null>(null);

TableRowContext.displayName = 'TableRowContext';

export default TableRowContext;
