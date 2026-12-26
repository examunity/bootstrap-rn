const config = require('packsy/config-eslint');

module.exports = {
  ...config,
  overrides: [
    ...(config.overrides || []),
    {
      files: ['**/__tests__/**'],
      env: { jest: true },
    },
    {
      files: ['scripts/**', 'test/**'],
      env: { jest: true },
      rules: { 'import/no-extraneous-dependencies': 'off' },
    },
    {
      // The browser can only do one step after the other.
      files: ['test/**/*.spec.ts'],
      rules: { 'no-await-in-loop': 'off', 'no-restricted-syntax': 'off' },
    },
  ],
};
