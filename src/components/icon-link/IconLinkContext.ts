import { createContext } from 'react';

export interface IconLinkContextProps {
  // Whether the icon is moved.
  active: boolean;
  color: string;
}

const IconLinkContext = createContext<IconLinkContextProps | null>(null);

IconLinkContext.displayName = 'IconLinkContext';

export default IconLinkContext;
