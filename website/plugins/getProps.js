// Reads the props of all components from their TypeScript interfaces.
const path = require('path');
const ts = require('typescript');

// Source of a type in one line, e.g. "Omit<TextProps, 'color'>".
const getSource = (node) =>
  node.getText().replace(/\s+/g, ' ').replace(/< /g, '<').replace(/,? >/g, '>');

// Comments directly above a node, "//" as well as "/** */".
const getDescription = (node, sourceFile) => {
  const text = sourceFile.getFullText();
  const ranges = ts.getLeadingCommentRanges(text, node.getFullStart()) || [];

  return ranges
    .map(({ pos, end }) =>
      text
        .slice(pos, end)
        .replace(/^\/\*+|\*+\/$/g, '')
        .replace(/^\s*(\/\/|\*)/gm, '')
        .replace(/\s+/g, ' ')
        .trim(),
    )
    .filter((comment) => !comment.startsWith('eslint-'))
    .join(' ');
};

// TypeScript doesn't keep the order of values, e.g. "sm" or "sm-down".
const BREAKPOINTS = ['sm', 'md', 'lg', 'xl', 'xxl'];

const getOrder = (type) =>
  type.isStringLiteral() ? BREAKPOINTS.indexOf(type.value.split('-')[0]) : -1;

const isLiteral = (type) =>
  !!(type.flags & (ts.TypeFlags.Literal | ts.TypeFlags.Boolean)); // eslint-disable-line no-bitwise

// Lists the values of literal types, and keeps the source of all other types.
const getType = (node, checker) => {
  const type = checker.getTypeFromTypeNode(node);
  const types = type.isUnion() ? type.types : [type];

  if (!types.every(isLiteral)) {
    return getSource(node);
  }

  const sortedTypes = [...types].sort((a, b) => getOrder(a) - getOrder(b));

  const values = sortedTypes.map((item) =>
    item.isStringLiteral() ? `'${item.value}'` : checker.typeToString(item),
  );

  // TypeScript splits boolean into true and false.
  return (
    values.includes('true') && values.includes('false')
      ? ['boolean', ...values.filter((v) => v !== 'true' && v !== 'false')]
      : values
  ).join(' | ');
};

// Default values of "const { color = 'primary' } = props" in the component.
const getDefaults = (sourceFile, name) => {
  const defaults = {};

  const visit = (node) => {
    if (
      ts.isVariableDeclaration(node) &&
      ts.isObjectBindingPattern(node.name) &&
      node.initializer?.getText() === 'props'
    ) {
      node.name.elements.forEach((element) => {
        if (element.initializer) {
          const key = element.propertyName || element.name;
          defaults[key.getText()] = element.initializer.getText();
        }
      });
    }

    ts.forEachChild(node, visit);
  };

  sourceFile.statements
    .filter((node) => ts.isFunctionDeclaration(node))
    .filter((node) => node.name?.text === name)
    .forEach(visit);

  return defaults;
};

const getInterface = (node, sourceFile, checker) => {
  const props = [];
  const inherited = [];
  const defaults = getDefaults(
    sourceFile,
    node.name.text.replace(/Props$/, ''),
  );

  (node.heritageClauses || [])
    .flatMap((clause) => clause.types)
    .forEach((type) => {
      // Props that exist for each breakpoint, e.g. size, sizeSm, sizeMd, ...
      if (type.expression.getText() === 'BreakpointProps') {
        const [names, value] = type.typeArguments;

        (ts.isUnionTypeNode(names) ? names.types : [names]).forEach((item) => {
          props.push({
            name: item.literal.text,
            type: getType(value, checker),
            responsive: true,
            description: getDescription(type, sourceFile),
          });
        });
      } else {
        inherited.push(getSource(type));
      }
    });

  node.members
    .filter((member) => ts.isPropertySignature(member))
    .forEach((member) => {
      const name = member.name.getText();

      props.push({
        name,
        type: getType(member.type, checker),
        required: !member.questionToken,
        defaultValue: defaults[name],
        description: getDescription(member, sourceFile),
      });
    });

  return { props, inherited };
};

module.exports = (root) => {
  const configPath = path.join(root, 'tsconfig.json');
  const { fileNames, options } = ts.parseJsonConfigFileContent(
    ts.readConfigFile(configPath, ts.sys.readFile).config,
    ts.sys,
    root,
  );
  const program = ts.createProgram(fileNames, options);
  const checker = program.getTypeChecker();

  const interfaces = fileNames
    .map((fileName) => program.getSourceFile(fileName))
    .flatMap((sourceFile) =>
      sourceFile.statements
        .filter((node) => ts.isInterfaceDeclaration(node))
        .filter((node) => node.name.text.endsWith('Props'))
        .map((node) => [
          node.name.text.replace(/Props$/, ''),
          getInterface(node, sourceFile, checker),
        ]),
    );

  return Object.fromEntries(interfaces);
};
