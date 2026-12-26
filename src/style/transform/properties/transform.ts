import { getStylesForProperty } from 'css-to-react-native';

const translateRE = /^translate(X|Y)?\(\s*([^\s,]+)(?:\s*,\s*([^\s,]+))?\s*\)$/;

const parseValue = (value: string) =>
  value.endsWith('%') ? value : parseFloat(value);

// css-to-react-native doesn't support percentages for translations.
export default function transform(value: string) {
  const match = value.includes('%') && value.match(translateRE);

  if (!match) {
    return getStylesForProperty('transform', value);
  }

  const [, axis, first, second = '0'] = match;

  return {
    transform: axis
      ? [{ [`translate${axis}`]: parseValue(first) }]
      : [{ translateX: parseValue(first) }, { translateY: parseValue(second) }],
  };
}
