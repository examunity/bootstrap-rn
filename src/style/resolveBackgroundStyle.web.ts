// Web: Background size and position are transformed to objects for native
// (see transform/properties). On web they are converted back to css values.

type Position = 'center' | 'left' | 'right' | 'top' | 'bottom';
type PositionX = 'center' | 'left' | 'right';
type PositionY = 'center' | 'top' | 'bottom';

type BackgroundWebStyle = {
  backgroundSize?:
    | 'contain'
    | 'cover'
    | string
    | number
    | { width: 'auto' | number; height: 'auto' | number };
  backgroundPosition?: Position;
  backgroundPositionX?:
    PositionX | { position: PositionX; offset: string | number };
  backgroundPositionY?:
    PositionY | { position: PositionY; offset: string | number };
};

type PositionValue = {
  positionX: PositionX;
  offsetX: string | number;
  positionY: PositionY;
  offsetY: string | number;
};

const normalizeValue = (value: 'auto' | number | string) =>
  typeof value === 'number' && value !== 0 ? `${value}px` : value;

const resolveBackgroundSize = (style: BackgroundWebStyle) => {
  const { backgroundSize } = style;

  if (typeof backgroundSize !== 'object') {
    return backgroundSize;
  }

  const { width = 'auto', height = 'auto' } = backgroundSize;

  return `${normalizeValue(width)} ${normalizeValue(height)}`;
};

const resolveBackgroundPosition = (style: BackgroundWebStyle) => {
  const { backgroundPosition, backgroundPositionX, backgroundPositionY } =
    style;

  if (!backgroundPosition && !backgroundPositionX && !backgroundPositionY) {
    return null;
  }

  const value: PositionValue = {
    positionX:
      backgroundPosition === 'center' || backgroundPosition === 'right'
        ? backgroundPosition
        : 'left',
    offsetX: 0,
    positionY:
      backgroundPosition === 'center' || backgroundPosition === 'bottom'
        ? backgroundPosition
        : 'top',
    offsetY: 0,
  };

  if (backgroundPositionX) {
    const { position: positionX = 'left', offset: offsetX = 0 } =
      typeof backgroundPositionX === 'object'
        ? backgroundPositionX
        : { position: backgroundPositionX };

    value.positionX = positionX;
    value.offsetX = normalizeValue(offsetX);
  }

  if (backgroundPositionY) {
    const { position: positionY = 'top', offset: offsetY = 0 } =
      typeof backgroundPositionY === 'object'
        ? backgroundPositionY
        : { position: backgroundPositionY };

    value.positionY = positionY;
    value.offsetY = normalizeValue(offsetY);
  }

  const valueX = value.offsetX
    ? `${value.positionX} ${value.offsetX}`
    : value.positionX;
  const valueY = value.offsetY
    ? `${value.positionY} ${value.offsetY}`
    : value.positionY;

  return `${valueX} ${valueY}`;
};

const BACKGROUND_PROPS = [
  'backgroundSize',
  'backgroundPosition',
  'backgroundPositionX',
  'backgroundPositionY',
];

export default function resolveBackgroundStyle<T extends object>(style: T): T {
  if (!BACKGROUND_PROPS.some((prop) => prop in style)) {
    return style;
  }

  const {
    backgroundSize,
    backgroundPosition,
    backgroundPositionX,
    backgroundPositionY,
    ...rest
  } = style as BackgroundWebStyle;

  const result: Record<string, unknown> = rest;

  if (backgroundSize !== undefined) {
    result.backgroundSize = resolveBackgroundSize(style as BackgroundWebStyle);
  }

  if (backgroundPosition || backgroundPositionX || backgroundPositionY) {
    result.backgroundPosition = resolveBackgroundPosition(
      style as BackgroundWebStyle,
    );
  }

  return result as T;
}
