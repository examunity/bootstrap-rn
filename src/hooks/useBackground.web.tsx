import { StyleSheet } from 'react-native';
import resolveBackgroundStyle from '../style/resolveBackgroundStyle.web';
import type { BaseStyle } from '../types';

const styles = StyleSheet.create({
  reset: {
    // Background repeat is not supported on native yet.
    // @ts-expect-error web only style
    backgroundRepeat: 'no-repeat',
  },
});

const resolveStyle = (style: unknown): unknown => {
  if (Array.isArray(style)) {
    return style.map(resolveStyle);
  }

  // Styles compiled to css classes already contain css background values.
  if (!style || typeof style !== 'object' || '$$css' in style) {
    return style;
  }

  return resolveBackgroundStyle(style);
};

export default function useBackground(style: BaseStyle[]) {
  return {
    style: [resolveStyle(style) as BaseStyle[], styles.reset],
    element: null,
  };
}
