import { createContext } from 'react';

export interface CardContextProps {
  // Position of the card in a group, null outside of a group.
  group: { first: boolean; last: boolean } | null;
}

const CardContext = createContext<CardContextProps | null>(null);

CardContext.displayName = 'CardContext';

export default CardContext;
