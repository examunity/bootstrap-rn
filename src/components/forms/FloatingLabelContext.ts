import { createContext } from 'react';

export type FloatingLabelState = {
  // Whether the label is above the value of the input.
  floating: boolean;
  multiline: boolean;
  disabled: boolean;
  plaintext: boolean;
};

export interface FloatingLabelContextProps {
  label?: string;
  setState: (state: FloatingLabelState) => void;
}

const FloatingLabelContext = createContext<FloatingLabelContextProps | null>(
  null,
);

FloatingLabelContext.displayName = 'FloatingLabelContext';

export default FloatingLabelContext;
