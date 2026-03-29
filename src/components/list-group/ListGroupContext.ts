import React from 'react';

type ListGroupContextType = {
  flush?: boolean;
};

const ListGroupContext = React.createContext<ListGroupContextType | null>(null);

ListGroupContext.displayName = 'ListGroupContext';

export default ListGroupContext;
