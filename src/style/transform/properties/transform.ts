import { getStylesForProperty } from 'css-to-react-native';

const functionRE = /[a-z0-9]+\([^()]*\)/gi;
const translateRE = /^translate(X|Y)?\(\s*([^\s,]+)(?:\s*,\s*([^\s,]+))?\s*\)$/;

// Units other than px are kept, rem is already replaced on native.
const parseValue = (value: string) =>
  /(%|rem)$/.test(value) ? value : parseFloat(value);

const parseFunction = (value: string): object[] => {
  const match = /%|rem/.test(value) && value.match(translateRE);

  // css-to-react-native supports only px for translations.
  if (!match) {
    const style = getStylesForProperty('transform', value);

    return style.transform as unknown as object[];
  }

  const [, axis, first, second = '0'] = match;

  return axis
    ? [{ [`translate${axis}`]: parseValue(first) }]
    : [{ translateX: parseValue(first) }, { translateY: parseValue(second) }];
};

export default function transform(value: string) {
  const functions = value.match(functionRE);

  if (!functions) {
    return getStylesForProperty('transform', value);
  }

  // css-to-react-native would reverse the order of the functions.
  return { transform: functions.flatMap(parseFunction) };
}
