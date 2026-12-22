// Native: Styles are resolved at runtime, so there are no css classes (see
// getColorStyle.web.ts).

export default function getColorStyle(style: unknown): {
  color?: string;
  style?: object;
} {
  if (Array.isArray(style)) {
    for (let i = style.length - 1; i >= 0; i -= 1) {
      const result = getColorStyle(style[i]);

      if (result.color) {
        return result;
      }
    }

    return {};
  }

  if (style && typeof style === 'object' && 'color' in style) {
    return { color: (style as { color: string }).color };
  }

  return {};
}
