import valueParser from 'postcss-value-parser';
import RgbaValue from '../../src/style/types/RgbaValue';

const COLOR_FUNCTIONS = ['rgb', 'rgba', 'hsl', 'hsla'];

const round = (value: number) => Number(value.toFixed(3));

const normalizeColor = (value: string) => {
  if (value === 'transparent') {
    return 'rgba(0,0,0,0)';
  }

  try {
    const { red, green, blue, alpha } = RgbaValue.parse(value);
    return `rgba(${red},${green},${blue},${round(alpha)})`;
  } catch {
    return null;
  }
};

// rgba(#fff, 0.5) => rgba(255,255,255,0.5)
const resolveSassColor = (value: string) =>
  value.replace(
    /rgba\((#[0-9a-f]+|[a-z]+), ?([\d.]+)\)/gi,
    (_, color, alpha) => {
      const { red, green, blue } = RgbaValue.parse(color);
      return `rgba(${red}, ${green}, ${blue}, ${alpha})`;
    },
  );

// Returns the same string for equal css values.
export default function normalizeValue(value: unknown) {
  const parsed = valueParser(resolveSassColor(String(value).trim()));

  if (String(value).startsWith('url(')) {
    return String(value).replace(/, /g, ',');
  }

  parsed.walk((node) => {
    /* eslint-disable no-param-reassign */
    if (node.type === 'function' && COLOR_FUNCTIONS.includes(node.value)) {
      Object.assign(node, {
        type: 'word',
        value: normalizeColor(valueParser.stringify(node)),
      });
      return false;
    }

    if (node.type === 'word') {
      const unit = valueParser.unit(node.value);

      if (unit) {
        const isRem = unit.unit === 'rem';
        const number = round(Number(unit.number) * (isRem ? 16 : 1));
        node.value =
          number === 0 ? '0' : `${number}${isRem ? 'px' : unit.unit}`;
      } else {
        node.value = normalizeColor(node.value) || node.value.toLowerCase();
      }
    }

    if (node.type === 'string') {
      node.quote = '"';
    }

    if (node.type === 'space') {
      node.value = ' ';
    }

    if (node.type === 'div') {
      node.before = '';
      node.after = '';
    }

    return undefined;
    /* eslint-enable no-param-reassign */
  });

  return valueParser.stringify(parsed.nodes);
}
