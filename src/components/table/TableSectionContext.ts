import { createContext } from 'react';

export type TableSectionType = 'head' | 'body' | 'foot';

const TableSectionContext = createContext<TableSectionType | null>(null);

TableSectionContext.displayName = 'TableSectionContext';

export default TableSectionContext;
