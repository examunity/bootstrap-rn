const config = require('packsy/config-eslint');

module.exports = {
  ...config,
  overrides: [
    ...(config.overrides || []),
    {
      files: ['**/__tests__/**'],
      env: { jest: true },
    },
  ],
};
