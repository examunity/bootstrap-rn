// Web: Css classes for compiled styles (see createStyle.web.ts), inserted into
// react-native-web's style sheet.
import * as dom from 'react-native-web/dist/exports/StyleSheet/dom';
import hash from './hash';

export type CssStyle = { $$css: true } & Record<string, string>;

export type CssEntry = {
  media: string[];
  // Rules with SELF as placeholder for the element selector.
  rules: string[];
};

// Entries by style key (property + state), see createStyle.web.ts.
export type CssEntries = Record<string, { entries: CssEntry[]; order: number }>;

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

const buildClass = (entries: CssEntry[], order: number) => {
  const body = entries
    .map(({ media, rules }) =>
      wrapMedia(
        media,
        rules.map((rule) => rule.split(SELF).join('&')).join(''),
      ),
    )
    .join('');

  // Equal rules of different states (basic, interaction) must not share a
  // class, because the order in the style sheet differs.
  const className = `brn-${hash(`${order}:${body}`)}`;

  return { className, cssText: `.${className}{${body}}` };
};

export function createCssStyle(entries: CssEntries) {
  const style = { $$css: true } as CssStyle;

  Object.entries(entries).forEach(([key, { entries: items, order }]) => {
    const result = buildClass(items, order);
    insertRule(result.cssText, order);
    style[key] = result.className;
  });

  return style;
}

// Returns the property of a style key, e.g. "color" for
// "color@(min-width: 768px)".
export const getBaseProp = (key: string) => key.split('@')[0];
