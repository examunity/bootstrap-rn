// Web: Css classes for compiled styles (see createStyle.web.ts), inserted into
// react-native-web's style sheet.
import * as dom from 'react-native-web/dist/exports/StyleSheet/dom';
import hash from './hash';

export type CssStyle = { $$css: true } & Record<string, string>;

// Interaction states in Bootstrap's order (see createStyle.web.ts).
export type State = 'hover' | 'focus' | 'focus-visible' | 'active';

export type CssEntry = {
  media: string[];
  // Rules with SELF as placeholder for the element selector.
  rules: string[];
};

// Entries by style key (property + states + media), see createStyle.web.ts.
// The order includes the offsets of media queries and states, the base order
// is the one of the property only.
export type CssEntries = Record<
  string,
  { entries: CssEntry[]; order: number; baseOrder: number; states: State[] }
>;

export const SELF = '__brn_self__';

// A handle to react-native-web's (single) style sheet. Rules inserted here are
// ordered together with react-native-web's own rules and are part of
// StyleSheet.getSheet() for server-side rendering. This is the only internal
// module of react-native-web that is used (see react-native-web.d.ts).
if (typeof dom.createSheet !== 'function') {
  throw new Error(
    'bootstrap-rn: This version of react-native-web is not supported (StyleSheet/dom is missing).',
  );
}

const sheet = dom.createSheet();

export function insertRule(rule: string, order: number) {
  sheet.insert(rule, order);
}

const wrapMedia = (media: string[], rule: string) =>
  media.reduceRight((acc, query) => `@media ${query}{${acc}}`, rule);

// Disabled elements don't get hover and active states, like in react-native
// (react-native-web sets aria-disabled and lets pointer events through to the
// children of disabled pressables).
const getPseudoClasses = (states: State[]) => {
  const guard = states.some((state) => state === 'hover' || state === 'active')
    ? ':not([aria-disabled="true"])'
    : '';

  return `${states.map((state) => `:${state}`).join('')}${guard}`;
};

// The selector of the element (relative to the class, see buildClass). The
// specificity of :where() is zero, so all classes have the same specificity
// and the order in the style sheet decides (see createStyle.web.ts).
const getSelector = (states: State[]) =>
  states.length === 0 ? '&' : `&:where(${getPseudoClasses(states)})`;

const buildClass = (entries: CssEntry[], order: number, states: State[]) => {
  const selector = getSelector(states);
  // Hover states only apply to devices with a hover capable pointer (no
  // sticky hover on touch devices), like in react-native-web.
  const extraMedia = states.includes('hover') ? ['(hover:hover)'] : [];

  const body = entries
    .map(({ media, rules }) =>
      wrapMedia(
        [...media, ...extraMedia],
        rules.map((rule) => rule.split(SELF).join(selector)).join(''),
      ),
    )
    .join('');

  // Equal rules of different states (basic, interaction) must not share a
  // class, because the order in the style sheet differs.
  const className = `brn-${hash(`${order}:${body}`)}`;

  return { className, cssText: `.${className}{${body}}` };
};

type ClassInfo = {
  entries: CssEntry[];
  order: number;
  baseOrder: number;
  states: State[];
};

// Entries of the created classes, so that their custom property variants can
// be created (see getGroupStyles).
const classInfos = new Map<string, ClassInfo>();

const insertClass = (entries: CssEntry[], order: number, states: State[]) => {
  const result = buildClass(entries, order, states);
  insertRule(result.cssText, order);
  return result.className;
};

export function createCssStyle(entries: CssEntries) {
  const style = { $$css: true } as CssStyle;

  Object.entries(entries).forEach(
    ([key, { entries: items, order, baseOrder, states }]) => {
      const className = insertClass(items, order, states);
      style[key] = className;

      if (!classInfos.has(className)) {
        classInfos.set(className, {
          entries: items,
          order,
          baseOrder,
          states,
        });
      }
    },
  );

  return style;
}

// Returns the property of a style key, e.g. "color" for
// "color:hover@(min-width: 768px)".
export const getBaseProp = (key: string) => key.split(/[:@]/)[0];

