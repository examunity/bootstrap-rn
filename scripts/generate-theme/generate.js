// Converts Bootstrap's Sass files to TypeScript files for our theme.
const fs = require('fs');
const path = require('path');
const prettier = require('prettier');
const prettierConfig = require('packsy/config-prettier');
const {
  parse,
  replaceEm,
  getVariables,
  printCss,
  printValue,
  quote,
} = require('./expression');
const {
  readVariables,
  readCustomProperties,
  createResolver,
} = require('./source');
const defaultOverrides = require('./overrides');

const THEME_TYPE = "import type { ThemeVariables } from '../../types';";

const toConstant = (name) => name.toUpperCase().replace(/-/g, '_');

const toCamelCase = (name) =>
  name.replace(/-([a-z])/g, (_, char) => char.toUpperCase());

const entriesToObject = (entries) =>
  `{${entries.map(([key, value]) => `${quote(key)}: ${value}`).join(', ')}}`;

// Imports of the functions and modules that are used in the code.
const printImports = (code, modules) =>
  Object.entries(modules)
    .map(([file, names]) => {
      const used = names.filter((name) =>
        new RegExp(`\\b${name}\\b`).test(code),
      );
      return used.length > 0
        ? `import { ${used.join(', ')} } from '${file}';\n`
        : '';
    })
    .join('');

// Object with functions that are resolved with the theme.
const printResolver = (node) =>
  getVariables(node).length > 0
    ? `(t: ThemeVariables) => ${printValue(node)}`
    : printValue(node);

