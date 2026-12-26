import { createContext } from 'react';

export interface PaginationContextProps {
  size?: 'sm' | 'lg';
}

const PaginationContext = createContext<PaginationContextProps | null>(null);

PaginationContext.displayName = 'PaginationContext';

export default PaginationContext;
