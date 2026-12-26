import React from 'react';

type ListContextProps = {
  nth: (value: number) => boolean;
  // Position in the list, starting with 1.
  position: number;
  first: boolean;
  last: boolean;
  length: number;
};

const ListContext = React.createContext<ListContextProps | null>(null);

ListContext.displayName = 'ListContext';

export default ListContext;