// Returns the states of a style key, e.g. ["hover", "focus"] for
// "color:hover:focus@(min-width: 768px)".
export const getStates = (key: string) => {
  const end = key.indexOf('@');
  return (end === -1 ? key : key.slice(0, end)).split(':').slice(1);
};

/**
 * Group styles
 *
 * The text styles of an interactive element (e.g. the text color of a button)
 * depend on the interaction states of the element, but they are applied to its
 * text elements. So the element (the group) sets the values as custom
 * properties in all its states and media queries, and its text elements read
 * them. Custom properties are inherited, so the closest group wins, e.g. the
 * text of a button in a hovered list group item keeps the button's color.
 * Only properties with a basic value (or one inherited from an outer group)
 * are passed, so the custom properties are always set (see
 * getConvertibleProps).
 */

// Prefix of the custom properties of text styles.
const VAR_PREFIX = '--brn-text-';

type Declaration = [name: string, value: string];

// Returns the declarations of rules for the element itself, e.g.
// [["color", "red"]] for "SELF{color:red;}". Returns null if a rule targets
// other elements (e.g. "SELF::placeholder{…}") or can't be passed as custom
// property (!important).
const getDeclarations = (rules: string[]): Declaration[] | null => {
  const prefix = `${SELF}{`;
  const declarations: Declaration[] = [];

  const valid = rules.every(
    (rule) =>
      rule.startsWith(prefix) &&
      rule.endsWith('}') &&
      rule
        .slice(prefix.length, -1)
        .split(';')
        .filter(Boolean)
        .every((declaration) => {
          const index = declaration.indexOf(':');

          if (index === -1 || declaration.includes('!important')) {
            return false;
          }

          declarations.push([
            declaration.slice(0, index),
            declaration.slice(index + 1),
          ]);
          return true;
        }),
  );

  return valid && declarations.length > 0 ? declarations : null;
};

const toRule = (declarations: Declaration[]) =>
  `${SELF}{${declarations.map(([name, value]) => `${name}:${value}`).join(';')};}`;

const toVar = (name: string) => `${VAR_PREFIX}${name}`;

type GroupClasses = {
  // Class of the group, which sets the custom properties (same states and
  // media queries as the original class).
  setter: string;
  // Class of the text elements, which reads the custom properties.
  reader: string;
};

const groupClasses = new Map<string, GroupClasses | null>();

// Reader classes, which an inner group passes on to its text elements as they
// are (the values are inherited from the outer group then).
const readerClasses = new Set<string>();

const getGroupClasses = (className: string) => {
  if (groupClasses.has(className)) {
    return groupClasses.get(className) as GroupClasses | null;
  }

  const info = classInfos.get(className);
  const entries = info
    ? info.entries.map(({ media, rules }) => ({
        media,
        declarations: getDeclarations(rules),
      }))
    : [];

  let result: GroupClasses | null = null;

  if (info && entries.every(({ declarations }) => declarations)) {
    const names = [
      ...new Set(
        entries.flatMap(({ declarations }) =>
          (declarations as Declaration[]).map(([name]) => name),
        ),
      ),
    ];

    result = {
      setter: insertClass(
        entries.map(({ media, declarations }) => ({
          media,
          rules: [
            toRule(
              (declarations as Declaration[]).map(([name, value]) => [
                toVar(name),
                value,
              ]),
            ),
          ],
        })),
        info.order,
        info.states,
      ),
      reader: insertClass(
        [
          {
            media: [],
            rules: [toRule(names.map((n) => [n, `var(${toVar(n)})`]))],
          },
        ],
        info.baseOrder,
        [],
      ),
    };

    readerClasses.add(result.reader);
  }

  groupClasses.set(className, result);

  return result;
};

type CssObject = Record<string, unknown> & { $$css: true };

const isCss = (style: unknown): style is CssObject =>
  !!style && typeof style === 'object' && '$$css' in style;

type ConvertedItem = {
  group: CssObject | null;
  text: object;
};

const convertedItems = new WeakMap<object, Map<string, ConvertedItem>>();

