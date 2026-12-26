import {
  colorContrast,
  mixColor,
  shadeColor,
  tintColor,
} from '../../theme/functions';
import type { StyleValue, ThemeVariables } from '../../types';

type Value = (t: ThemeVariables) => StyleValue;

type Property = 'hover-bg' | 'hover-border' | 'active-bg' | 'active-border';

// Bootstrap's button-variant mixin: The states are darker than the color if its
// text is light, else lighter. "light" is always darker and "dark" lighter.
export const getButtonVariant = (name: string, value: Value) => {
  const color = colorContrast(value);

  const isShaded = (t: ThemeVariables) => {
    if (name === 'light' || name === 'dark') {
      return name === 'light';
    }

    return color(t) === t['color-contrast-light'];
  };

  const getStateColor =
    (property: Property): Value =>
    (t) =>
      isShaded(t)
        ? shadeColor(value, t[`btn-${property}-shade-amount`])(t)
        : tintColor(value, t[`btn-${property}-tint-amount`])(t);

  const hoverBackground = getStateColor('hover-bg');
  const activeBackground = getStateColor('active-bg');

  return {
    color,
    hoverColor: colorContrast(hoverBackground),
    hoverBackground,
    hoverBorder: getStateColor('hover-border'),
    activeColor: colorContrast(activeBackground),
    activeBackground,
    activeBorder: getStateColor('active-border'),
    focusShadow: mixColor(color, value, 0.15),
  };
};
