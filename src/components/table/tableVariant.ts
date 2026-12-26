import { mix } from '../../style/functions';
import { colorContrast, opaque } from '../../theme/functions';
import type { StyleValue, ThemeVariables } from '../../types';

type Value = (t: ThemeVariables) => StyleValue;

export const TABLE_STATES = ['striped', 'active', 'hover'] as const;

export type TableState = (typeof TABLE_STATES)[number];

export type TableVariant = {
  color: Value;
  background: Value;
  borderColor: Value;
  states: Record<TableState, { color: Value; background: Value }>;
};

const getStates = (
  callback: (state: TableState) => { color: Value; background: Value },
) =>
  Object.fromEntries(
    TABLE_STATES.map((state) => [state, callback(state)]),
  ) as TableVariant['states'];

// Bootstrap draws the color of a state on top of the background with a box
// shadow, so both colors are mixed.
const mixBackground =
  (name: string): Value =>
  (t) =>
    t['table-bg'] === 'transparent' ? t[name] : opaque(t['table-bg'], t[name]);

export const defaultVariant: TableVariant = {
  color: (t) => t['table-color'],
  background: (t) => t['table-bg'],
  borderColor: (t) => t['table-border-color'],
  states: getStates((state) => ({
    color: (t) => t[`table-${state}-color`],
    background: mixBackground(`table-${state}-bg`),
  })),
};

// Bootstrap's table-variant mixin
export const getTableVariant = (value: Value): TableVariant => {
  const color: Value = (t) => colorContrast(opaque(t['body-bg'], value(t)))(t);
  const getBackground =
    (factor: string): Value =>
    (t) =>
      mix(color(t), value(t), t[factor]);

  return {
    color,
    background: value,
    borderColor: getBackground('table-border-factor'),
    states: getStates((state) => {
      const background = getBackground(`table-${state}-bg-factor`);

      return { color: colorContrast(background), background };
    }),
  };
};
