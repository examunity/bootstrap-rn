import { createContext } from 'react';

export type NavVariant = 'tabs' | 'pills' | 'underline';

export interface NavContextProps {
  variant?: NavVariant;
  fill?: boolean;
  justified?: boolean;
  // Whether the nav is inside of a card header.
  cardHeader?: boolean;
}

const NavContext = createContext<NavContextProps | null>(null);

NavContext.displayName = 'NavContext';

export default NavContext;
