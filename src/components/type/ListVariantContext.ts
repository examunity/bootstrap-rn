import { createContext } from 'react';

export type ListVariant = 'unstyled' | 'inline';

export interface ListVariantContextProps {
  variant?: ListVariant;
  ordered: boolean;
}

const ListVariantContext = createContext<ListVariantContextProps | null>(null);

ListVariantContext.displayName = 'ListVariantContext';

export default ListVariantContext;
