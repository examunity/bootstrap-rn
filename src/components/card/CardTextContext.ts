import { createContext } from 'react';

// Whether a card text is the last child of its parent.
const CardTextContext = createContext(false);

CardTextContext.displayName = 'CardTextContext';

export default CardTextContext;
