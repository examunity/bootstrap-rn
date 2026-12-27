import type { ComponentType } from 'react';

const context = require.context('.', true, /\.tsx$/);

// All examples by the path of their file, e.g. "alert/colors". The docs read
// the code from there.
const examples = Object.fromEntries(
  context
    .keys()
    .map((key): [string, ComponentType] => [
      key.replace(/^\.\/|\.tsx$/g, ''),
      context(key).default,
    ]),
);

export default examples;
