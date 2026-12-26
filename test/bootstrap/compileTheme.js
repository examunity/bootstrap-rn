// Prints the resolved Sass variables of Bootstrap for both color modes as JSON:
// { light: { primary: '#0d6efd', … }, dark: { … } }
//
// This is independent of scripts/generate-theme, so that errors of the converter
// are found as well. Runs in an own process, as Jest is set up for React Native.
const fs = require('fs');
const path = require('path');
const sass = require('sass');
const postcss = require('postcss-scss');
const { em } = require('../../scripts/generate-theme/overrides');

const directory = path.resolve(__dirname, '../../node_modules/bootstrap/scss');
const FONT_SIZE = 16;

const compile = (source) =>
  postcss.parse(
    sass.compileString(source, {
      loadPaths: [directory],
      logger: sass.Logger.silent,
    }).css,
  );

const getDeclarations = (root, selector) => {
  const result = {};

  root.walkRules((rule) => {
    if (rule.selector.replace(/"/g, '').includes(selector)) {
      rule.walkDecls((node) => {
        result[node.prop] = node.value;
      });
    }
  });

  return result;
};

const names = ['_variables.scss', '_variables-dark.scss'].flatMap((file) =>
  [
    ...fs
      .readFileSync(path.join(directory, file), 'utf8')
      .matchAll(/^\$([a-z0-9-]+):/gm),
  ].map((match) => match[1]),
);

const imports = ['functions', 'variables', 'variables-dark', 'maps', 'mixins']
  .map((name) => `@import "${name}";`)
  .join('\n');

// Maps are printed with one property per key.
const root = compile(`
  @use "sass:meta";
  ${imports}
  @import "root";
  @mixin print($name, $value) {
    @if meta.type-of($value) == "map" {
      @each $key, $item in $value {
        @include print("#{$name}/#{$key}", $item);
      }
    } @else {
      --#{$name}: #{meta.inspect($value)};
    }
  }
  .variables {
    ${names.map((name) => `@include print("${name}", $${name});`).join('\n')}
  }
`);

const light = getDeclarations(root, ':root');
const dark = { ...light, ...getDeclarations(root, '[data-bs-theme=dark]') };
const variables = getDeclarations(root, '.variables');

const resolveCustomProperties = (value, properties) => {
  const result = value.replace(
    /var\((--[a-z0-9-]+)\)/g,
    (_, name) =>
      properties[name] ??
      // Defined on a component, e.g. --bs-accordion-bg.
      variables[name.replace('--bs-', '--')],
  );

  return result === value ? value : resolveCustomProperties(result, properties);
};

const getEmSize = (name) => {
  const base = em[name];

  if (!base || base === 'rem') {
    return FONT_SIZE;
  }

  // All bases are font sizes in rem or em (of the default font size).
  return parseFloat(variables[`--${base}`]) * FONT_SIZE;
};

const toPixels = (name, value) =>
  value.startsWith('url(')
    ? value
    : value.replace(/(-?[\d.]+)(rem|em)\b/g, (_, number, unit) => {
        const size = unit === 'rem' ? FONT_SIZE : getEmSize(name);
        return `${Number((number * size).toFixed(6))}px`;
      });

const getTheme = (properties, isDark = false) => {
  const entries = Object.keys(variables).map((property) => {
    const name = property.slice(2);
    // Not the keys of maps, e.g. gray-dark.
    const darkValue = !name.includes('/') && variables[`${property}-dark`];
    const value = (isDark && darkValue) || variables[property];
    return [name, toPixels(name, resolveCustomProperties(value, properties))];
  });

  // Let Sass calculate the values with calc().
  const calculated = getDeclarations(
    compile(
      `.variables {${entries
        .filter(([, value]) => value.includes('calc('))
        .map(([name, value]) => `${name.replace('/', '__')}: ${value};`)
        .join('\n')}}`,
    ),
    '.variables',
  );

  return Object.fromEntries(
    entries.map(([name, value]) => [
      name,
      calculated[name.replace('/', '__')] ?? value,
    ]),
  );
};

process.stdout.write(
  JSON.stringify({ light: getTheme(light), dark: getTheme(dark, true) }),
);
