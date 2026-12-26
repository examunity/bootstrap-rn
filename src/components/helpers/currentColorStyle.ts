import type useCurrentColor from '../../hooks/useCurrentColor';

// Background with the text color (background-color: currentcolor).
export default function getCurrentColorStyle({
  color,
  style,
}: ReturnType<typeof useCurrentColor>) {
  return [style, { backgroundColor: color }];
}
