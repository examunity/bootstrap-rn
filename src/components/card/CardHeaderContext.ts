import { createContext } from 'react';

// Whether a nav is inside of a card header.
const CardHeaderContext = createContext(false);

CardHeaderContext.displayName = 'CardHeaderContext';

export default CardHeaderContext;
