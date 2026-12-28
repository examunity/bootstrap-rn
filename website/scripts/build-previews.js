// Exports the example app for web, which renders the previews of the docs.
const { previewUrl } = require('../constants');
const exportExample = require('./exportExample');

exportExample('preview', { PREVIEW_BASE_URL: previewUrl.replace(/\/$/, '') });
