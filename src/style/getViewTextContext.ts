import { Platform, StyleSheet } from 'react-native';
import type { StyleProp, TextStyle } from 'react-native';
import type { TextStyleContextType } from './TextStyleContext';

// Text style properties that are inherited by css (on web), e.g. not the
// padding or background color of a mark.
const INHERITED_PROPS = [
  'color',
  'fontFamily',
  'fontSize',
  'fontStyle',
  'fontVariant',
  'fontWeight',
  'letterSpacing',
  'lineHeight',
  'textAlign',
  'textDecorationColor',
  'textDecorationLine',
  'textDecorationStyle',
  'textShadowColor',
  'textShadowOffset',
  'textShadowRadius',
  'textTransform',
  'writingDirection',
] as const;

// Native: Returns the properties of the given text style that the texts of
// views inside a text inherit, like css does on web (see Text).
export function getInheritedTextStyle(style: StyleProp<TextStyle>): TextStyle {
  const flattened = StyleSheet.flatten(style) || {};
  const result: Record<string, unknown> = {};

  INHERITED_PROPS.forEach((prop) => {
    if (flattened[prop] !== undefined) {
      result[prop] = flattened[prop];
    }
  });

  return result as TextStyle;
}

type ViewTextContext = {
  // Text style the view passes on to its texts (before its own text style).
  style: StyleProp<TextStyle>;
  hasTextAncestor?: boolean;
  // Whether the view has to provide a context, even without own text style.
  required: boolean;
};

// Views (View, ScrollView, Pressable) pass their text styles on to the texts
// inside them. Inside a text, the texts of a view inherit the styles of the
// outer text:
// - On web the view is rendered inline and its texts inherit by css, so they
//   are still inside the outer text (hasTextAncestor).
// - On native a view resets the text ancestor, so its texts are new text roots,
//   which don't inherit the styles of the outer text natively. So the style of
//   the outer text (ancestorStyle, see Text) is passed on instead.
export default function getViewTextContext(
  context: TextStyleContextType | null,
): ViewTextContext {
  if (Platform.OS !== 'web' && context?.hasTextAncestor) {
    return {
      style: [context.ancestorStyle, context.style],
      hasTextAncestor: false,
      required: true,
    };
  }

  return {
    style: context?.style,
    hasTextAncestor: context?.hasTextAncestor,
    required: !!context?.style,
  };
}
