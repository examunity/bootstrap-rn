// Web: Compile bootstrap-rn style definitions to real CSS.
//
// Every property of a style becomes one class per combination of interaction
// states and media condition. The resulting style object is a
// react-native-web "$$css" object, e.g.
//
//   {
//     $$css: true,
//     backgroundColor: 'brn-…',
//     'flexBasis@(min-width: 768px)': 'brn-…',
//     'backgroundColor:hover': 'brn-…',
//   }
//
// Media queries and interaction states (hover, focus, focus-visible, active)
// are part of the css rules, so they work without JS (e.g. before hydration
// of server-side rendered pages). Styles of interaction states are returned
// as interaction styles (see useStyle), so they are applied after the basic
// styles like on native (see createStyle.ts). The interaction state passed to
// the resolve function is not used. The text styles of interactive elements
// get their values from the element by custom properties (see getGroupStyles).
//
// The array order of styles is applied by styleq (same keys) and by removing
// classes of earlier styles that are overridden (see cascadeStyle.web.ts).
// Otherwise the order of the rules in the style sheet decides:
// - Media rules come after base rules in breakpoint order (mobile first like
//   Bootstrap).
// - Interaction rules come after all basic rules (incl. media), in Bootstrap's
//   order (hover, focus, focus-visible, active). Combined states come after
//   single states.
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
  type State,
} from './createCssStyle.web';
import { BOOTSTRAP_RN_STYLE } from './constants';
import type { MixinStyleScope, StyleDefinition, StyleScope } from './transform';
import type { BaseStyle, SpecialInteractionStyle } from '../types';

// Offsets of the interaction states in the style sheet (Bootstrap's order).
const SELECTORS: Record<string, number> = {
  hover: 0.01,
  focus: 0.02,
  'focus-visible': 0.03,
  active: 0.04,
};

// Each additional state of a combination (e.g. active + focus-visible).
const COMBINED_STATE_OFFSET = 0.005;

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

  // Like Bootstrap 5's breakpoint-min and breakpoint-max functions: The
  // maximum of a breakpoint is just below its own minimum, so the upper
  // breakpoint of down and between is excluded. A breakpoint without a minimum
  // width (xs) has neither a minimum nor a maximum.
  const min = (name: string | undefined) =>
    name && breakpoints[name] ? `(min-width: ${breakpoints[name]}px)` : null;
  const max = (name: string | undefined) =>
    name && breakpoints[name]
      ? `(max-width: ${breakpoints[name] - 0.02}px)`
      : null;
  const join = (...parts: (string | null)[]) =>
    parts.filter(Boolean).join(' and ') || null;

  const [lower, upper] = scope.args;
  const index = names.indexOf(lower);
  const offset = (index + 1) * 0.001;

  switch (scope.name) {
    case 'media-breakpoint-up':
      return [join(min(lower)), offset];
    case 'media-breakpoint-only':
      return [join(min(lower), max(names[index + 1])), offset + 0.0002];
    case 'media-breakpoint-between':
      return [join(min(lower), max(upper)), offset + 0.0002];
    case 'media-breakpoint-down':
      // Offset of the previous breakpoint, as down(md) ends below md.
      return [join(max(lower)), index * 0.001 + 0.0004];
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

export default function createStyle(
  definitions: StyleDefinition[],
  theme: object,
) {
  const basicEntries: CssEntries = {};
  const interactionEntries: CssEntries = {};

  definitions
    .filter(({ scopes }) => isIncluded(scopes))
    .forEach(({ scopes, declarations }) => {
      const media: string[] = [];
      let mediaOffset = 0;
      const stateSet = new Set<State>();

      scopes.forEach((scope) => {
        if (scope.type === 'selector') {
          if (SELECTORS[scope.name] === undefined) {
            throw new Error(`Unknown selector "${scope.name}".`);
          }
          stateSet.add(scope.name as State);
        } else {
          const [query, offset] = getMediaQuery(scope, theme);
          if (query) {
            media.push(query);
            mediaOffset = Math.max(mediaOffset, offset);
          }
        }
      });

      // Normalized order, so that e.g. "&:active { &:focus-visible {} }" and
      // "&:focus-visible { &:active {} }" share a key.
      const states = (Object.keys(SELECTORS) as State[]).filter((state) =>
        stateSet.has(state),
      );
      const stateOffset =
        states.length > 0
          ? Math.max(...states.map((state) => SELECTORS[state])) +
            (states.length - 1) * COMBINED_STATE_OFFSET
          : 0;

      const entries = states.length > 0 ? interactionEntries : basicEntries;
      const preprocessed = preprocess(resolveBackgroundStyle(declarations));
      const suffix =
        (states.length > 0 ? `:${states.join(':')}` : '') +
        (media.length > 0 ? `@${media.join(' and ')}` : '');

      Object.entries(preprocessed).forEach(([prop, value]) => {
        if (value === undefined || value === null) {
          return;
        }

        const { rules, globalRules, order } = compileDeclaration(prop, value);

        globalRules.forEach((rule) => insertRule(rule, order));

        const key = `${prop}${suffix}`;

        if (!entries[key]) {
          entries[key] = {
            entries: [],
            order: order + mediaOffset + stateOffset,
            baseOrder: order,
            states,
          };
        }

        entries[key].entries.push({ media, rules });
      });
    });

  const basicStyle = createCssStyle(basicEntries);

  if (Object.keys(interactionEntries).length === 0) {
    return basicStyle;
  }

  // The states are part of the css rules, so the result doesn't depend on the
  // interaction state.
  const result: [BaseStyle[], BaseStyle[]] = [
    [basicStyle as BaseStyle],
    [createCssStyle(interactionEntries) as BaseStyle],
  ];

  const resolve: SpecialInteractionStyle<BaseStyle> = () => result;

  resolve.$$typeof = BOOTSTRAP_RN_STYLE;

  return resolve;
}
