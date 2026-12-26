import { createContext } from 'react';

export interface AccordionContextProps {
  activeTargets: string[];
  toggle: (target: string) => void;
  flush: boolean;
}

const AccordionContext = createContext<AccordionContextProps | null>(null);

AccordionContext.displayName = 'AccordionContext';

export default AccordionContext;
