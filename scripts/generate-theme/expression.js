// Parses the Sass expressions used by Bootstrap's variables, maps and utilities
// and converts them to code for our theme (see index.js).

// The parser and the printers are recursive.
/* eslint-disable no-use-before-define */

const valueParser = require('postcss-value-parser');

const NUMBER_RE = /^([+-]?(?:\d+\.?\d*|\.\d+))([a-z]+|%)?$/i;
const VARIABLE_RE = /^(-)?\$([a-z0-9_-]+)$/i;
const PRECEDENCE = { '+': 1, '-': 1, '*': 2, '/': 2 };

// Sass functions with an equivalent in src/theme/functions.ts.
const HELPERS = {
  'tint-color': 'tintColor',
  'shade-color': 'shadeColor',
  'shift-color': 'shiftColor',
  'fade-in': 'fadeIn',
  'color-contrast': 'colorContrast',
  mix: 'mixColor',
  add: 'add',
  subtract: 'subtract',
  divide: 'divide',
};

// The weights of these functions are numbers, e.g. 0.8 instead of 80%.
const COLOR_HELPERS = [
  'tint-color',
  'shade-color',
  'shift-color',
  'fade-in',
  'mix',
];

// CSS functions that are kept in the value as they are.
const CSS_FUNCTIONS = [
  'rgba',
  'linear-gradient',
  'scale',
  'rotate',
  'translate',
  'translate3d',
  'translateX',
  'translateY',
  'brightness',
  'grayscale',
  'invert',
];

/**
 * Parse
 */

const splitByComma = (nodes) => {
  const parts = [[]];

  nodes.forEach((node) => {
    if (node.type === 'div' && node.value === ',') {
      parts.push([]);
    } else if (node.type !== 'comment') {
      parts[parts.length - 1].push(node);
    }
  });

  // Sass allows a comma after the last item.
  return parts.filter((part) => part.some((node) => node.type !== 'space'));
};

const splitByColon = (nodes) => {
  const index = nodes.findIndex(
    (node) => node.type === 'div' && node.value === ':',
  );

  return index === -1 ? null : [nodes.slice(0, index), nodes.slice(index + 1)];
};

