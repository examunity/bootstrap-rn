// Web: Applies the array order of styles to css classes like the JS
// implementation (see useStyle) and react-native do.
import { StyleSheet } from 'react-native';
import createStyle from './createStyle.web';
import { getBaseProp } from './createCssStyle.web';
import type { StyleDefinition } from './transform';

// On web, StyleSheet is callable and returns the class names and the inline
// style of the given styles.
const resolve = StyleSheet as unknown as (
  style: unknown,
) => [string, object | null];

type Condition = {
  min: number;
  max: number;
  // Media features other than min-width / max-width.
  features: string[];
};

const UNCONDITIONAL: Condition = { min: 0, max: Infinity, features: [] };

const WIDTH_FEATURE = /^\((min|max)-width:\s*([\d.]+)px\)$/;

const conditions = new Map<string, Condition>();

// Parses the condition of a style key (see createStyle.web.ts), e.g.
// "flexBasis@(min-width: 768px) and (max-width: 991.98px)".
const getCondition = (key: string): Condition => {
  const cached = conditions.get(key);

  if (cached) {
    return cached;
  }

  const query = key.slice(getBaseProp(key).length + 1);
  const condition: Condition = { ...UNCONDITIONAL, features: [] };

  if (query) {
    query.split(' and ').forEach((feature) => {
      const match = feature.match(WIDTH_FEATURE);

      if (!match) {
        condition.features.push(feature);
      } else if (match[1] === 'min') {
        condition.min = Math.max(condition.min, Number(match[2]));
      } else {
        condition.max = Math.min(condition.max, Number(match[2]));
      }
    });
  }

  conditions.set(key, condition);

  return condition;
};

// Whether a style for condition a can only apply when condition b applies as
// well (the media query of a is the same or narrower than the one of b).
const implies = (a: Condition, b: Condition) =>
  a.min >= b.min &&
  a.max <= b.max &&
  b.features.every((feature) => a.features.includes(feature));

const flatten = (style: unknown, result: unknown[]) => {
  if (Array.isArray(style)) {
    style.forEach((item) => flatten(item, result));
  } else if (style) {
    result.push(style);
  }

  return result;
};

// Copies of styles without the given keys, cached so that styleq's cache
// (based on object identity) keeps working.
const omitted = new WeakMap<object, Map<string, object>>();

const omitKeys = (style: object, keys: string[]) => {
  const id = keys.join('|');
  const cache = omitted.get(style) || new Map<string, object>();

  if (!cache.has(id)) {
    const result = { ...style } as Record<string, unknown>;
    keys.forEach((key) => {
      delete result[key];
    });

    cache.set(id, result);
    omitted.set(style, cache);
  }

  return cache.get(id) as object;
};

type Seen = Map<string, Condition[]>;

// Removes the keys of a style whose condition implies the condition of a
// later style for the same property (see seen). The conditions of the kept
// keys are collected in added.
const cascadeItem = (
  item: unknown,
  seen: Seen,
  added: [string, Condition][],
) => {
  if (typeof item !== 'object' || item === null) {
    return item;
  }

  const style = item as Record<string, unknown>;
  const isCss = style.$$css === true;
  const overridden: string[] = [];

  Object.keys(style).forEach((key) => {
    if (
      key.startsWith('$$') ||
      style[key] === undefined ||
      style[key] === null
    ) {
      return;
    }

    const prop = isCss ? getBaseProp(key) : key;
    const condition = isCss ? getCondition(key) : UNCONDITIONAL;
    const later = seen.get(prop);

    if (later && later.some((other) => implies(condition, other))) {
      overridden.push(key);
    } else {
      added.push([prop, condition]);
    }
  });

  return isCss && overridden.length > 0 ? omitKeys(style, overridden) : item;
};

// Compiled classes of inline values by property and value. null if a value
// can't be compiled to a class of the same property.
const inlineClasses = new Map<string, object | null>();

const compileInline = (prop: string, value: string | number) => {
  const id = `${prop}:${typeof value}:${value}`;

  if (!inlineClasses.has(id)) {
    const definition = {
      scopes: [],
      declarations: { [prop]: value },
      variables: {},
    } as unknown as StyleDefinition;
    // No scopes, so the theme (for media queries) is not used.
    const style = createStyle([definition], {});
    const keys = Object.keys(style).filter((key) => key !== '$$css');

    inlineClasses.set(id, keys.length === 1 && keys[0] === prop ? style : null);
  }

  return inlineClasses.get(id) as object | null;
};

// Inline styles (objects that are not registered with StyleSheet.create)
// override all classes in the browser, whereas in react-native a later style
// wins. This holds for base classes, because styleq replaces them by
// property, but not for classes of media queries, which have other keys. So
// inline values of properties that have media classes are compiled to classes
// as well. Remaining media classes are meant to override them (see
// cascadeStyle).
const compileInlineStyles = (items: unknown[]) => {
  const mediaProps = new Set<string>();

  items.forEach((item) => {
    if (item && typeof item === 'object' && '$$css' in item) {
      Object.keys(item).forEach((key) => {
        const prop = getBaseProp(key);

        if (prop !== key && !key.startsWith('$$')) {
          mediaProps.add(prop);
        }
      });
    }
  });

  if (mediaProps.size === 0) {
    return items;
  }

  return items.flatMap((item) => {
    if (
      !item ||
      typeof item !== 'object' ||
      '$$css' in item ||
      !Object.keys(item).some((prop) => mediaProps.has(prop)) ||
      // Registered styles are classes already.
      resolve([item])[1] == null
    ) {
      return [item];
    }

    const classes: object[] = [];
    const rest: Record<string, unknown> = {};

    Object.entries(item).forEach(([prop, value]) => {
      const compiled =
        mediaProps.has(prop) &&
        (typeof value === 'string' || typeof value === 'number')
          ? compileInline(prop, value)
          : null;

      if (compiled) {
        classes.push(compiled);
      } else {
        rest[prop] = value;
      }
    });

    if (classes.length === 0) {
      return [item];
    }

    return Object.keys(rest).length > 0 ? [...classes, rest] : classes;
  });
};

// Applies the array order of styles to css classes like react-native does.
// styleq only replaces classes with the exact same key, so classes of earlier
// styles are removed if their media query implies the one of a later class
// for the same property, e.g. a later "color@(min-width: 768px)" removes an
// earlier "color@(min-width: 992px)". Classes of media queries that overlap
// otherwise are left to the css cascade. Keys of the same style don't
// override each other (that's up to the css cascade as well).
export default function cascadeStyle<T>(style: T): T {
  const items = flatten(style, []);
  const seen: Seen = new Map();
  const result: unknown[] = [];

  for (let i = items.length - 1; i >= 0; i -= 1) {
    const added: [string, Condition][] = [];

    result[i] = cascadeItem(items[i], seen, added);

    added.forEach(([prop, condition]) => {
      const later = seen.get(prop);

      if (later) {
        later.push(condition);
      } else {
        seen.set(prop, [condition]);
      }
    });
  }

  return compileInlineStyles(result) as T;
}
