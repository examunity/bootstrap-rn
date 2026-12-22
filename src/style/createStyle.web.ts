// Web: Compile bootstrap-rn style definitions to real CSS.
//
// Every property of a style becomes one class per media condition. The
// resulting style object is a react-native-web "$$css" object, e.g.
//
//   {
//     $$css: true,
//     backgroundColor: 'brn-…',
//     'flexBasis@(min-width: 768px)': 'brn-…',
//   }
//
// Media queries are part of the css rules. Interaction states (hover, focus,
// focus-visible, active) are resolved in JS like on native (see
// createStyle.ts): Each state gets its own style object with the same keys,
// which is applied after the basic styles while the state is active.
//
// The array order of styles is applied by styleq (same keys) and by removing
// classes of earlier styles that are overridden (see cascadeStyle.web.ts).
// Otherwise the order of the rules in the style sheet decides:
// - Media rules come after base rules in breakpoint order (mobile first like
//   Bootstrap).
// - Interaction rules come after all basic rules (incl. media), in Bootstrap's
//   order (hover, focus, focus-visible, active).
// The offsets stay below 0.1, so that the groups of react-native-web's style
// sheet (e.g. shorthand properties before longhand properties) are kept.
//
// Properties are compiled to css like react-native-web does (see
// compileStyle.web.ts). Rules are inserted into react-native-web's own ordered
// style sheet, so they are part of StyleSheet.getSheet() for server-side
// rendering.
import { compileDeclaration, preprocess } from './compileStyle.web';
import mixins from './mixins';
import resolveBackgroundStyle from './resolveBackgroundStyle.web';
import {
  createCssStyle,
  insertRule,
  type CssEntries,
  type CssStyle,
} from './createCssStyle.web';
import { BOOTSTRAP_RN_STYLE } from './constants';
import type { MixinStyleScope, StyleDefinition, StyleScope } from './transform';
import type {
  BaseStyle,
  InteractionState,
  SpecialInteractionStyle,
} from '../types';

type Interaction = NonNullable<InteractionState['interaction']>;

// Interaction state and offset in the style sheet of the selectors.
const SELECTORS: Record<string, [keyof Interaction, number]> = {
  hover: ['hover', 0.01],
  focus: ['focus', 0.02],
  'focus-visible': ['focusVisible', 0.03],
  active: ['active', 0.04],
};

// Same semantics as the media handler in useMedia (viewport based ranges).
// Returns the query and an offset for the style sheet group, so that media
// rules come after base rules and larger breakpoints after smaller ones.
const getMediaQuery = (
  scope: MixinStyleScope,
  theme: object,
): [string | null, number] => {
  const breakpoints = (theme as Record<string, Record<string, number>>)[
    'grid-breakpoints'
  ];
  const names = Object.keys(breakpoints);

  const min = (name: string) =>
    breakpoints[name] ? `(min-width: ${breakpoints[name]}px)` : null;
  const max = (name: string) => {
    const next = names[names.indexOf(name) + 1];
    return next ? `(max-width: ${breakpoints[next] - 0.02}px)` : null;
  };
  const join = (...parts: (string | null)[]) =>
    parts.filter(Boolean).join(' and ') || null;

  const [lower, upper] = scope.args;
  const offset = (names.indexOf(lower) + 1) * 0.001;

  switch (scope.name) {
    case 'media-breakpoint-up':
      return [join(min(lower)), offset];
    case 'media-breakpoint-only':
      return [join(min(lower), max(lower)), offset + 0.0002];
    case 'media-breakpoint-between':
      return [join(min(lower), max(upper)), offset + 0.0002];
    case 'media-breakpoint-down':
      return [join(max(lower)), offset + 0.0004];
    case 'platform':
      // Already filtered by include().
      return [null, 0];
    default:
      throw new Error(`Unknown mixin "${scope.name}".`);
  }
};

const isIncluded = (scopes: StyleScope[]) =>
  scopes.every(
    (scope) => scope.type !== 'mixin' || mixins[scope.name].include(scope),
  );

// Compiled entries of the basic styles ('') and of each combination of
// interaction states (e.g. 'hover' or 'hover,focus').
type Group = {
  states: (keyof Interaction)[];
  entries: CssEntries;
};

export default function createStyle(
  definitions: StyleDefinition[],
  theme: object,
) {
  const groups = new Map<string, Group>();

  definitions
    .filter(({ scopes }) => isIncluded(scopes))
    .forEach(({ scopes, declarations }) => {
      const media: string[] = [];
      let mediaOffset = 0;
      const states: (keyof Interaction)[] = [];
      let stateOffset = 0;

      scopes.forEach((scope) => {
        if (scope.type === 'selector') {
          if (!SELECTORS[scope.name]) {
            throw new Error(`Unknown selector "${scope.name}".`);
          }
          const [state, offset] = SELECTORS[scope.name];
          states.push(state);
          stateOffset = Math.max(stateOffset, offset);
        } else {
          const [query, offset] = getMediaQuery(scope, theme);
          if (query) {
            media.push(query);
            mediaOffset = Math.max(mediaOffset, offset);
          }
        }
      });

      const groupKey = states.join(',');

      if (!groups.has(groupKey)) {
        groups.set(groupKey, { states, entries: {} });
      }

      const { entries } = groups.get(groupKey) as Group;
      const preprocessed = preprocess(resolveBackgroundStyle(declarations));

      Object.entries(preprocessed).forEach(([prop, value]) => {
        if (value === undefined || value === null) {
          return;
        }

        const { rules, globalRules, order } = compileDeclaration(prop, value);

        globalRules.forEach((rule) => insertRule(rule, order));

        const key = media.length > 0 ? `${prop}@${media.join(' and ')}` : prop;

        if (!entries[key]) {
          entries[key] = {
            entries: [],
            order: order + mediaOffset + stateOffset,
          };
        }

        entries[key].entries.push({ media, rules });
      });
    });

  const basic = groups.get('');
  const basicStyle = createCssStyle(basic ? basic.entries : {});

  groups.delete('');

  if (groups.size === 0) {
    return basicStyle;
  }

  // Styles of interaction states in the order of their definitions.
  const interactionStyles: [(keyof Interaction)[], CssStyle][] = [
    ...groups.values(),
  ].map(({ states, entries }) => [states, createCssStyle(entries)]);

  const resolve: SpecialInteractionStyle<BaseStyle> = ({ interaction }) => [
    [basicStyle as BaseStyle],
    interactionStyles
      .filter(([states]) =>
        states.every((state) => interaction && interaction[state]),
      )
      .map(([, style]) => style as BaseStyle),
  ];

  resolve.$$typeof = BOOTSTRAP_RN_STYLE;

  return resolve;
}
