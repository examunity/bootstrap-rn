// Web: The text color might be defined by css classes (see createStyle.web.ts).
import { getBaseProp } from './createCssStyle.web';

// Returns the color of the given (resolved) text style. If the color is defined
// by css classes, a style with these classes (incl. media) is returned along
// with currentcolor.
export default function getColorStyle(style: unknown): {
  color?: string;
  style?: object;
} {
  let color: string | undefined;
  let classes: Record<string, string> = {};

  const visit = (item: unknown) => {
    if (Array.isArray(item)) {
      item.forEach(visit);
      return;
    }

    if (!item || typeof item !== 'object') {
      return;
    }

    if ('$$css' in item) {
      Object.entries(item).forEach(([key, value]) => {
        if (getBaseProp(key) === 'color' && typeof value === 'string') {
          classes[key] = value;

          if (key === 'color') {
            color = undefined;
          }
        }
      });
    } else if ('color' in item && item.color != null) {
      // A plain color overrides all classes before.
      color = item.color as string;
      classes = {};
    }
  };

  visit(style);

  if (color) {
    return { color };
  }

  if (Object.keys(classes).length > 0) {
    return { style: { $$css: true, ...classes }, color: 'currentcolor' };
  }

  return {};
}
