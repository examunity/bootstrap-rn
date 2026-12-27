// Web: Compiles react native style properties to css rules.
//
// Follows the semantics of react-native-web's style sheet compiler (preprocess
// and atomic, MIT, Copyright (c) Nicolas Gallagher), so that compiled styles
// render like styles of StyleSheet.create. Differences:
// - Colors are passed to the browser as they are (no conversion to rgba).
// - Only vendor prefixes that current browsers still need are added.
// - Only left-to-right layouts are supported so far.
import hash from './hash';
import { SELF } from './createCssStyle.web';

type Style = Record<string, unknown>;

/**
 * Values
 */

const UNITLESS_PROPS = new Set([
  'animationIterationCount',
  'aspectRatio',
  'borderImageOutset',
  'borderImageSlice',
  'borderImageWidth',
  'columnCount',
  'flex',
  'flexGrow',
  'flexOrder',
  'flexPositive',
  'flexShrink',
  'flexNegative',
  'fontWeight',
  'gridRow',
  'gridRowEnd',
  'gridRowGap',
  'gridRowStart',
  'gridColumn',
  'gridColumnEnd',
  'gridColumnGap',
  'gridColumnStart',
  'lineClamp',
  'opacity',
  'order',
  'orphans',
  'tabSize',
  'widows',
  'zIndex',
  'zoom',
  'fillOpacity',
  'floodOpacity',
  'stopOpacity',
  'strokeDasharray',
  'strokeDashoffset',
  'strokeMiterlimit',
  'strokeOpacity',
  'strokeWidth',
  'scale',
  'scaleX',
  'scaleY',
  'scaleZ',
  'shadowOpacity',
]);

const COLOR_PROPS = new Set([
  'backgroundColor',
  'borderColor',
  'borderTopColor',
  'borderRightColor',
  'borderBottomColor',
  'borderLeftColor',
  'color',
  'shadowColor',
  'textDecorationColor',
  'textShadowColor',
]);

/* eslint-disable no-bitwise */
// Numbers are react native colors (0xRRGGBBAA).
const normalizeColor = (color: unknown, opacity = 1) => {
  if (color == null) {
    return undefined;
  }

  const value =
    typeof color === 'number'
      ? `rgba(${(color >>> 24) & 255},${(color >>> 16) & 255},${
          (color >>> 8) & 255
        },${(color & 255) / 255})`
      : String(color);

  if (opacity >= 1) {
    return value;
  }

  const percentage = Math.round(Math.max(opacity, 0) * 10000) / 100;

  return `color-mix(in srgb, ${value} ${percentage}%, transparent)`;
};
/* eslint-enable no-bitwise */

const normalizeValue = (value: unknown, prop?: string) => {
  if (prop && COLOR_PROPS.has(prop)) {
    return normalizeColor(value);
  }

  if (typeof value === 'number' && (!prop || !UNITLESS_PROPS.has(prop))) {
    return `${value}px`;
  }

  return value;
};

/**
 * Preprocess (react native properties to web properties)
 */

type Offset = { width?: number; height?: number };

const DEFAULT_OFFSET: Offset = { width: 0, height: 0 };

const joinValues = (...values: unknown[]) =>
  values.some((value) => value == null) ? undefined : values.join(' ');

const createBoxShadowValue = (style: Style) => {
  const { width, height } = (style.shadowOffset as Offset) || DEFAULT_OFFSET;

  return joinValues(
    normalizeValue(width),
    normalizeValue(height),
    normalizeValue(style.shadowRadius || 0),
    normalizeColor(
      style.shadowColor || 'black',
      (style.shadowOpacity as number | undefined) ?? 1,
    ),
  );
};

const createTextShadowValue = (style: Style) => {
  const { width, height } =
    (style.textShadowOffset as Offset) || DEFAULT_OFFSET;
  const radius = style.textShadowRadius || 0;
  const color = normalizeValue(style.textShadowColor, 'textShadowColor');

  if (!color || (height === 0 && width === 0 && radius === 0)) {
    return undefined;
  }

  return joinValues(
    normalizeValue(width),
    normalizeValue(height),
    normalizeValue(radius),
    color,
  );
};

type BoxShadow = {
  offsetX?: number | string;
  offsetY?: number | string;
  blurRadius?: number | string;
  spreadDistance?: number | string;
  color?: string;
  inset?: boolean;
};

