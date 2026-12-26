import { StyleSheet } from 'react-native';
import type { ReactTestInstance, ReactTestRenderer } from 'react-test-renderer';
import { sides } from './helpers';
import type { Case, Measurement, Styles } from './types';

type NativeStyle = Record<string, unknown>;

const CORNERS = [
  ['top', 'left'],
  ['top', 'right'],
  ['bottom', 'right'],
  ['bottom', 'left'],
];

const LOGICAL: Record<string, string> = { left: 'Start', right: 'End' };

const capitalize = (value: string) =>
  value.charAt(0).toUpperCase() + value.slice(1);

const toCamelCase = (property: string) =>
  property.replace(/-(\w)/g, (_, letter: string) => letter.toUpperCase());

const isHost = (node: ReactTestInstance | string): node is ReactTestInstance =>
  typeof node !== 'string' && typeof node.type === 'string';

const getHostChildren = (
  node: ReactTestInstance,
): (ReactTestInstance | string)[] =>
  node.children.flatMap((child) =>
    typeof child === 'string' || isHost(child)
      ? [child]
      : getHostChildren(child),
  );

const getHostParent = (node: ReactTestInstance): ReactTestInstance | null => {
  const { parent } = node;

  return !parent || isHost(parent) ? parent : getHostParent(parent);
};

const getStyle = (node: ReactTestInstance): NativeStyle =>
  StyleSheet.flatten(node.props.style) ?? {};

const toCssValue = (value: unknown): string | undefined => {
  if (value === undefined || value === null) {
    return undefined;
  }

  return typeof value === 'number' ? `${value}px` : String(value);
};

const isType = (node: ReactTestInstance, ...types: string[]) =>
  types.includes(node.type as string);

// Returns the elements around the first text, starting with the outermost.
const getTextPath = (node: ReactTestInstance): ReactTestInstance[] | null => {
  if (isType(node, 'TextInput')) {
    return [node];
  }

  let result: ReactTestInstance[] | null = null;

  getHostChildren(node).some((child) => {
    if (typeof child === 'string') {
      result = child.trim() ? [node] : null;
    } else {
      const path = getTextPath(child);
      result = path && [node, ...path];
    }

    return result;
  });

  return result;
};

const getTextStyles = (path: ReactTestInstance[]): Styles => {
  // Only texts pass on their style.
  const style: NativeStyle = Object.assign(
    {},
    ...path
      .filter((node) => isType(node, 'Text', 'TextInput'))
      .map((node) => getStyle(node)),
  );
  const get = (name: string) =>
    style[name] === undefined ? undefined : String(style[name]);
  const line = get('textDecorationLine') ?? 'none';

  return Object.fromEntries(
    Object.entries({
      color: get('color'),
      'font-size': toCssValue(style.fontSize),
      'font-style': get('fontStyle'),
      'font-weight': get('fontWeight'),
      'line-height': toCssValue(style.lineHeight),
      'text-align': get('textAlign'),
      'text-transform': get('textTransform'),
      'text-decoration-line': line,
      'text-decoration-color':
        line === 'none'
          ? undefined
          : (get('textDecorationColor') ?? get('color')),
    }).filter((entry): entry is [string, string] => entry[1] !== undefined),
  );
};

// Values by priority, e.g. marginTop, marginVertical and margin.
const getSide = (style: NativeStyle, name: string, side: string) => {
  const axis = ['top', 'bottom'].includes(side) ? 'Vertical' : 'Horizontal';

  return (
    style[`${name}${capitalize(side)}`] ??
    style[`${name}${LOGICAL[side]}`] ??
    style[`${name}${axis}`] ??
    style[name]
  );
};

const getBoxStyles = (style: NativeStyle): Styles => {
  const result: Styles = {};
  const set = (name: string, value: unknown) => {
    const cssValue = toCssValue(value);

    if (cssValue !== undefined) {
      result[name] = cssValue;
    }
  };

  set('background-color', style.backgroundColor);
  set(
    'opacity',
    style.opacity === undefined ? undefined : String(style.opacity),
  );

  sides.forEach((side) => {
    const width =
      style[`border${capitalize(side)}Width`] ?? style.borderWidth ?? 0;

    set(`margin-${side}`, getSide(style, 'margin', side));
    set(`padding-${side}`, getSide(style, 'padding', side));
    set(`border-${side}-width`, width);

    if (Number(width) > 0) {
      set(
        `border-${side}-color`,
        style[`border${capitalize(side)}Color`] ?? style.borderColor,
      );
      set(`border-${side}-style`, style.borderStyle ?? 'solid');
    }
  });

  CORNERS.forEach(([vertical, horizontal]) => {
    set(
      `border-${vertical}-${horizontal}-radius`,
      style[`border${capitalize(vertical)}${capitalize(horizontal)}Radius`] ??
        style[`border${capitalize(vertical)}${LOGICAL[horizontal]}Radius`] ??
        style.borderRadius,
    );
  });

  return result;
};

const UNITLESS = /^(opacity|flex-(grow|shrink)|font-weight|z-index)$/;

const measureElement = (
  node: ReactTestInstance,
  properties?: string[],
): Styles => {
  const style = getStyle(node);

  if (properties) {
    const boxStyles = getBoxStyles(style);

    return Object.fromEntries(
      properties
        .map((property) => {
          const value =
            style[toCamelCase(property)] ??
            (/^(row|column)-gap$/.test(property) ? style.gap : undefined);

          return [
            property,
            boxStyles[property] ??
              (UNITLESS.test(property) && value !== undefined
                ? String(value)
                : toCssValue(value)),
          ];
        })
        .filter((entry): entry is [string, string] => entry[1] !== undefined),
    );
  }

  if (style.display === 'none') {
    return { display: 'none' };
  }

  const path = getTextPath(node);

  return { ...getBoxStyles(style), ...(path && getTextStyles(path)) };
};

const findPart = (
  renderer: ReactTestRenderer,
  path: string,
): ReactTestInstance | null | undefined => {
  const [id, ...indexes] = path.split('/');
  const [start] = renderer.root.findAll(
    (node) => isHost(node) && node.props.testID === id,
  );

  return indexes.reduce<ReactTestInstance | null | undefined>(
    (current, index) => {
      if (!current) {
        return current;
      }

      if (index === '-1') {
        const parent = getHostParent(current);
        const siblings = parent ? getHostChildren(parent).filter(isHost) : [];

        return siblings[siblings.indexOf(current) - 1];
      }

      return getHostChildren(current).filter(isHost)[Number(index)];
    },
    start,
  );
};

// Returns the same as measure, but only the styles and not the layout.
export default function measureNative(
  renderer: ReactTestRenderer,
  { parts, nativeParts, properties = {} }: Omit<Case, 'element'>,
): Measurement {
  const result: Measurement = {};

  renderer.root
    .findAll((node) => isHost(node) && node.props.testID)
    .forEach((node) => {
      const name = node.props.testID;

      if (!result[name]) {
        result[name] = measureElement(node, properties[name]);
      }
    });

  Object.entries({ ...parts, ...nativeParts }).forEach(([name, path]) => {
    const node = findPart(renderer, path);

    if (node) {
      result[name] = measureElement(node, properties[name]);
    }
  });

  return result;
}
