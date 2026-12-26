import RgbaValue from './types/RgbaValue';
import UnitValue from './types/UnitValue';

// Sass equivalent
export function rgb(value: RgbaValue | string) {
  const color = RgbaValue.parse(value);
  return `rgb(${color.red},${color.green},${color.blue})`;
}

// Sass equivalent
export function rgba(value: RgbaValue | string, alpha: number) {
  const color = RgbaValue.parse(value);
  return `rgba(${color.red},${color.green},${color.blue},${alpha})`;
}

// Sass equivalent
export function opacity(value: RgbaValue | string) {
  return RgbaValue.parse(value).alpha;
}

// Sass tolerates floating point errors when rounding, e.g. 62.49999999999999 is
// rounded to 63.
const roundChannel = (value: number) => Math.round(Number(value.toFixed(10)));

// Sass equivalent
//
// The weight of the channels also depends on the alpha values, so that the more
// opaque color has more influence.
// https://sass-lang.com/documentation/modules/color/#mix
export function mix(
  color1: RgbaValue | string,
  color2: RgbaValue | string,
  weight: number = 0.5,
) {
  const value1 = RgbaValue.parse(color1);
  const value2 = RgbaValue.parse(color2);
  const rgb2 = value2.toRgb();
  const percentage = UnitValue.parse(weight).toNumber();

  const alphaDistance = value1.alpha - value2.alpha;
  const factor = percentage * 2 - 1;
  const combinedFactor =
    factor * alphaDistance === -1
      ? factor
      : (factor + alphaDistance) / (1 + factor * alphaDistance);
  const rgbWeight = (combinedFactor + 1) / 2;

  const [r, g, b] = value1
    .toRgb()
    .map((value, key) =>
      roundChannel(value * rgbWeight + rgb2[key] * (1 - rgbWeight)),
    );
  const alpha = value1.alpha * percentage + value2.alpha * (1 - percentage);

  return new RgbaValue(r, g, b, alpha).toString();
}