// { offsetX: 1, offsetY: 2, color: 'red', inset: true } => 'inset 1px 2px 0 0 red'
const mapBoxShadow = (boxShadow: BoxShadow | string) => {
  if (typeof boxShadow === 'string') {
    return boxShadow;
  }

  const position = boxShadow.inset ? 'inset ' : '';
  const offsetX = normalizeValue(boxShadow.offsetX) || 0;
  const offsetY = normalizeValue(boxShadow.offsetY) || 0;
  const blurRadius = normalizeValue(boxShadow.blurRadius) || 0;
  const spreadDistance = normalizeValue(boxShadow.spreadDistance) || 0;
  const color = normalizeColor(boxShadow.color) || 'black';

  return `${position}${offsetX} ${offsetY} ${blurRadius} ${spreadDistance} ${color}`;
};

// [{ scale: 2 }, { translateX: 20 }] => 'scale(2) translateX(20px)'
const mapTransform = (transform: Record<string, unknown>) => {
  const type = Object.keys(transform)[0];
  const value = transform[type];

  if (type === 'matrix' || type === 'matrix3d') {
    return `${type}(${(value as number[]).join(',')})`;
  }

  return `${type}(${normalizeValue(value, type)})`;
};

const PROPERTIES_STANDARD: Record<string, string> = {
  borderBottomEndRadius: 'borderEndEndRadius',
  borderBottomStartRadius: 'borderEndStartRadius',
  borderTopEndRadius: 'borderStartEndRadius',
  borderTopStartRadius: 'borderStartStartRadius',
  borderEndColor: 'borderInlineEndColor',
  borderEndStyle: 'borderInlineEndStyle',
  borderEndWidth: 'borderInlineEndWidth',
  borderStartColor: 'borderInlineStartColor',
  borderStartStyle: 'borderInlineStartStyle',
  borderStartWidth: 'borderInlineStartWidth',
  end: 'insetInlineEnd',
  marginEnd: 'marginInlineEnd',
  marginHorizontal: 'marginInline',
  marginStart: 'marginInlineStart',
  marginVertical: 'marginBlock',
  paddingEnd: 'paddingInlineEnd',
  paddingHorizontal: 'paddingInline',
  paddingStart: 'paddingInlineStart',
  paddingVertical: 'paddingBlock',
  start: 'insetInlineStart',
};

const SHADOW_PROPS = [
  'shadowColor',
  'shadowOffset',
  'shadowOpacity',
  'shadowRadius',
];

const TEXT_SHADOW_PROPS = [
  'textShadowColor',
  'textShadowOffset',
  'textShadowRadius',
];

const IGNORED_PROPS = new Set([
  'elevation',
  'overlayColor',
  'resizeMode',
  'tintColor',
  ...SHADOW_PROPS,
  ...TEXT_SHADOW_PROPS,
]);

export function preprocess(originalStyle: object) {
  const style = originalStyle as Style;
  const result: Style = {};

  if (SHADOW_PROPS.some((prop) => style[prop] != null)) {
    const boxShadow = createBoxShadowValue(style);

    if (boxShadow != null) {
      result.boxShadow = boxShadow;
    }
  }

  Object.keys(style).forEach((originalProp) => {
    const prop = PROPERTIES_STANDARD[originalProp] || originalProp;
    let value = style[originalProp];

    if (
      IGNORED_PROPS.has(originalProp) ||
      (prop !== originalProp && style[prop] != null)
    ) {
      return;
    }

    if (prop === 'aspectRatio' && typeof value === 'number') {
      result[prop] = value.toString();
    } else if (prop === 'boxShadow') {
      if (Array.isArray(value)) {
        value = value.map(mapBoxShadow).join(', ');
      }
      result.boxShadow = result.boxShadow
        ? `${value}, ${result.boxShadow}`
        : value;
    } else if (prop === 'fontVariant') {
      result[prop] =
        Array.isArray(value) && value.length > 0 ? value.join(' ') : value;
    } else if (prop === 'textAlignVertical') {
      if (style.verticalAlign == null) {
        result.verticalAlign = value === 'center' ? 'middle' : value;
      }
    } else if (prop === 'transform') {
      result[prop] = Array.isArray(value)
        ? value.map(mapTransform).join(' ')
        : value;
    } else if (prop === 'transformOrigin') {
      result[prop] = Array.isArray(value)
        ? value.map((item) => normalizeValue(item)).join(' ')
        : value;
    } else {
      result[prop] = value;
    }
  });

  if (TEXT_SHADOW_PROPS.some((prop) => style[prop] != null)) {
    const textShadow = createTextShadowValue(style);

    if (textShadow != null) {
      result.textShadow = style.textShadow
        ? `${style.textShadow}, ${textShadow}`
        : textShadow;
    }
  }

  return result;
}

