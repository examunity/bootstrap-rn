import { Platform } from 'react-native';
import { getPropertyName, getStylesForProperty } from 'css-to-react-native';
import rem from './rem';
import formula from './formula';
import rgba from './rgba';
import properties from './properties';
import type { BaseStyle } from '../../types';

type Value = string | ((v: object, k: string | undefined) => string);

export type SelectorStyleScope = {
  type: 'selector';
  name: 'hover' | 'focus' | 'focus-visible' | 'active';
};

export type MixinStyleScope = {
  type: 'mixin';
  name:
    | 'media-breakpoint-between'
    | 'media-breakpoint-down'
    | 'media-breakpoint-only'
    | 'media-breakpoint-up'
    | 'platform';
  args: string[];
};

export type StyleScope = SelectorStyleScope | MixinStyleScope;

export type RootNode = {
  type: 'root';
  // eslint-disable-next-line no-use-before-define
  children: Node[];
};

export type VariableNode = { type: 'variable'; name: string; value: Value[] };

export type DeclarationNode = {
  type: 'declaration';
  name: string;
  value: Value[];
};

export type BlockNode = {
  type: 'block';
  scopes: StyleScope[];
  // eslint-disable-next-line no-use-before-define
  children: Node[];
};

export type Node = RootNode | VariableNode | DeclarationNode | BlockNode;

export type StyleDefinition = {
  scopes: StyleScope[];
  declarations: BaseStyle;
  variables: Record<string, string>;
};

type Options = {
  key?: string;
  preferTheme?: boolean;
};

const urlRE = /^url\(.*?\)$/g;

const applyVariables = (
  variables: Record<string, string>,
  key: string | undefined,
  value: Value,
) => (typeof value === 'function' ? value(variables, key) : value);

const applyTransforms = (result: string) => {
  // Do not transform values that belong to an url().
  if (result.match(urlRE)) {
    return result;
  }

  return rgba(formula(rem(result)));
};

const resolveValue = (
  value: Value[],
  variables: Record<string, string>,
  options: Options,
) => {
  // If there is only one part, we allow other results than strings as well.
  if (value.length === 1) {
    const result = applyVariables(variables, options.key, value[0]);

    return typeof result === 'string' ? applyTransforms(result) : result;
  }

  const stringifiedResult = value.reduce(
    (previous, current) =>
      `${previous}${applyVariables(variables, options.key, current)}`,
    '',
  );

  return applyTransforms(stringifiedResult as string);
};

// Returns the variables that are available for values. The theme has more than
// thousand variables, so it is only copied if there are local variables.
const mergeVariables = (
  theme: object,
  variables: Record<string, string>,
  options: Options,
): Record<string, string> => {
  if (Object.keys(variables).length === 0) {
    return theme as Record<string, string>;
  }

  return options.preferTheme
    ? { ...variables, ...theme }
    : { ...theme, ...variables };
};

const borderRadii = [
  'borderTopLeftRadius',
  'borderTopRightRadius',
  'borderBottomRightRadius',
  'borderBottomLeftRadius',
];

// Workaround for react-native issue #47235
// https://github.com/facebook/react-native/issues/47235
const roundBorderRadii = (style: object | null) => {
  if (!style) {
    return style;
  }

  const result: Record<string, unknown> = { ...style };

  borderRadii.forEach((key) => {
    if (typeof result[key] === 'number') {
      result[key] = Math.round(result[key]);
    }
  });

  return result;
};

export default function transform(
  children: Node[],
  theme: object,
  options: Options = {},
  scopes: StyleScope[] = [],
  variables: Record<string, string> = {},
) {
  let definitions: StyleDefinition[] = [
    {
      scopes,
      declarations: {},
      variables: { ...variables },
    },
  ];

  let availableVariables = mergeVariables(theme, variables, options);

  children.forEach((child) => {
    if (child.type === 'variable' || child.type === 'declaration') {
      // Transform value to react native compatible value.
      const value = resolveValue(child.value, availableVariables, options);

      if (child.type === 'variable') {
        definitions[0].variables[child.name] = value;

        // Never change the theme itself.
        if (availableVariables === theme) {
          availableVariables = { ...theme };
        }

        if (!options.preferTheme || !(child.name in theme)) {
          availableVariables[child.name] = value;
        }
      }

      // Only add value if value is not null.
      if (child.type === 'declaration' && value !== null && value !== 'null') {
        const transformProperty = properties[child.name];

        // TODO: Pre-process css-to-react-native transformation, so that we only
        // need to insert theme variables here.
        const style = transformProperty
          ? transformProperty(value)
          : getStylesForProperty(getPropertyName(child.name), value);

        Object.assign(
          definitions[0].declarations,
          Platform.OS === 'ios' ? roundBorderRadii(style) : style,
        );
      }
    }

    if (child.type === 'block') {
      definitions = definitions.concat(
        transform(
          child.children,
          theme,
          options,
          // Add child scopes to current scopes.
          [...scopes, ...child.scopes],
          // Pass down variables, so that we can extend them.
          definitions[0].variables,
        ),
      );
    }
  });

  // Filter empty definitions and return.
  return definitions.filter(
    (definition) =>
      Object.keys(definition.declarations).length > 0 ||
      Object.keys(definition.variables).length > 0,
  );
}
