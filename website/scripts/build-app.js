// Exports the complete example app for web, which is linked in the docs.
const fs = require('fs');
const path = require('path');
const { appUrl } = require('../constants');
const exportExample = require('./exportExample');

const outputPath = exportExample('app', {
  APP_BASE_URL: appUrl.replace(/\/$/, ''),
});

// GitHub Pages only serves existing files, so every route needs its own one.
// Otherwise a page can't be reloaded or shared.
const routesPath = path.join(outputPath, 'examples');

fs.mkdirSync(routesPath, { recursive: true });

fs.readdirSync(path.resolve(__dirname, '../../examples'), {
  withFileTypes: true,
})
  .filter((entry) => entry.isDirectory())
  .forEach(({ name }) => {
    fs.copyFileSync(
      path.join(outputPath, 'index.html'),
      path.join(routesPath, `${name}.html`),
    );
  });