/**
 * Declarations (web properties to css declarations)
 */

const SYSTEM_FONT_STACK =
  '-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif';

const MONOSPACE_FONT_STACK = 'monospace,monospace';

// Shorthand properties are expanded to longhand properties, so that the more
// specific property wins like in react native (e.g. paddingTop over padding).
const SHORTHAND_PROPS: Record<string, string[]> = {
  borderColor: [
    'borderTopColor',
    'borderRightColor',
    'borderBottomColor',
    'borderLeftColor',
  ],
  borderBlockColor: ['borderTopColor', 'borderBottomColor'],
  borderInlineColor: ['borderRightColor', 'borderLeftColor'],
  borderRadius: [
    'borderTopLeftRadius',
    'borderTopRightRadius',
    'borderBottomRightRadius',
    'borderBottomLeftRadius',
  ],
  borderStyle: [
    'borderTopStyle',
    'borderRightStyle',
    'borderBottomStyle',
    'borderLeftStyle',
  ],
  borderBlockStyle: ['borderTopStyle', 'borderBottomStyle'],
  borderInlineStyle: ['borderRightStyle', 'borderLeftStyle'],
  borderWidth: [
    'borderTopWidth',
    'borderRightWidth',
    'borderBottomWidth',
    'borderLeftWidth',
  ],
  borderBlockWidth: ['borderTopWidth', 'borderBottomWidth'],
  borderInlineWidth: ['borderRightWidth', 'borderLeftWidth'],
  insetBlock: ['top', 'bottom'],
  insetInline: ['left', 'right'],
  marginBlock: ['marginTop', 'marginBottom'],
  marginInline: ['marginRight', 'marginLeft'],
  paddingBlock: ['paddingTop', 'paddingBottom'],
  paddingInline: ['paddingRight', 'paddingLeft'],
  overflow: ['overflowX', 'overflowY'],
  overscrollBehavior: ['overscrollBehaviorX', 'overscrollBehaviorY'],
  borderBlockStartColor: ['borderTopColor'],
  borderBlockStartStyle: ['borderTopStyle'],
  borderBlockStartWidth: ['borderTopWidth'],
  borderBlockEndColor: ['borderBottomColor'],
  borderBlockEndStyle: ['borderBottomStyle'],
  borderBlockEndWidth: ['borderBottomWidth'],
  borderEndStartRadius: ['borderBottomLeftRadius'],
  borderEndEndRadius: ['borderBottomRightRadius'],
  borderStartStartRadius: ['borderTopLeftRadius'],
  borderStartEndRadius: ['borderTopRightRadius'],
  insetBlockEnd: ['bottom'],
  insetBlockStart: ['top'],
  marginBlockStart: ['marginTop'],
  marginBlockEnd: ['marginBottom'],
  paddingBlockStart: ['paddingTop'],
  paddingBlockEnd: ['paddingBottom'],
};

// Properties that current browsers (Safari) still need prefixed.
const WEBKIT_PROPS = new Set([
  'userSelect',
  'backdropFilter',
  'textSizeAdjust',
  'boxDecorationBreak',
  'mask',
  'maskImage',
  'maskPosition',
  'maskRepeat',
  'maskSize',
]);

