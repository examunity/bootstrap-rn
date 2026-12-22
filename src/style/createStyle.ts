import { StyleSheet } from 'react-native';
import mixins from './mixins';
import type { StyleDefinition } from './transform';
import { BOOTSTRAP_RN_STYLE } from './constants';
import type { SpecialInteractionStyle, BaseStyle } from '../types';

const hasInteraction = ({ scopes }: StyleDefinition) =>
  scopes.some((scope) => scope.type === 'selector');

// Native: Styles are resolved at runtime based on interaction state and media.
// On web styles are compiled to css classes instead (see createStyle.web.ts).
function createStyle(
  definitions: StyleDefinition[],
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _theme?: object,
) {
  // If there is only one definition without conditions, return.
  if (definitions.length === 1 && definitions[0].scopes.length === 0) {
    return definitions[0].declarations;
  }

  // Filter definitions that should not be used based on mixins.
  const platformDefinitions = definitions.filter((item) =>
    item.scopes.every((scope) => {
      if (scope.type !== 'mixin') {
        return true;
      }

      return mixins[scope.name].include(scope);
    }),
  );

  // Create style sheets.
  const styles = StyleSheet.create(
    platformDefinitions.reduce(
      (acc, definition, index) => {
        acc[index] = definition.declarations;
        return acc;
      },
      {} as Record<number, BaseStyle>,
    ),
  );

  const resolve: SpecialInteractionStyle<BaseStyle> = (state) => {
    const { interaction } = state;
    const basicStyles: BaseStyle[] = [];
    const interactionStyles: BaseStyle[] = [];

    Object.values(styles).forEach((style, key) => {
      const active = platformDefinitions[key].scopes.every((scope) => {
        if (scope.type === 'selector') {
          if (scope.name === 'hover') {
            return interaction && interaction.hover;
          }

          if (scope.name === 'focus') {
            return interaction && interaction.focus;
          }

          if (scope.name === 'focus-visible') {
            return interaction && interaction.focusVisible;
          }

          if (scope.name === 'active') {
            return interaction && interaction.active;
          }
        }

        if (scope.type === 'mixin') {
          return mixins[scope.name].apply(scope, state);
        }

        throw new Error(`Unknown scope type "${scope.type}"`);
      });

      if (active) {
        if (hasInteraction(platformDefinitions[key])) {
          interactionStyles.push(style);
        } else {
          basicStyles.push(style);
        }
      }
    });

    return [basicStyles, interactionStyles];
  };

  resolve.$$typeof = BOOTSTRAP_RN_STYLE;

  return resolve;
}

export default createStyle;
