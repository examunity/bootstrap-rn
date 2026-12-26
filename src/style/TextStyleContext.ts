import React from 'react';
import type { StyleProp, TextStyle } from 'react-native';

export type TextStyleContextType = {
  style: StyleProp<TextStyle>;
  hasTextAncestor?: boolean;
  // Native: Style of the closest text ancestor incl. the styles it inherits,
  // which views inside the text pass on to their texts (see
  // getViewTextContext).
  ancestorStyle?: StyleProp<TextStyle>;
};

const TextStyleContext = React.createContext<TextStyleContextType | null>(null);

TextStyleContext.displayName = 'TextStyleContext';

export default TextStyleContext;
