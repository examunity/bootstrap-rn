import { createContext } from 'react';

export interface InputGroupContextProps {
  size?: 'sm' | 'lg';
}

const InputGroupContext = createContext<InputGroupContextProps | null>(null);

InputGroupContext.displayName = 'InputGroupContext';

export default InputGroupContext;
