// Extends app.json. The docs don't serve the app and the previews from the root.
module.exports = ({ config }) => ({
  ...config,
  experiments: {
    ...config.experiments,
    baseUrl: process.env.PREVIEW_BASE_URL || process.env.APP_BASE_URL,
  },
});
