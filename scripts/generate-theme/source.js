// Reads the Sass files of Bootstrap.
const fs = require('fs');
const path = require('path');
const postcss = require('postcss-scss');

// Custom properties are written with a prefix, e.g. --#{$prefix}body-bg.
const PREFIX = '--#\\{\\$(?:variable-)?prefix\\}';
const CUSTOM_PROPERTY_RE = new RegExp(`^${PREFIX}([a-z0-9-]+)$`);
const RGBA_OPACITY_RE = new RegExp(
  `rgba\\((var\\(${PREFIX}[a-z0-9-]+\\)), var\\(${PREFIX}[a-z-]+(?:, 1)?\\)\\)`,
  'g',
);
const VAR_RE = new RegExp(`var\\(${PREFIX}([a-z0-9-]+)\\)`, 'g');

const read = (directory, name) => {
  const file = path.join(directory, 'scss', `_${name}.scss`);

  return postcss.parse(fs.readFileSync(file, 'utf8'), { from: file });
};

const isVariable = (node) => node.type === 'decl' && node.prop.startsWith('$');

const getValue = (node) => node.value.replace(/\s*!default$/, '').trim();

// Returns all top level variables of a file with the comments before them.
function readVariables(directory, name) {
  const result = [];
  let comments = [];

  read(directory, name).nodes.forEach((node) => {
    if (node.type === 'comment') {
      // Skip comments after a value and internal comments.
      const isTrailing = node.raws.before && !node.raws.before.includes('\n');

      if (!isTrailing && !/^(scss-docs|stylelint|fusv)/.test(node.text)) {
        comments.push(node);
      }
    } else if (isVariable(node)) {
      result.push({
        name: node.prop.slice(1),
        value: getValue(node),
        comments,
      });
      comments = [];
    } else {
      comments = [];
    }
  });

  return result;
}

// Returns the Sass variables of the custom properties defined on :root, e.g.
// { 'secondary-color': 'body-secondary-color' }.
function readCustomProperties(directory) {
  const result = {};
  const root = read(directory, 'root').nodes.find(
    (node) => node.type === 'rule',
  );

  root.walkDecls((node) => {
    const property = node.prop.match(CUSTOM_PROPERTY_RE);
    const variable = node.value.match(
      /^#\{(?:inspect\(|to-rgb\()?\$([a-z0-9-]+)\)?\}$/,
    );

    if (property && variable) {
      const [, name] = property;
      const [, value] = variable;
      result[name] = value;
    }
  });

  return result;
}

// Custom properties in Sass values are replaced by the related variables, as
// there are no custom properties in React Native.
function createResolver(customProperties, isDefined) {
  return (value) =>
    value
      // Opacity utilities are not supported with custom properties.
      .replace(RGBA_OPACITY_RE, '$1')
      .replace(VAR_RE, (_, name) => {
        const candidates = [
          customProperties[name],
          name,
          // rgba() accepts colors, so the separate rgb values are not needed.
          name.endsWith('-rgb') && name.slice(0, -4),
        ];
        const variable = candidates.find(
          (candidate) => candidate && isDefined(candidate),
        );

        if (!variable) {
          throw new Error(`Unknown custom property "--bs-${name}".`);
        }

        return `$${variable}`;
      })
      // Interpolation, e.g. in calc().
      .replace(/#\{(\$[a-z0-9-]+)\}/g, '$1');
}

module.exports = { readVariables, readCustomProperties, createResolver };