const toDomStyle = (style: Style) => {
  const result: Style = {};

  Object.entries(style).forEach(([prop, value]) => {
    if (value == null) {
      return;
    }

    if (prop === 'backgroundClip') {
      // Only "text" is supported like in react-native-web.
      if (value === 'text') {
        result.backgroundClip = value;
        result.WebkitBackgroundClip = value;
      }
    } else if (prop === 'flex' && value === -1) {
      result.flexGrow = 0;
      result.flexShrink = 1;
      result.flexBasis = 'auto';
    } else if (prop === 'font') {
      result.font = String(value).replace('System', SYSTEM_FONT_STACK);
    } else if (prop === 'fontFamily') {
      const stack = String(value).split(/,\s*/);
      const index = stack.indexOf('System');

      if (index > -1) {
        stack[index] = SYSTEM_FONT_STACK;
        result.fontFamily = stack.join(',');
      } else {
        result.fontFamily =
          value === 'monospace' ? MONOSPACE_FONT_STACK : value;
      }
    } else if (prop === 'writingDirection') {
      result.direction = value;
    } else {
      const normalized = normalizeValue(value, prop);
      const longhands = SHORTHAND_PROPS[prop];

      if (longhands) {
        longhands.forEach((longhand) => {
          result[longhand] = normalized;
        });
      } else {
        result[prop] = normalized;
      }
    }
  });

  return result;
};

const hyphenate = (prop: string) =>
  prop.replace(/[A-Z]/g, (char) => `-${char.toLowerCase()}`);

const createDeclarationBlock = (style: Style) => {
  const declarations: string[] = [];

  Object.entries(toDomStyle(style)).forEach(([prop, value]) => {
    if (value == null) {
      return;
    }

    const name = hyphenate(prop);

    if (WEBKIT_PROPS.has(prop)) {
      declarations.push(`-webkit-${name}:${value}`);
    }

    declarations.push(`${name}:${value}`);
  });

  // Vendor prefixed properties come first.
  return `{${declarations.sort().join(';')};}`;
};

/**
 * Rules
 */

// Order of the rules in react-native-web's style sheet: Shorthand properties
// come before longhand properties, so that longhand properties win.
const ATOMIC_ORDER = 3;

const CUSTOM_ORDER: Record<string, number> = {
  borderColor: 2,
  borderRadius: 2,
  borderStyle: 2,
  borderWidth: 2,
  display: 2,
  flex: 2,
  inset: 2,
  margin: 2,
  overflow: 2,
  overscrollBehavior: 2,
  padding: 2,
  transition: 2,
  insetBlock: 2.1,
  insetInline: 2.1,
  marginInline: 2.1,
  marginBlock: 2.1,
  paddingInline: 2.1,
  paddingBlock: 2.1,
  borderBlockStartColor: 2.2,
  borderBlockStartStyle: 2.2,
  borderBlockStartWidth: 2.2,
  borderBlockEndColor: 2.2,
  borderBlockEndStyle: 2.2,
  borderBlockEndWidth: 2.2,
  borderInlineStartColor: 2.2,
  borderInlineStartStyle: 2.2,
  borderInlineStartWidth: 2.2,
  borderInlineEndColor: 2.2,
  borderInlineEndStyle: 2.2,
  borderInlineEndWidth: 2.2,
  borderEndStartRadius: 2.2,
  borderEndEndRadius: 2.2,
  borderStartStartRadius: 2.2,
  borderStartEndRadius: 2.2,
  insetBlockEnd: 2.2,
  insetBlockStart: 2.2,
  insetInlineEnd: 2.2,
  insetInlineStart: 2.2,
  marginBlockStart: 2.2,
  marginBlockEnd: 2.2,
  marginInlineStart: 2.2,
  marginInlineEnd: 2.2,
  paddingBlockStart: 2.2,
  paddingBlockEnd: 2.2,
  paddingInlineStart: 2.2,
  paddingInlineEnd: 2.2,
};

// Logical properties and values in a left-to-right layout.
// TODO: Support right-to-left layouts.
const LOGICAL_PROPS: Record<string, string> = {
  borderStartStartRadius: 'borderTopLeftRadius',
  borderStartEndRadius: 'borderTopRightRadius',
  borderEndStartRadius: 'borderBottomLeftRadius',
  borderEndEndRadius: 'borderBottomRightRadius',
  borderInlineStartColor: 'borderLeftColor',
  borderInlineStartStyle: 'borderLeftStyle',
  borderInlineStartWidth: 'borderLeftWidth',
  borderInlineEndColor: 'borderRightColor',
  borderInlineEndStyle: 'borderRightStyle',
  borderInlineEndWidth: 'borderRightWidth',
  insetInlineEnd: 'right',
  insetInlineStart: 'left',
  marginInlineStart: 'marginLeft',
  marginInlineEnd: 'marginRight',
  paddingInlineStart: 'paddingLeft',
  paddingInlineEnd: 'paddingRight',
};

