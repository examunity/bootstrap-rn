module.exports = {
  rules: {
    // These modules are aliases of Docusaurus.
    'import/no-unresolved': [
      2,
      { ignore: ['^@docusaurus/', '^@theme/', '^@theme-original/'] },
    ],
  },
};
