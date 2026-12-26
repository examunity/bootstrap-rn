// @ts-expect-error export exists in css-to-react-native
import { transformRawValue } from 'css-to-react-native';

const valueRE = /^(\S+)\s+(\S+)\s+(.+)$/;

// Border of a single side, e.g. border-top: 1px solid #fff. React Native has no
// border style per side, so only solid borders are supported.
const borderSide = (side: string) => (value: string) => {
  const match = value.match(valueRE);

  if (!match) {
    return { [`border${side}Width`]: transformRawValue('borderWidth', value) };
  }

  const [, width, style, color] = match;

  if (style !== 'solid') {
    throw new Error(`Unsupported border style "${style}" of a single side.`);
  }

  return {
    [`border${side}Width`]: transformRawValue('borderWidth', width),
    [`border${side}Color`]: color,
  };
};

export default borderSide;
