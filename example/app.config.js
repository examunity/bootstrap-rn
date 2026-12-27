// Extends app.json. The previews of the docs are not served from the root.
module.exports = ({ config }) => ({
  ...config,
  experiments: {
    ...config.experiments,
    baseUrl: process.env.PREVIEW_BASE_URL,
  },
});
