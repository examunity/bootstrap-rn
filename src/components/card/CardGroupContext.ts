import { createContext } from 'react';

// Whether a card is a direct child of a card group.
const CardGroupContext = createContext(false);

CardGroupContext.displayName = 'CardGroupContext';

export default CardGroupContext;