const convertItem = (item: CssObject, props: Set<string>): ConvertedItem => {
  const itemProps = [...new Set(Object.keys(item).map(getBaseProp))].filter(
    (prop) => props.has(prop),
  );
  const id = itemProps.join('|');

  if (!id) {
    return { group: null, text: item };
  }

  const cache = convertedItems.get(item) || new Map<string, ConvertedItem>();
  const cached = cache.get(id);

  if (cached) {
    return cached;
  }

  const group = { $$css: true } as CssObject;
  const text = {} as CssObject;
  let changed = false;

  Object.entries(item).forEach(([key, value]) => {
    const prop = getBaseProp(key);

    // Readers of an outer group are passed on as they are (the values are
    // inherited from the outer group).
    if (
      key.startsWith('$$') ||
      !props.has(prop) ||
      typeof value !== 'string' ||
      readerClasses.has(value)
    ) {
      text[key] = value;
      return;
    }

    // All classes of the given properties can be converted (see
    // getConvertibleProps).
    const classes = getGroupClasses(value) as GroupClasses;

    group[toVar(key)] = classes.setter;
    text[prop] = classes.reader;
    changed = true;
  });

  const result = changed ? { group, text } : { group: null, text: item };

  cache.set(id, result);
  convertedItems.set(item, cache);

  return result;
};

// Returns the properties that can be converted, which keep the states of the
// text element otherwise:
// - All classes of the property can be converted (or are readers of an outer
//   group). Otherwise the reader would replace the classes of the property
//   that are kept (same key) or vice versa.
// - The property has a basic value without conditions (or a reader of an outer
//   group). Otherwise the custom properties wouldn't be set in all states and
//   media queries, and the reader would fall back to the inherited value (or
//   the value of an outer group would apply).
const getConvertibleProps = (
  items: unknown[],
  candidates: Set<string>,
  excluded: Set<string>,
) => {
  const props = new Set([...candidates].filter((prop) => !excluded.has(prop)));
  const based = new Set<string>();

  items.forEach((item) => {
    if (!isCss(item)) {
      return;
    }

    Object.entries(item).forEach(([key, value]) => {
      const prop = getBaseProp(key);

      if (key.startsWith('$$') || !props.has(prop)) {
        return;
      }

      if (
        typeof value !== 'string' ||
        (!readerClasses.has(value) && !getGroupClasses(value))
      ) {
        props.delete(prop);
      } else if (key === prop) {
        based.add(prop);
      }
    });
  });

  return new Set([...props].filter((prop) => based.has(prop)));
};

// Compiles the values of the given properties in styles that are no css
// objects (e.g. styles registered with StyleSheet.create of react-native) to
// classes, which can be converted. Returns the compiled styles and the
// properties that couldn't be compiled. See cascadeStyle.web.ts.
export type CompileStyles = (
  items: unknown[],
  props: Set<string>,
) => [unknown[], Set<string>];

// Splits the (cascaded) text styles of an interactive element into the style
// of the element (the group), which sets the values of properties with
// interaction states as custom properties, and the text styles, which read
// them (see above). Results are cached, so that styleq's cache (based on
// object identity) keeps working.
export function getGroupStyles(
  style: unknown,
  compileStyles: CompileStyles,
): [object[] | null, unknown[]] {
  const items = (Array.isArray(style) ? style.flat(Infinity) : [style]).filter(
    Boolean,
  );

  // Properties with interaction states.
  const candidates = new Set<string>();

  items.forEach((item) => {
    if (isCss(item)) {
      Object.keys(item).forEach((key) => {
        if (!key.startsWith('$$') && getStates(key).length > 0) {
          candidates.add(getBaseProp(key));
        }
      });
    }
  });

  if (candidates.size === 0) {
    return [null, items];
  }

  const [compiledItems, excluded] = compileStyles(items, candidates);
  const props = getConvertibleProps(compiledItems, candidates, excluded);

  if (props.size === 0) {
    return [null, items];
  }

  const group: object[] = [];

  const text = compiledItems.map((item) => {
    if (!isCss(item)) {
      return item;
    }

    const converted = convertItem(item, props);

    if (converted.group) {
      group.push(converted.group);
    }

    return converted.text;
  });

  if (group.length === 0) {
    return [null, items];
  }

  return [group, text];
}
