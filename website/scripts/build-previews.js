// Exports the example app for web, which renders the previews of the docs.
const { spawnSync } = require('child_process');
const path = require('path');
const { previewUrl } = require('../constants');

const root = path.resolve(__dirname, '../..');

const result = spawnSync(
  process.execPath,
  [
    path.join(root, 'example/node_modules/expo/bin/cli'),
    'export',
    '--platform',
    'web',
    '--output-dir',
    path.join(root, 'website/static/preview'),
  ],
  {
    cwd: path.join(root, 'example'),
    env: { ...process.env, PREVIEW_BASE_URL: previewUrl.replace(/\/$/, '') },
    stdio: 'inherit',
  },
);

process.exit(result.status ?? 1);