const LOGICAL_VALUE_PROPS = ['clear', 'float', 'textAlign'];

const LOGICAL_VALUES: Record<string, string> = { start: 'left', end: 'right' };

const resolveLogical = (srcProp: string, value: unknown): [string, unknown] => {
  if (LOGICAL_VALUE_PROPS.includes(srcProp)) {
    return [srcProp, LOGICAL_VALUES[value as string] || value];
  }

  if (srcProp === 'transitionProperty') {
    const values = Array.isArray(value) ? value : [value];
    return [
      srcProp,
      values
        .map((item) =>
          typeof item === 'string' && LOGICAL_PROPS[item]
            ? hyphenate(LOGICAL_PROPS[item])
            : item,
        )
        .join(','),
    ];
  }

  return [LOGICAL_PROPS[srcProp] || srcProp, value];
};

const createKeyframes = (keyframes: Record<string, Style>) => {
  const name = `brn-${hash(`keyframes${JSON.stringify(keyframes)}`)}`;
  const steps = Object.entries(keyframes)
    .map(([step, style]) => `${step}${createDeclarationBlock(style)}`)
    .join('');

  return { name, rule: `@keyframes ${name}{${steps}}` };
};

// Rules use SELF as placeholder for the element selector. Global rules (e.g.
// keyframes) don't depend on the element.
const createRules = (prop: string, value: unknown) => {
  const rules: string[] = [];
  const globalRules: string[] = [];

  switch (prop) {
    case 'animationKeyframes': {
      const names = (Array.isArray(value) ? value : [value]).map(
        (keyframes) => {
          // Names of external animations.
          if (typeof keyframes === 'string') {
            return keyframes;
          }
          const { name, rule } = createKeyframes(keyframes);
          globalRules.push(rule);
          return name;
        },
      );
      rules.push(
        `${SELF}${createDeclarationBlock({ animationName: names.join(',') })}`,
      );
      break;
    }
    case 'placeholderTextColor': {
      const block = createDeclarationBlock({ color: value, opacity: 1 });
      rules.push(`${SELF}::placeholder${block}`);
      break;
    }
    case 'transition': {
      rules.push(`${SELF}${createDeclarationBlock({ transition: value })}`);
      // Like Bootstrap's transition mixin.
      if (value !== 'none') {
        rules.push(
          `@media (prefers-reduced-motion: reduce){${SELF}${createDeclarationBlock({ transition: 'none' })}}`,
        );
      }
      break;
    }
    // Polyfill for the additional pointerEvents values of react native.
    case 'pointerEvents': {
      // [element, children]
      const values: Record<string, [string, string | null]> = {
        auto: ['auto!important', null],
        none: ['none!important', 'none'],
        'box-none': ['none!important', 'auto'],
        'box-only': ['auto!important', 'none'],
      };
      const [own, children] = values[value as string] || [value, null];
      if (children) {
        rules.push(
          `${SELF}>* ${createDeclarationBlock({ pointerEvents: children })}`,
        );
      }
      rules.push(`${SELF}${createDeclarationBlock({ pointerEvents: own })}`);
      break;
    }
    case 'scrollbarWidth': {
      if (value === 'none') {
        rules.push(`${SELF}::-webkit-scrollbar{display:none}`);
      }
      rules.push(`${SELF}${createDeclarationBlock({ scrollbarWidth: value })}`);
      break;
    }
    default:
      rules.push(`${SELF}${createDeclarationBlock({ [prop]: value })}`);
  }

  return { rules, globalRules };
};

type CompiledDeclaration = {
  rules: string[];
  globalRules: string[];
  order: number;
};

const cache = new Map<string, CompiledDeclaration>();

// Compiles a single (preprocessed) property, e.g. paddingTop: 4 to
// "SELF{padding-top:4px;}".
export function compileDeclaration(
  srcProp: string,
  srcValue: unknown,
): CompiledDeclaration {
  const key = `${srcProp}:${JSON.stringify(srcValue)}`;
  const cached = cache.get(key);

  if (cached) {
    return cached;
  }

  const [prop, value] = resolveLogical(srcProp, srcValue);
  const result = {
    ...createRules(prop, value),
    order: CUSTOM_ORDER[srcProp] || ATOMIC_ORDER,
  };

  cache.set(key, result);

  return result;
}
