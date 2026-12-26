import transform, { RootNode } from './transform';
import variables from '../theme/variables';
import darkVariables from '../theme/generated/darkVariables';
import type { ExtendedStyle, ThemeVariables } from '../types';

type SourceType =
  | object
  | {
      (theme: object, key: string): ExtendedStyle;
      ast: RootNode;
    };

const extractVariables = (
  source?: SourceType,
  options?: object,
  baseVariables: object = {},
) => {
  if (!source) {
    return { ...baseVariables };
  }

  if (typeof source === 'object') {
    // TODO: Resolve t => ... functions on source object.
    return { ...source, ...baseVariables };
  }

  const result = transform(source.ast.children, baseVariables, options);

  return { ...result[0].variables, ...baseVariables };
};

type ThemeOptions = {
  mode?: 'light' | 'dark';
};

export default function makeTheme(
  customVariables?: object,
  { mode = 'light' }: ThemeOptions = {},
): object {
  const customTheme = extractVariables(customVariables);
  const theme: ThemeVariables = extractVariables(
    variables,
    { preferTheme: true },
    customTheme,
  );

  if (mode === 'light') {
    return theme;
  }

  // Like Bootstrap's color modes: Replace the global variables by the ones of
  // the dark mode and derive the variables of the components from them.
  const darkTheme: ThemeVariables = { ...customTheme };

  Object.entries(darkVariables).forEach(([name, darkName]) => {
    darkTheme[name] = theme[darkName];
    // Keep the value, as it may be derived from a replaced variable.
    darkTheme[darkName] = theme[darkName];
  });

  return extractVariables(variables, { preferTheme: true }, darkTheme);
}
