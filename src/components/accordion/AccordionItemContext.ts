import { createContext } from 'react';

export interface AccordionItemContextProps {
  identifier: string;
  target: string;
  expanded: boolean;
  first: boolean;
  last: boolean;
}

const AccordionItemContext = createContext<AccordionItemContextProps | null>(
  null,
);

AccordionItemContext.displayName = 'AccordionItemContext';

export default AccordionItemContext;
