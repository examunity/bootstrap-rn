import React from 'react';
import type { Viewport } from '../../types';

export type ListGroupHorizontal = boolean | Exclude<Viewport, 'xs'>;

type ListGroupContextType = {
  flush?: boolean;
  numbered?: boolean;
  horizontal?: ListGroupHorizontal;
};

const ListGroupContext = React.createContext<ListGroupContextType | null>(null);

ListGroupContext.displayName = 'ListGroupContext';

export default ListGroupContext;
