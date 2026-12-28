module.exports = {
  rules: {
    // These modules are aliases of Docusaurus.
    'import/no-unresolved': [
      2,
      { ignore: ['^@docusaurus/', '^@theme/', '^@theme-original/'] },
    ],
    'import/extensions': [
      2,
      'always',
      {
        pattern: { js: 'never', ts: 'never', jsx: 'never', tsx: 'never' },
        pathGroupOverrides: [
          { pattern: '@docusaurus/**', action: 'ignore' },
          { pattern: '@theme-original/**', action: 'ignore' },
        ],
      },
    ],
  },
};