async function generate(
  directory,
  { overrides = defaultOverrides, strict = true } = {},
) {
  const { version } = JSON.parse(
    fs.readFileSync(path.join(directory, 'package.json'), 'utf8'),
  );
  const usedOverrides = new Set();
  const use = (group, name) => {
    const override = overrides[group][name];
    if (override !== undefined) usedOverrides.add(`${group}.${name}`);
    return override;
  };

  const header = `// Generated from Bootstrap v${version} by "npm run generate-theme". Do not edit.
//
// Bootstrap is released under the MIT license.
// Copyright (c) 2011-2025 The Bootstrap Authors
`;

  /**
   * Variables
   */

  const hasDarkMode = !version.startsWith('5.1.');
  const mapVariables = readVariables(directory, 'maps');
  // Maps that only consist of variables. The others are part of maps.ts.
  const themeMaps = mapVariables.filter(({ value }) => /^\(\s*"/.test(value));

  const source = [
    ...readVariables(directory, 'variables'),
    ...(hasDarkMode ? readVariables(directory, 'variables-dark') : []),
    ...themeMaps,
  ].filter(({ name }) => {
    const skipped = overrides.skippedVariables.findIndex(([pattern]) =>
      pattern.test(name),
    );
    if (skipped > -1) usedOverrides.add(`skippedVariables.${skipped}`);
    return skipped === -1;
  });

  const names = new Set(source.map(({ name }) => name));
  const resolve = createResolver(readCustomProperties(directory), (name) =>
    names.has(name),
  );
  const defined = new Set();
  const maps = {};

  const printVariable = ({ name, value }) => {
    const override = use('variables', name);

    if (override) {
      if (strict && override.from && override.from !== value) {
        throw new Error(
          `Expected "${override.from}" instead of "${value}" (see overrides.js).`,
        );
      }
      return typeof override.to === 'function'
        ? override.to(value)
        : override.to;
    }

    const url = value.match(/^url\("(.*)"\)$/s);
    if (url) {
      return `\${url(${quote(url[1])})}`;
    }

    // The base is also used for already converted variables.
    const node = replaceEm(parse(resolve(value)), use('em', name));

    getVariables(node).forEach((variable) => {
      if (!defined.has(variable)) {
        throw new Error(`$${variable} is not defined.`);
      }
    });

    if (node.type === 'map') {
      maps[name] = node.entries.map(({ key }) => key);

      if (use('numericMaps', name)) {
        return `\${() =>\n(${entriesToObject(
          node.entries.map((entry) => [entry.key, entry.value.value]),
        )})}`;
      }
    }

    return printCss(node);
  };

  const declarations = source.map((variable) => {
    try {
      const comment = variable.comments
        .map(({ text, raws }, key) => {
          const isNewBlock = (raws.before.match(/\n/g) || []).length > 1;
          const lines = text.replace(/`/g, '"').split('\n');
          return `${isNewBlock || key === 0 ? '\n' : ''}${lines
            .map((line) => `// ${line}`.trimEnd())
            .join('\n')}\n`;
        })
        .join('');
      const result = `${comment}$${variable.name}: ${printVariable(variable)};`;

      defined.add(variable.name);

      return result;
    } catch (error) {
      throw new Error(`$${variable.name}: ${error.message}`, { cause: error });
    }
  });

  const variablesCode = `const variables = css\`${declarations.join('\n')}\`;\n\nexport default variables;\n`;

  const variablesFile = [
    header,
    variablesCode.includes('Platform.')
      ? "import { Platform } from 'react-native';\n"
      : '',
    "import css from '../../style/css';\n",
    "import url from '../url';\n",
    printImports(variablesCode, {
      '../../style/math': ['calculate'],
      '../functions': [
        'add',
        'colorContrast',
        'divide',
        'fadeIn',
        'mixColor',
        'shadeColor',
        'shiftColor',
        'subtract',
        'tintColor',
      ],
    }),
    `${THEME_TYPE}\n\n`,
    variablesCode,
  ].join('');

  /**
   * Dark variables
   */

  const darkVariables = [
    ...[...names]
      .filter((name) => names.has(`${name}-dark`))
      .map((name) => [name, quote(`${name}-dark`)]),
    ...(hasDarkMode
      ? Object.keys(overrides.dark).map((name) => {
          const { to } = use('dark', name);
          [name, to].forEach((variable) => {
            if (!names.has(variable)) {
              throw new Error(`dark.${name}: $${variable} is not defined.`);
            }
          });
          return [name, quote(to)];
        })
      : []),
  ];

  const darkVariablesFile = `${header}
// Variables that have the value of another variable in the dark theme.
const darkVariables: Record<string, string> = ${entriesToObject(darkVariables)};

export default darkVariables;
`;

  /**
   * Proxies
   */

  const getScalar = (name) => source.find((item) => item.name === name).value;

  const proxiesFile = `${header}
import { makeProxy } from '../../utils';

// These are proxy objects for the Bootstrap Sass maps that provide the map
// keys, but not the resolved values. The values are added later by the used
// theme.

${Object.entries(maps)
  .map(
    ([name, keys]) =>
      `export const ${toConstant(name)} = makeProxy(${quote(name)}, ${JSON.stringify(keys)} as const);`,
  )
  .join('\n\n')}

export const GRID_COLUMNS = ${getScalar('grid-columns')};

export const GRID_ROW_COLUMNS = ${getScalar('grid-row-columns')};
`;

  /**
   * Maps
   */

  const mapConstants = new Set();

  // Converts Sass map functions to an object expression.
  const printMap = (node) => {
    if (node.type === 'map') {
      return entriesToObject(
        node.entries.map(({ key, value }) => [key, printResolver(value)]),
      );
    }

    if (node.type === 'variable') {
      // Colors are used as they are instead of separate rgb values.
      const name =
        node.name === 'theme-colors-rgb' ? 'theme-colors' : node.name;
      const constant = toConstant(name);

      if (!maps[name] && !mapConstants.has(constant)) {
        throw new Error(`Unknown map $${name}.`);
      }

      return constant;
    }

    if (node.type === 'call') {
      switch (node.name) {
        case 'map-merge':
          return `{${node.args
            .map((arg) =>
              arg.type === 'map'
                ? printMap(arg).slice(1, -1)
                : `...${printMap(arg)}`,
            )
            .join(', ')}}`;
        // Only used to add custom properties to the values.
        case 'map-loop':
          return printMap(node.args[0]);
        // Optional features are always enabled.
        case 'if':
          return printMap(node.args[1]);
        case 'negativify-map':
          return `negativify(${printMap(node.args[0])})`;
        default:
      }
    }

    throw new Error(`Unknown map expression "${node.name || node.type}".`);
  };

  // to-rgb($color) => $color
  const parseMap = (value) =>
    parse(resolve(value).replace(/to-rgb\((\$[a-z-]+)\)/g, '$1'));

  const mapDeclarations = mapVariables
    .filter(
      ({ name, value }) =>
        value !== 'null' &&
        !maps[name] &&
        // The colors are used instead (see printMap).
        name !== 'theme-colors-rgb',
    )
    .map(({ name, value }) => {
      const code = printMap(parseMap(value));
      mapConstants.add(toConstant(name));
      return `export const ${toConstant(name)} = ${code};`;
    })
    .join('\n\n');

  const proxyNames = Object.keys(maps).map(toConstant);

  const mapsFile = `${header}
${printImports(mapDeclarations, { './proxies': proxyNames })}import negativify from '../negativify';
${THEME_TYPE}

${mapDeclarations}
`;

  /**
   * Utilities
   */

  const utilitiesSource = readVariables(directory, 'utilities').pop().value;
  const printUtility = ({ key: name, value: definition }) => {
    const options = Object.fromEntries(
      definition.entries.map(({ key, value }) => [key, value]),
    );
    const { values } = options;
    const property = use('utilityProperties', name) || {
      property: (options.property.items || [options.property]).map(
        ({ value }) => value,
      ),
    };
    const skipped = use('skippedUtilityValues', name);
    const replaced = use('utilityValues', name);
    const result = [];

    ['responsive', 'print', 'rfs'].forEach((key) => {
      if (options[key]) result.push(`${key}: ${options[key].value}`);
    });

    // React Native properties that set two sides at once.
    const { property: propertyNames } = property;
    const axis = String(propertyNames).match(
      /^(margin|padding)-(right|top),\1-(left|bottom)$/,
    );
    if (axis) {
      result.push(
        `property: '${axis[1]}-${axis[2] === 'top' ? 'vertical' : 'horizontal'}'`,
      );
    } else {
      result.push(
        `property: ${JSON.stringify(
          propertyNames.length === 1 ? propertyNames[0] : propertyNames,
        )}`,
      );
    }

    if (options.class) {
      result.push(`class: ${quote(options.class.value)}`);
    }

    let map = values;

    if (values.type === 'list' || values.type === 'word') {
      map = {
        type: 'map',
        entries: (values.items || [values]).map((value) => ({
          key: value.value,
          value,
        })),
      };
    }

    const updateEntries = (node) => {
      if (node.type === 'call') {
        return { ...node, args: node.args.map(updateEntries) };
      }
      if (node.type !== 'map' || !skipped) {
        return node;
      }
      return {
        ...node,
        entries: node.entries.filter(
          ({ key }) => !skipped.values.includes(key),
        ),
      };
    };

    if (replaced) {
      result.push(
        `values: ${entriesToObject(
          map.entries.map(({ key, value }) => [
            key,
            replaced.values[key] || printResolver(value),
          ]),
        )}`,
      );
    } else {
      result.push(`values: ${printMap(updateEntries(map))}`);
    }

    return `${quote(toCamelCase(name))}: {${result.join(', ')}}`;
  };

  const utilitiesNode = parse(
    resolve(utilitiesSource.replace(/,\s*\$utilities\s*\)$/, ')')),
  );
  const utilities = utilitiesNode.args[0].entries
    .filter(({ key }) => !use('skippedUtilities', key))
    .map((entry) => {
      try {
        return printUtility(entry);
      } catch (error) {
        throw new Error(`Utility "${entry.key}": ${error.message}`, {
          cause: error,
        });
      }
    })
    .join(',\n');

  const utilitiesFile = `${header}
${printImports(utilities, { './proxies': proxyNames, './maps': [...mapConstants] })}import type { ThemeVariables, StyleUtility } from '../../types';

const utilities: Record<string, StyleUtility> = {${utilities}};

export default utilities;
`;

  /**
   * Result
   */

  if (strict) {
    const unused = Object.entries(overrides).flatMap(([group, values]) =>
      Object.keys(values)
        .map((name) => `${group}.${name}`)
        .filter((name) => !usedOverrides.has(name)),
    );

    if (unused.length > 0) {
      throw new Error(`Unused overrides: ${unused.join(', ')}`);
    }
  }

  const files = {
    'variables.ts': variablesFile,
    'darkVariables.ts': darkVariablesFile,
    'proxies.ts': proxiesFile,
    'maps.ts': mapsFile,
    'utilities.ts': utilitiesFile,
  };

  return Object.fromEntries(
    await Promise.all(
      Object.entries(files).map(async ([name, code]) => [
        name,
        await prettier.format(code, {
          ...prettierConfig,
          parser: 'typescript',
        }),
      ]),
    ),
  );
}

module.exports = generate;