function parseOperand(node) {
  if (node.type === 'string') {
    return { type: 'string', value: node.value };
  }

  if (node.type === 'function') {
    if (node.value === '') {
      return parseParentheses(node.nodes);
    }

    const args = splitByComma(node.nodes).map(parseSequence);

    // Expressions are always calculated by our theme.
    return node.value === 'calc'
      ? args[0]
      : { type: 'call', name: node.value, args };
  }

  const variable = node.value.match(VARIABLE_RE);
  if (variable) {
    const result = { type: 'variable', name: variable[2] };
    return variable[1] ? { type: 'negate', value: result } : result;
  }

  const number = node.value.match(NUMBER_RE);
  if (number) {
    return { type: 'number', value: Number(number[1]), unit: number[2] || '' };
  }

  if (node.type !== 'word' || !/^[#a-z][a-z0-9_-]*$/i.test(node.value)) {
    throw new Error(`Cannot parse "${valueParser.stringify(node)}".`);
  }

  return { type: 'word', value: node.value };
}

// Calculates operations without variables, e.g. 9 / 16 * 100%.
function calculateNumbers(left, operator, right) {
  if (
    left.type !== 'number' ||
    right.type !== 'number' ||
    !['*', '/'].includes(operator) ||
    (left.unit && right.unit)
  ) {
    return null;
  }

  const value =
    operator === '*' ? left.value * right.value : left.value / right.value;

  return {
    type: 'number',
    value: Number(value.toFixed(10)),
    unit: left.unit || right.unit,
  };
}

// Parses a list that is separated by spaces incl. arithmetic operations.
function parseSequence(nodes) {
  const tokens = nodes.filter(
    ({ type }) => type !== 'space' && type !== 'comment',
  );
  const getOperator = () => {
    const token = tokens[0];
    return token && token.type !== 'string' && PRECEDENCE[token.value]
      ? token.value
      : null;
  };

  const parseBinary = (minimum) => {
    let left = parseOperand(tokens.shift());

    while (getOperator() && PRECEDENCE[getOperator()] >= minimum) {
      const operator = tokens.shift().value;
      const right = parseBinary(PRECEDENCE[operator] + 1);
      left = calculateNumbers(left, operator, right) || {
        type: 'binary',
        operator,
        left,
        right,
      };
    }

    return left;
  };

  const items = [];

  while (tokens.length > 0) {
    items.push(parseBinary(1));
  }

  return items.length === 1 ? items[0] : { type: 'list', items };
}

function parseParentheses(nodes) {
  const parts = splitByComma(nodes);

  if (parts.length > 0 && !splitByColon(parts[0])) {
    if (parts.length > 1) {
      throw new Error('Lists in parentheses are not supported.');
    }

    return parseSequence(parts[0]);
  }

  return {
    type: 'map',
    entries: parts.map((part) => {
      const [keyNodes, valueNodes] = splitByColon(part);
      const key = keyNodes.find(({ type }) => type !== 'space');

      return {
        // Unquoted numeric keys are numbers.
        key:
          key.type === 'word' && /^\d+$/.test(key.value)
            ? Number(key.value)
            : key.value,
        value: parseSequence(valueNodes),
      };
    }),
  };
}

function parse(source) {
  const parts = splitByComma(valueParser(source).nodes).map(parseSequence);

  return parts.length === 1 ? parts[0] : { type: 'commaList', items: parts };
}

/**
 * Transform
 */

function mapNodes(node, callback) {
  const visit = (child) => mapNodes(child, callback);
  const result = { ...node };

  ['items', 'args'].forEach((key) => {
    if (node[key]) result[key] = node[key].map(visit);
  });
  ['left', 'right'].forEach((key) => {
    if (node[key]) result[key] = visit(node[key]);
  });
  if (node.type === 'negate') {
    result.value = visit(node.value);
  }
  if (node.type === 'map') {
    result.entries = node.entries.map(({ key, value }) => ({
      key,
      value: visit(value),
    }));
  }

  return callback(result);
}

// React Native has no em unit: 0.75em => $base * 0.75 (or 0.75rem)
const replaceEm = (node, base) =>
  mapNodes(node, (child) => {
    if (child.type !== 'number' || child.unit !== 'em') {
      return child;
    }

    if (!base) {
      throw new Error(`No base for ${child.value}em (see em in overrides.js).`);
    }

    if (base === 'rem') {
      return { ...child, unit: 'rem' };
    }

    const variable = { type: 'variable', name: base };

    return child.value === 1
      ? variable
      : {
          type: 'binary',
          operator: '*',
          left: variable,
          right: { ...child, unit: '' },
        };
  });

const getVariables = (node) => {
  const names = [];

  mapNodes(node, (child) => {
    if (child.type === 'variable') names.push(child.name);
    return child;
  });

  return names;
};

/**
 * Print
 */

const quote = (value) => JSON.stringify(value);
const access = (name) =>
  /^[a-z][a-z0-9]*$/i.test(name) ? `t.${name}` : `t[${quote(name)}]`;
const isSimple = ({ type }) => type === 'number' || type === 'variable';

const getHelper = (node) => {
  if (!HELPERS[node.name]) {
    throw new Error(`Unknown function "${node.name}".`);
  }

  return HELPERS[node.name];
};

const printNumber = ({ value, unit }) => `${value}${unit}`;

const isPercentage = ({ type, unit }) => type === 'number' && unit === '%';

const printWeight = ({ value }) => String(Number((value / 100).toFixed(10)));

// Argument of a theme function, i.e. a value or a function that is resolved
// with the theme.
function printArgument(node, isWeight = false) {
  switch (node.type) {
    case 'number':
      if (isWeight && isPercentage(node)) {
        return printWeight(node);
      }
      return node.unit ? quote(printNumber(node)) : printNumber(node);
    case 'word':
      return quote(node.value);
    case 'call':
      return printCall(node);
    default:
      return `(t: ThemeVariables) => ${printValue(node)}`;
  }
}

function printCall(node, print = printArgument) {
  // A color is used as it is, as we don't need the separate rgb values.
  if (node.name === 'to-rgb') {
    return print(node.args[0]);
  }

  const helper = getHelper(node);
  const args =
    // The last argument of add and subtract is only relevant for calc().
    node.name === 'add' || node.name === 'subtract'
      ? node.args.slice(0, 2)
      : node.args;

  return `${helper}(${args
    .map((arg, key) => print(arg, key > 0 && COLOR_HELPERS.includes(node.name)))
    .join(', ')})`;
}

// Value in a function that has access to the theme (t).
function printValue(node) {
  switch (node.type) {
    case 'number':
      return quote(printNumber(node));
    case 'variable':
      return access(node.name);
    case 'word':
    case 'string':
      return quote(node.value);
    case 'negate':
      return `calculate(${printValue(node.value)}, '*', -1)`;
    case 'binary':
      return `calculate(${printValue(node.left)}, '${node.operator}', ${printValue(node.right)})`;
    case 'map':
      return `({${node.entries
        .map(({ key, value }) => `${quote(key)}: ${printValue(value)}`)
        .join(', ')}})`;
    case 'call':
      if (!CSS_FUNCTIONS.includes(node.name)) {
        return `${printCall(node, (arg, isWeight) =>
          isWeight && isPercentage(arg) ? printWeight(arg) : printValue(arg),
        )}(t)`;
      }
      return printTemplate(node);
    default:
      return printTemplate(node);
  }
}

function printTemplate(node) {
  const value = printCss(node);

  if (value.includes('${')) {
    throw new Error(`Cannot use "${value}" inside of a map or function.`);
  }

  return `\`${value.replace(/\$([a-z][a-z0-9-]*)/gi, (_, name) => `\${${access(name)}}`)}\``;
}

// Value of a declaration in a css template.
function printCss(node) {
  switch (node.type) {
    case 'number':
      return printNumber(node);
    case 'variable':
      return `$${node.name}`;
    case 'word':
      return node.value;
    case 'string':
      return quote(node.value);
    case 'list':
      return node.items.map(printCss).join(' ');
    case 'commaList':
      return node.items.map(printCss).join(', ');
    case 'negate':
      return `-${printCss(node.value)}`;
    case 'binary':
      // The css template supports a single operation only.
      if (isSimple(node.left) && isSimple(node.right)) {
        return `${printCss(node.left)} ${node.operator} ${printCss(node.right)}`;
      }
      return `\${(t: ThemeVariables) =>\n${printValue(node)}}`;
    case 'map':
      return `\${${
        getVariables(node).length > 0 ? '(t: ThemeVariables)' : '()'
      } =>\n${printValue(node)}}`;
    case 'call':
      if (CSS_FUNCTIONS.includes(node.name)) {
        return `${node.name}(${node.args.map(printCss).join(', ')})`;
      }
      return `\${${printCall(node)}}`;
    default:
      throw new Error(`Unknown node "${node.type}".`);
  }
}

module.exports = {
  parse,
  replaceEm,
  getVariables,
  mapNodes,
  printCss,
  printValue,
  quote,
  access,
};
