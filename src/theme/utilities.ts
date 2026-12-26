import generatedUtilities from './generated/utilities';
import type { StyleUtility } from '../types';

const utilities: Record<string, StyleUtility> = {
  ...generatedUtilities,
  // Deprecated names of the text-decoration-* utilities, e.g. text-underline.
  textDecorationDeprecated: {
    ...generatedUtilities.textDecoration,
    class: 'text',
  },
};

export default utilities;
