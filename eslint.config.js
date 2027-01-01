const packsy = require('packsy/config-eslint');

module.exports = [
  ...packsy,
  {
    ignores: [
      '**/dist/**',
      '**/lib/**',
      '**/.expo/**',
      'website/.docusaurus/**',
      'website/build/**',
      'website/static/app/**',
      'website/static/preview/**',
    ],
  },
  {
    files: ['**/*.{js,jsx,ts,tsx}'],
    rules: {
      // Our components only pass the prop on.
      'jsx-a11y/no-autofocus': ['error', { ignoreNonDOM: true }],
    },
  },
  {
    files: ['**/*.{ts,tsx}'],
    rules: {
      // Components have their own props type, even if they don't add any props.
      '@typescript-eslint/no-empty-object-type': [
        'error',
        { allowInterfaces: 'with-single-extends' },
      ],
    },
  },
  {
    files: ['scripts/**', 'test/**'],
    rules: { 'import-x/no-extraneous-dependencies': 'off' },
  },
  {
    // There are no React components, but a function that is called "use".
    files: ['scripts/**'],
    rules: { 'react-hooks/rules-of-hooks': 'off' },
  },
  {
    files: ['example/**', 'examples/**'],
    rules: {
      'import-x/no-unresolved': ['error', { ignore: ['bootstrap-rn'] }],
    },
  },
  {
    // The examples import the library by its name.
    files: ['examples/**'],
    rules: { 'import-x/no-extraneous-dependencies': 'off' },
  },
  {
    files: ['website/**'],
    rules: {
      // These modules are aliases of Docusaurus.
      'import-x/no-unresolved': [
        'error',
        { ignore: ['^@docusaurus/', '^@theme/', '^@theme-original/'] },
      ],
    },
  },
];
