import { createContext } from 'react';
import type { THEME_COLORS } from '../../theme/proxies';

export interface AlertContextProps {
  color: keyof typeof THEME_COLORS;
  dismissible: boolean;
}

const AlertContext = createContext<AlertContextProps | null>(null);

AlertContext.displayName = 'AlertContext';

export default AlertContext;
